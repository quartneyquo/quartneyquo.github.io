# Opaca’s Math Trail leaderboard

The static game in `public/arcade/games/opaca-math-trail/index.html` calls two public functions through the Convex HTTP API. Only **Post score** submits a result. Device saves, handwriting, and answer history stay in the browser.

- `scores:list` returns ten runs at a time and a cursor for the next page. Each mode, level, operation set, and missing-number setting has a separate ranking.
- `scores:submit` accepts an anonymous result and a random per-round identifier. Repeating a submission returns the original score ID. The server checks bounds and penalties and limits the rate of posts. Scores come from the browser, so this is a casual board with no verified player identities.
- Quick 20 and Long 100 rank lower times first. Time Dash and Practice rank higher counts first. More first tries break ties, followed by earlier submission time.

## Development

From `math-trail-scores`, run `npm ci` and select the existing `opaca-math-trail` development project with `npx convex dev --configure existing --once`. Run `npx tsc --noEmit -p convex/tsconfig.json` to check the code. Use a local copy of the game with its `scoreHost` set to the development Convex URL for test posts.

GitHub Pages publishes the game. Convex deploys separately with `npx convex deploy`. Confirm the project before deploying. No credentials belong in the game or repository.
