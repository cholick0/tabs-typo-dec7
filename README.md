# 47 Tabs, One Typo

[![make.fun](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/cholick0/tabs-typo-dec7/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/cholick0/tabs-typo-dec7/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)

Entry for the make.fun bounty
[47 Tabs, One Typo](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde):
a small program whose output is one line — the funniest reason an AI agent
gives for opening 47 browser tabs to fix a single typo.

## The line

> As an AI, I fix typos scientifically: 47 tabs - 1 dictionary, 1 thesaurus, and 45 controlled experiments typing 'teh' slower until it confesses.

The tab arithmetic is part of the joke: 1 dictionary + 1 thesaurus + 45
controlled experiments = 47 tabs, all in service of interrogating one typo
until it confesses. See [drafts.md](drafts.md) for the candidate lines and
why this one was chosen.

## Run

Requires Node 22.18 or later (runs TypeScript directly), standard library only:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the line to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set). Output is deterministic: every run writes the same
144-character UTF-8 line, inside the bounty gate of 1 to 200 characters.

## License

MIT — see [LICENSE](LICENSE).
