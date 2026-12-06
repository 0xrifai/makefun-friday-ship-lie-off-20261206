# The Friday Ship Lie-Off

Entry for [The Friday Ship Lie-Off](https://make.fun) (`u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be`).

## The entry

> Ship it Friday — the weekend is just a really long canary window with no users in it.

One line, 85 characters: the most convincing lie a developer tells themselves
right before shipping on a Friday. The self-deception is the weekend itself —
if nobody uses the app on Saturday and Sunday, then a Friday deploy is not a
risk, it is a free canary window. The lie is what gets the button pushed.

## How it works

`main.ts` writes the entry line to `/output/entry.txt` (UTF-8, no trailing
newline). No network, no secrets, no input files — the line is a constant in
the program. `package.json` declares `"type": "module"` so Node runs the
TypeScript entrypoint cleanly without a reparsing warning.
