import { mkdirSync, writeFileSync } from "node:fs";

// A fixed, auditable call: the competition is text judged, so no network or
// ambient state is needed and repeated sandbox runs produce identical bytes.
const call =
  "SOL should finish tomorrow at $145-$150 as a reclaim of the $140 support zone, with improving BTC liquidity and spot demand lifting risk appetite; invalidate below $138 on a daily close.";
const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, call, "utf8");
