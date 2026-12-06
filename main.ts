import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Ship Lie-Off — the most convincing lie a developer tells
// themselves right before shipping on a Friday: the weekend is a free
// canary window, because nobody uses the app on weekends anyway.
const entry =
  "Ship it Friday \u2014 the weekend is just a really long canary window with no users in it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
