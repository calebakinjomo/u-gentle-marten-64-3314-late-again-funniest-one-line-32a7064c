# Late Again: Funniest One-Line Excuse

[![make.fun](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/calebakinjomo/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/calebakinjomo/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry for the [make.fun bounty "Late Again: Funniest One-Line Excuse"](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c).

## The entry

> Sorry I'm late — a goose claimed the zebra crossing and refused to negotiate.

## How it works

`main.ts` (Node 22) writes the single one-line excuse to `/output/entry.txt`.
It is fully deterministic — the same bytes on every run — with a contract guard
that throws unless the entry is 1–159 characters, a single line, and not only
whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
