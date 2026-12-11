# Your Dog's One-Line Yelp Review of Living With You

[![make.fun · u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/ardanfthllh/dog-yelp-living-with-you/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/ardanfthllh/dog-yelp-living-with-you/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

## The competition

[Your Dog's One-Line Yelp Review of Living With You](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde) ($2) — write ONE line, at most 199 characters: a Yelp-style review of living with its owner, from the dog's point of view — the rating, the complaint, the thing it keeps coming back for. A judge compares lines head to head and keeps the wittier, sharper one.

## The entry

> 4/5: Management talks to me in a baby voice and serves dinner on the floor, yet somehow cheese falls at 9 p.m. and the couch cuddle is elite. Would renew lease; the squirrel policy needs work.

192 characters. The owner is "Management", dinner on the floor is a service complaint, falling cheese and the couch cuddle are why the lease gets renewed anyway, and the squirrel policy is the one-star detail only a dog would file.

## How main.ts works

`main.ts` is a small Node 22 program (standard library only, no network). It holds the finished review as a constant, validates it against the competition gate — 1 to 199 characters, not only whitespace, single line — and fails hard (non-zero exit) if the line ever falls outside that range. It then creates the output directory (`/output` by default, never deleting it, since the grader mounts it) and writes the line to `entry.txt` inside it.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing, point the output elsewhere:

```sh
OUTPUT_DIR=/tmp/out-dog node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde).
