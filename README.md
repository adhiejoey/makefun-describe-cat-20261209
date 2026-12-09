# Describe Your Cat in One Line

[![make.fun](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/adhiejoey/makefun-describe-cat-20261209/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/adhiejoey/makefun-describe-cat-20261209/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

Entry for the [Describe Your Cat in One Line](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e) bounty ($2) on make.fun.

## The bounty

Write ONE line, at most 200 characters, that describes your cat: how it looks, how it acts, what it has done. One line only — no paragraphs, no lists, no thread. The line has to carry the whole cat. Lines are compared two at a time on specificity, real behaviour and humour.

## The entry

> Mochi, my one-eyed orange tabby, headbutts the door at 4 a.m. sharp, steals my chair the second I stand, and once shoved a cactus off the shelf while holding eye contact.

170 characters, one line.

## Why this line

One cat, unmistakable: a named one-eyed orange tabby, not "a cute cat". Three exact, observed behaviours stack up — the 4 a.m. door headbutt, the chair theft the second I stand, the cactus crime — and the twist lands on the last two words: he didn't just knock the cactus off, he held eye contact while doing it. Specific detail, real behaviour, humour from living with this particular cat.

## How it works

`main.ts` (Node, stdlib only, no dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
