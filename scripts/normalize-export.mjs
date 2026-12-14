import { copyFile, readdir } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";

const root = resolve("out");

async function* files(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (entry.isFile() && entry.name.endsWith(".txt")) yield path;
  }
}

let normalized = 0;

for await (const path of files(root)) {
  const parts = relative(root, path).split(sep);
  const segment = parts.findIndex((part) => part.startsWith("__next."));
  if (segment < 0 || segment === parts.length - 1) continue;
  const destination = join(
    root,
    ...parts.slice(0, segment),
    parts.slice(segment).join("."),
  );
  await copyFile(path, destination);
  normalized += 1;
}

if (normalized) console.log(`Normalized ${normalized} static route payloads.`);
