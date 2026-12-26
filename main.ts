import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import assert from "node:assert";
import { sentence } from "./sentence.ts";

function main(): void {
  const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const target = resolve(out);

  assert.ok(
    sentence.length >= 1 && sentence.length <= 199 && !/\s$/.test(sentence),
    "sentence must be 1-199 characters with no trailing whitespace",
  );

  if (sentence.length < 1 || sentence.length > 199) {
    throw new Error("entry must be 1-199 characters");
  }

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, sentence, "utf8");
  console.log(sentence.length);
}

main();
