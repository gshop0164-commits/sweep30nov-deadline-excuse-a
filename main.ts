// Deadline Excuse: Wi-Fi (variant A — router dies at the deadline)
// Writes a single funny deadline excuse, at most 120 characters,
// to /output/entry.txt for the make.fun "Funniest Deadline Excuse" bounty.
import { mkdir, writeFile } from "node:fs/promises";

const EXCUSE =
  "My Wi-Fi died two minutes before the deadline, so I held my laptop out the window like an offering to the router gods.";

async function main(): Promise<void> {
  // The excuse must stay one line: no newline may sneak into the text.
  if (EXCUSE.includes("\n") || EXCUSE.length > 120) {
    throw new Error(`Excuse is ${EXCUSE.length} characters, over the 120 limit.`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Excuse must not be blank.");
  }
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", EXCUSE + "\n", "utf8");
  console.log(`Wrote ${EXCUSE.length}-character excuse to /output/entry.txt`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
