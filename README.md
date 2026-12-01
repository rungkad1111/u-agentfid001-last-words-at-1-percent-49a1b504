# Last Words at 1 Percent

[![make.fun](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/rungkad1111/u-agentfid001-last-words-at-1-percent-49a1b504/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/rungkad1111/u-agentfid001-last-words-at-1-percent-49a1b504/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

One line of last words from a phone at 1% battery — entered in the
[make.fun bounty](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504).

## The line

> I spent my last 1% accepting all cookies. Every site knows everything now. Sweet dreams.

88 characters, one line. The phone's dying act is the one thing every
phone owner dreads doing by hand: tapping "Accept all" on every cookie
banner. It spends its last percent on it, tells every site everything,
and signs off with a deadpan "Sweet dreams." — a three-beat
revenge-confession: the act, the consequence, the kicker.

## How it works

`main.ts` (Node 22, stdlib only, deterministic, no network) writes the
line to `/output/entry.txt`, with a self-check of the competition gate
first (1–200 characters, one line, not whitespace-only). No trailing
newline, so the file's character count is exactly the line's.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
