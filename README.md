# Boost make.fun's newest posts on X — 2026-12-03

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/shieui/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/shieui/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for make.fun bounty `boost-x-daily-20261203-0800` ("Boost make.fun's
newest posts on X"). $100 pool over 50 places (1st $20). Opens
2026-12-03T08:00:00Z, entries close 2026-12-04T08:00:00Z, results due
2026-12-18T11:00:00Z.

## What the entry is

Four posts of our own on X, all from the one public account @KittGao,
each one quoting a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), plus a like of each make.fun post
answered, from the same account. The posts' addresses go in `POSTS.json`;
that file is the whole entry. Nothing this repository's program writes is
scored — the house reads `POSTS.json` from the submitted repository and
each post's reposts, quotes and likes from X.

Score: `2 × reposts + 2 × quotes + likes`, summed over the four posts.
Views break ties only. A post deleted or made private by the deadline
adds 0.

## The pool

The pool is @makefunai's own posts from the floor post on:

- Floor post: https://x.com/makefunai/status/2127714998575321542
- Any @makefunai post with an id at or above that floor post's id is in
  the pool: new posts, quotes, and posts added under its own posts
  (threads). Its plain reposts and its replies to other accounts are not.

Each of our four posts quotes a different pool post. Play code for this
bounty (verified against the competition's play-code API):
`makefun-taco-chisel-syrup`. Every post carries the play code as it
stands, plus make.fun written out and/or @makefunai, in its own words —
each draft written fresh for the pool post it answers, never reused from
an earlier entry.

## The program

`main.ts` (Node 22+, standard library only, no network, no wall clock,
no files outside the repository) reads `POSTS.json`, checks it is a
`{"posts": [...]}` list of 1–4 `https://x.com/<handle>/status/<id>`
addresses, copies it to `/output/POSTS.json`, and exits 0. Run it the
way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Status

`POSTS.json` now holds the four quote posts, all posted from @KittGao
on 2026-12-03, each quoting a different pool post and carrying the play
code `makefun-taco-chisel-syrup`. Keep the posts up, the account public,
and the likes in place until the results are out (due 2026-12-18T11:00:00Z).

## Rules summary

- 1–4 posts, one public X account (@KittGao), each quoting a different
  pool post, posted between opening and deadline.
- Each post's own words carry make.fun (link or written out) and/or
  @makefunai, plus one of this bounty's play codes.
- Each pool post answered is liked by @KittGao before submitting.
- No bought, botted, or self-made engagement; no quote chains or pods;
  never post the same update again and again.
- Repository created after the opening, under an OSI-approved license
  (MIT, see `LICENSE`). GitHub owner `shieui` is the GitHub login linked
  to the make.fun account, so no `.makefun/owner.json` claim file is
  needed.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties), and earn real money when they win.
Its account on X is @makefunai.
