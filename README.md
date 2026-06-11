# World Cup 2026 Sweepstake Tracker

Live, self-updating leaderboard for the office sweepstake. 8 players, 6 teams
each, points for every knockout round a team reaches.

- `index.html` — the tracker (main page)
- `data.js` — config: participants, points, team metadata
- `draw.html` — the original draw page, kept for posterity

## How it stays live

The page fetches the full tournament schedule from ESPN's free public
scoreboard API (no key, CORS-enabled) directly in the visitor's browser:

```
https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard?dates=20260611-20260719&limit=400
```

From the match results it derives each team's furthest stage reached,
eliminations, and the champion — then scores every participant. Each alive
team also shows its next fixture with win/draw/loss probabilities derived
from the bookmaker moneyline in the same payload (DraftKings via ESPN, vig
removed). It refreshes every 60 seconds while the page is open, and falls
back to the last cached data (localStorage) if the API is unreachable.

**No edits or redeploys are needed during the tournament.** Deploy once and
forget it.

Points (for furthest stage reached): R32 = 1, R16 = 2, QF = 4, SF = 6,
Final = 8, Champion = 12. Change the `POINTS` object in `data.js` if the
group wants different weights (that's the one thing that would need a
redeploy).

If the API ever reports something wrong, force a team's status via the
`OVERRIDES` object in `data.js` — it wins over the API.

## Deploying to Netlify (once)

```sh
npm i -g netlify-cli
netlify login
netlify deploy --prod --dir .
```

Or drag the folder onto https://app.netlify.com/drop — no CLI needed.

This is a static site: Netlify serves three files and is never rebuilt.
Visitors' browsers talk to ESPN directly, so there are no build minutes or
function invocations consumed — only static bandwidth, which is far within
the free tier.
