import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const text =
  "Sprint planning is just group therapy with estimates: we confess our fears, assign them story points, and call the biggest one 'capacity.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(`${outputDir}/entry.txt`, text, { encoding: "utf8", mode: 0o644 });
