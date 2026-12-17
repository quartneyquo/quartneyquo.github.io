import { MINUTE, RateLimiter } from "@convex-dev/rate-limiter";
import { v } from "convex/values";
import { components } from "./_generated/api";
import { mutation, query } from "./_generated/server";

const limits = new RateLimiter(components.rateLimiter, {
  rallyPosts: { kind: "token bucket", rate: 60, period: MINUTE, capacity: 24 },
});
const division = {
  map: v.number(),
  cc: v.union(v.literal(50), v.literal(100), v.literal(150)),
};
const result = {
  name: v.string(),
  driver: v.number(),
  online: v.boolean(),
  time: v.number(),
};

// Island Rally's course lengths rounded down, in menu order. Speeds are in
// course units per second. Cutting a corner can multiply boost speed by 1.24.
const lengths = [709, 784, 885, 764, 950, 1091, 952, 1179, 1213];
const boost = { 50: 37.5, 100: 54, 150: 66 };
const validMap = (map: number) => Number.isInteger(map) && map >= 0 && map < lengths.length;

// The public board ranks completed runs, with no account or persistent player ID.
export const submit = mutation({
  args: { ...division, ...result, run: v.string(), laps: v.array(v.number()) },
  returns: v.union(v.id("rallyTimes"), v.literal("invalid"), v.literal("busy")),
  handler: async (ctx, { map, cc, run, name, driver, time, laps, online }) => {
    if (!validMap(map) || !Number.isInteger(driver) || driver < 0 || driver > 8 ||
        !/^[a-f0-9]{32}$/.test(run) || !/^[A-Z0-9]{1,3}$/.test(name) ||
        !Number.isSafeInteger(time) || time <= 0 || time > 8640000 || laps.length !== 3) {
      return "invalid";
    }
    // Centiseconds. These are plausibility checks for a client-timed race.
    const minimum = Math.floor(100 * lengths[map] / (boost[cc] * 1.24));
    if (laps.some(t => !Number.isInteger(t) || t < minimum || t > time) ||
        laps[0] + laps[1] + laps[2] !== time) return "invalid";

    // A dropped response followed by a retry must not award a second entry.
    const prior = await ctx.db.query("rallyTimes")
      .withIndex("by_run", q => q.eq("run", run)).unique();
    if (prior) return prior._id;
    if (!(await limits.limit(ctx, "rallyPosts")).ok) return "busy";
    return await ctx.db.insert("rallyTimes", { map, cc, run, name, driver, time, online });
  },
});

export const list = query({
  args: division,
  returns: v.array(v.object({ id: v.id("rallyTimes"), ...result })),
  handler: async (ctx, { map, cc }) => {
    if (!validMap(map)) throw new Error("Invalid course");
    const times = await ctx.db.query("rallyTimes")
      .withIndex("by_map_cc_time", q => q.eq("map", map).eq("cc", cc))
      .take(50);
    return times.map(({ _id, name, driver, time, online }) =>
      ({ id: _id, name, driver, time, online }));
  },
});
