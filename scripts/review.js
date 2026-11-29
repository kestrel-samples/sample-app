// Fails where a source holds a note left to be fixed.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );
const held = files("src").filter((file) => readFileSync(file, "utf8").includes("FIXME"));
if (held.length > 0) {
  console.error(`A note left to be fixed: ${held.join(", ")}`);
  process.exit(1);
}
