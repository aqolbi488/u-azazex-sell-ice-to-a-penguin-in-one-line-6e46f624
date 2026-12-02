import { mkdirSync, writeFileSync } from "node:fs";

const entry = "This $40 cube is Plot 9 at Boulders Beach, the only beachfront your ex Geraldine will waddle past twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
