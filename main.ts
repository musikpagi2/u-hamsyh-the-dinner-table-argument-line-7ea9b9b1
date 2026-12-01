import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "A burger that needs two hands is not a burger, it is a structural failure you are expected to eat with a straight face.";

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

writeEntry();
