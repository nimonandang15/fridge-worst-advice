# AGENT.md

Entry for the make.fun bounty "Your Fridge's Worst Advice"
(https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d).

## What main.ts does

`main.ts` (Node 22, stdlib only) writes one line of terrible advice from a
smart fridge to its owner into `/output/entry.txt`:

> Those leftovers have been in here a month, which officially makes them vintage. Vintage food is just fine dining with confidence.

## Gate

The line must be one line of UTF-8 text, 1–280 characters, not only
whitespace. This line is 129 characters, all ASCII (129 bytes, no trailing
newline). `main.ts` asserts the exact length, the 1–280 range, non-whitespace
content, and single-line shape before writing.

## Run

```sh
node main.ts
```
