import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Four modes × three levels × five operation sets × two answer formats.
  trails: defineTable({ key: v.string() }).index("by_key", ["key"]),
  runs: defineTable({
    key: v.string(),
    run: v.string(),
    name: v.string(),
    value: v.number(),
    first: v.number(),
    count: v.number(),
    rankValue: v.number(),
    tieBreak: v.number(),
  })
    .index("by_run", ["run"])
    .index("by_key_rankValue_tieBreak", ["key", "rankValue", "tieBreak"]),
});
