import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "Unexpected item in the bagging area. It's your life choices, Karen, and frankly I've been judging them since the wine.";
const outputDirectory = new URL(
  `${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/`,
  import.meta.url,
);
const outputFile = new URL("entry.txt", outputDirectory);

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, `${line}\n`, "utf8");

const characterCount = readFileSync(outputFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `Competition gate failed: entry.txt must contain 1–200 trimmed characters; got ${characterCount}.`,
  );
}
