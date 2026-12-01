import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Buy this $25 hand-cut cube, post it at 7:12 in the morning, and watch it beat every sunset photo you shared last summer in under an hour.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
