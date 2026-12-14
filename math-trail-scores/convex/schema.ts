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
  rallyTimes: defineTable({
    map: v.number(),
    cc: v.union(v.literal(50), v.literal(100), v.literal(150)),
    run: v.string(),
    name: v.string(),
    driver: v.number(),
    online: v.boolean(),
    time: v.number(),
  })
    .index("by_run", ["run"])
    .index("by_map_cc_time", ["map", "cc", "time"]),
});
