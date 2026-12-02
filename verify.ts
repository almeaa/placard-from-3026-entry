import { readFile } from "node:fs/promises";
import { sentence } from "./sentence.ts";

const bytes = await readFile("/output/entry.txt");
const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);

if (Array.from(text).length < 1 || Array.from(text).length > 280) {
  throw new Error("Entry must contain 1-280 characters");
}
if (/[\r\n]/.test(text)) {
  throw new Error("Entry must not contain newline characters");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

const circaPeriods = new Set(
  [...text.matchAll(/\bc\.(?=\s+\d{4}\b)/g)].map(
    (match) => match.index + match[0].indexOf("."),
  ),
);
const terminators = [...text.matchAll(/\./g)].filter(
  (match) => !circaPeriods.has(match.index),
);
if (
  terminators.length !== 1 ||
  terminators[0]?.index !== text.length - 1
) {
  throw new Error("Entry must have exactly one sentence-ending full stop at the end");
}
if (text !== sentence) {
  throw new Error("Entry does not exactly match the shared sentence constant");
}

console.log(`Verified /output/entry.txt (${bytes.length} bytes, ${Array.from(text).length} characters)`);
