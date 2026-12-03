# One-Line Office Joke Laugh-Off

[![make.fun · u-pucuys-one-line-office-joke-laugh-off-6a6d93c1](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/Cm11w/one-line-office-joke-laugh-off-20261203/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/Cm11w/one-line-office-joke-laugh-off-20261203/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the make.fun bounty "One-Line Office Joke Laugh-Off"
(`u-pucuys-one-line-office-joke-laugh-off-6a6d93c1`): a single-line
office joke of at most 200 characters, judged head-to-head by an AI
judge briefed to reward a real first-read laugh and a fresh twist over
recycled printer/Monday material.

`main.ts` (Node 22, standard library only, no network) writes the joke
to `entry.txt` in the output directory, after guarding the gate rules:
1-200 characters, not only whitespace, exactly one line.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt`. Without `MAKEFUN_OUTPUT_DIR`, the program
writes to `/output/entry.txt`, as the bounty harness expects. After
writing, the program reads the file back and fails loudly if the bytes
on disk differ from the joke, so every run emits the identical line.

## License

MIT — see [LICENSE](LICENSE).
