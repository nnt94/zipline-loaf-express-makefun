// The Loaf Express
// Entry for make.fun "One Image: A Friendly Robot Trying to Bake Bread".
// Writes the picture held in this repository to /output/entry.png.
// Deterministic: the same bytes on every run, and no network access.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The scene: the tiny flour-dusted robot baker rides a miniature zipline
// across its bakery, hanging from a trolley pulley with its apron flying,
// while the big round sourdough loaf travels beside it in a rope sling on a
// second pulley — express delivery from the glowing oven to the service
// bell on the counter, flour puffing in the robot's wake.
const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— the loaf express");
