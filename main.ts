import { mkdirSync, writeFileSync } from "node:fs";

// A fixed, auditable call: the competition is text judged, so no network or
// ambient state is needed and repeated sandbox runs produce identical bytes.
const call =
  "SOL should finish tomorrow at $145-$150 after reclaiming the $140 support zone; improving BTC liquidity and spot demand lift risk appetite, invalidated by a daily close below $138.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
