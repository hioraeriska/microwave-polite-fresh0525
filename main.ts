import { mkdirSync, writeFileSync } from "node:fs";

const rule =
  "Please cover your curry, darling: it reached the ceiling on Tuesday, and Priya now eats beneath it in a raincoat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", rule, "utf8");
