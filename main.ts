// One Pound, One Perfect Banana Cake — entry writer.
// Writes the exact 889-character recipe text to /output/entry.txt
// (direct write in place, UTF-8, no trailing newline), then chmod 0644.
// Node 22 TypeScript, standard library only, no network, no file reads
// outside this repository.

import { mkdirSync, openSync, writeSync, closeSync, chmodSync } from "node:fs";

const ENTRY =
  "Heat oven to 175°C/350°F. Grease and line two 9-inch pans. Weigh 1 lb (454 g) each: flour, softened butter, sugar, 8 eggs (without shells), and peeled very ripe bananas. Measure baking soda 0.01 lb (5 g) and salt 0.007 lb (3 g). Mash bananas. Whisk flour, soda, salt. Beat butter and sugar 4 min until fluffy; add eggs one at a time, beating 30 sec each. Mix in bananas, then fold in dry ingredients just until combined. Divide evenly; bake 35–40 min, until a toothpick comes out with a few moist crumbs. Cool 10 min in pans, then on a rack. Variations: fold in 0.25 lb (113 g) walnuts; or add 0.02 lb (9 g) cinnamon. Tips: use heavily speckled bananas for strong flavour; weigh them peeled and stop baking at moist crumbs for a moist cake; use room-temperature ingredients, divide batter evenly, and avoid overmixing for an even rise.";

// Guard: never write an empty entry.
if (ENTRY.length === 0) {
  throw new Error("Refusing to write an empty entry text.");
}

// Encode explicitly as UTF-8 so the bytes on disk are exactly the text.
const payload = Buffer.from(ENTRY, "utf8");

try {
  mkdirSync("/output", { recursive: true });
} catch (err) {
  throw new Error(`Could not create /output: ${(err as Error).message}`);
}
const fd = openSync("/output/entry.txt", "w");
try {
  const written = writeSync(fd, payload);
  if (written !== payload.length) {
    throw new Error(`Short write: ${written} of ${payload.length} bytes.`);
  }
} finally {
  closeSync(fd);
}
chmodSync("/output/entry.txt", 0o644);
