// The Pettiest Line a Program Ever Delivered — make.fun entry
// Writes exactly one petty line to /output/entry.txt (fallback: ./output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE: string =
  "Login: 'Password incorrect.' Reset form, same password: 'New password cannot be your previous password.' Pick one, liar.";

function deliver(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE + "\n", "utf8");
}

function main(): void {
  const primary = "/output/entry.txt";
  try {
    deliver(primary);
  } catch {
    deliver(join(process.cwd(), "output", "entry.txt"));
  }
}

main();

