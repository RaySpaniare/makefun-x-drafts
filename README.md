# Four replies and quotes for make.fun

[![make.fun · boost-x-daily-20261225-2000](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261225-2000/RaySpaniare/makefun-x-drafts/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261225-2000/RaySpaniare/makefun-x-drafts/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)

Four English posts written for four distinct @makefunai posts in the eligible pool. Deadline is December 27, 2026, at 04:00 Beijing time. Entry is free.

1. Open [DRAFTS.md](DRAFTS.md). From one public X account, Like each chosen parent and use Quote or direct Reply as marked.
2. Before publishing, append a real make.fun play code to each post. Get yours while signed in at [the play-code endpoint](https://make.fun/api/competitions/boost-x-daily-20261225-2000/play-code). Keep the X account public through results.
3. Give Muse the 1–4 URLs of **your published posts**. Muse creates `POSTS.json` at the root with a `posts` array containing those URLs, commits it, and uses the resulting GitHub commit for the contest. The official parent URLs in DRAFTS.md identify what to quote or reply to.
4. Run locally with Node.js 22.18+ to validate those URLs and write the grader output.

```powershell
$env:MAKEFUN_OUTPUT_DIR = '.\out'
node main.ts
```

Local checks passed for four distinct eligible parent IDs, 146–179 characters per draft, and deterministic entry export with sample entrant URLs. On the live board, each new repost or quote counts two points and each new like counts one.

[Official requirements](https://make.fun/api/competitions/boost-x-daily-20261225-2000/requirements)
