import { mkdir, writeFile } from "node:fs/promises";
import { sentence } from "./sentence.ts";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", sentence);
