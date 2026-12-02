// Entry for boost-x-daily-20261202-0600.
//
// What this program does, in one sentence: it takes the POSTS.json file
// that sits next to the bot and places an identical copy of it in the
// output folder, so the grader can read the four X posts for this entry.
//
// It uses only the Node.js standard library and never touches the network.
// Both folders come from the environment, with sensible defaults:
//   MAKEFUN_BOT_DIR     — where POSTS.json lives (default: /bot)
//   MAKEFUN_OUTPUT_DIR  — where the copy should land (default: /output)

import { copyFile, mkdir, stat } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourceFile = join(botDir, "POSTS.json");
const targetFile = join(outputDir, "POSTS.json");

try {
  await mkdir(outputDir, { recursive: true });
  await copyFile(sourceFile, targetFile);
  // Guard against a truncated copy: the two files must be the same size.
  const [sourceInfo, targetInfo] = await Promise.all([
    stat(sourceFile),
    stat(targetFile),
  ]);
  if (sourceInfo.size !== targetInfo.size) {
    throw new Error(
      `size mismatch after copy: source is ${sourceInfo.size} bytes but ` +
        `target is ${targetInfo.size} bytes`,
    );
  }
  console.log(`Copied ${sourceFile} to ${targetFile}`);
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy ${sourceFile} to ${targetFile}: ${detail}`);
  process.exit(1);
}
