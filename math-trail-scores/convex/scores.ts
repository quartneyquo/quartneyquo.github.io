import { MINUTE, RateLimiter } from "@convex-dev/rate-limiter";
import { v } from "convex/values";
import { components } from "./_generated/api";
import { mutation, query } from "./_generated/server";

const limits = new RateLimiter(components.rateLimiter, {
  submissions: { kind: "token bucket", rate: 60, period: MINUTE, capacity: 25 },
});
const fields = {
  name: v.string(),
  value: v.number(),
  first: v.number(),
  count: v.number(),
};
const validKey = (s: string) =>
  s.length <= 14 && /^(quick|long|rush|practice)-[0-2]-[0-4]-[01]$/.test(s);
const integer = (n: number, low: number, high: number) =>
  Number.isSafeInteger(n) && n >= low && n <= high;

// Casual, anonymous arcade play. Only deliberately posted scores enter this table.
export const submit = mutation({
  args: { key: v.string(), run: v.string(), penalty: v.number(), ...fields },
  returns: v.union(v.id("runs"), v.literal("invalid"), v.literal("busy")),
  handler: async (ctx, { key, run, name, value, count, first, penalty }) => {
    if (!validKey(key) || !/^[a-f0-9]{32}$/.test(run) ||
        !/^[\p{L}\p{N}]{1,3}$/u.test(name) || name !== name.toUpperCase() ||
        !integer(count, 1, 300) || !integer(first, 0, count) ||
        !integer(penalty, 0, 86400) || penalty % 3 !== 0) return "invalid";

    const mode = key.split("-")[0];
    const timed = mode === "quick" || mode === "long";
    if (mode !== "rush" && count !== (mode === "long" ? 100 : 20)) return "invalid";
    if (timed) {
      // Timed results are in milliseconds, rounded down to tenths, with penalties included.
      if (!integer(value, penalty * 1000 + count * 150, 86400000) ||
          value % 100 !== 0 || penalty < 3 * (count - first)) return "invalid";
    } else if (penalty !== 0 || value !== (mode === "rush" ? count : first)) {
      return "invalid";
    }

    // The same run can be retried safely after losing a network response.
    const previous = await ctx.db.query("runs")
      .withIndex("by_run", q => q.eq("run", run)).unique();
    if (previous) return previous._id;
    if (!(await limits.limit(ctx, "submissions")).ok) return "busy";

    const trail = await ctx.db.query("trails")
      .withIndex("by_key", q => q.eq("key", key)).unique();
    if (!trail) await ctx.db.insert("trails", { key });
    return await ctx.db.insert("runs", {
      key, run, name, value, count, first,
      rankValue: timed ? value : -value,
      tieBreak: -first,
    });
  },
});

export const list = query({
  args: { key: v.string(), cursor: v.union(v.string(), v.null()) },
  returns: v.object({
    keys: v.array(v.string()),
    rows: v.array(v.object({ id: v.id("runs"), date: v.number(), ...fields })),
    cursor: v.union(v.string(), v.null()),
  }),
  handler: async (ctx, { key, cursor }) => {
    if (!validKey(key) || (cursor && cursor.length > 4096)) throw new Error("Invalid trail");
    const result = await ctx.db.query("runs")
      .withIndex("by_key_rankValue_tieBreak", q => q.eq("key", key))
      .paginate({ cursor, numItems: 10 });
    const trails = await ctx.db.query("trails").withIndex("by_key").take(120);
    return {
      keys: trails.map(t => t.key),
      rows: result.page.map(({ _id, _creationTime, name, value, count, first }) =>
        ({ id: _id, date: _creationTime, name, value, count, first })),
      cursor: result.isDone ? null : result.continueCursor,
    };
  },
});
