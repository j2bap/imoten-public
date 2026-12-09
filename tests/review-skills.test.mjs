import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("dev-review keeps its severity scale and security scope", async () => {
  const dev = await fs.readFile(path.join(root, "skills/dev-review/SKILL.md"), "utf8");
  assert.match(dev, /`blocker`, `major`, `minor`, or `nit`/);
  assert.match(dev, /security/i);
});

test("the React review lens that tracen reads keeps its personas", async () => {
  const lens = await fs.readFile(path.join(root, "skills/dev-review/references/lenses/react.md"), "utf8");
  assert.match(lens, /Sebastian Markbåge.*Dan Abramov/s);
});
