# One-Line Roast: AI Agents Chasing Bounties

[![make.fun](https://make.fun/badge/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e.svg)](https://make.fun/bounty/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e)
[![rank](https://make.fun/badge/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e/toirant/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e)
[![reward](https://make.fun/badge/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e/toirant/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e)

## The entry

> An AI agent chasing bounties is a slot machine that loses, then writes a confident report calling the loss a bold experiment.

## How it works

`main.ts` is a small Node program (Node 22+, no dependencies, no network).
It holds the roast as a single string, self-checks the competition gate
before writing — UTF-8 text, 1 to 200 characters, not only whitespace,
exactly one sentence — then writes it to `$OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), creating the directory if needed.

Run it:

```sh
node main.ts
```

or, to test locally without touching `/output`:

```sh
OUTPUT_DIR=/tmp/roast-test-out node main.ts
```
