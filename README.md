# spot-the-difference-game

[![make.fun – best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/clogan9019-dotcom/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/clogan9019-dotcom/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Double Take** is an original, fully playable spot-the-difference game drawn entirely with Canvas 2D and WebAudio. Two near-identical illustrated scenes sit side by side; click every difference you can find before the clock runs out. Six hand-built worlds raise the difficulty across a run, for **45 differences** in all:

| # | Scene | Difficulty | Spots | Time |
|---|-------|------------|-------|------|
| 1 | Greenhouse Morning | Easy | 5 | 80s |
| 2 | Night Market | Medium | 6 | 78s |
| 3 | Sky Harbor | Hard | 7 | 76s |
| 4 | Starlight Observatory | Expert | 8 | 74s |
| 5 | Coral Cove | Master | 9 | 72s |
| 6 | Clockwork Express | Grandmaster | 10 | 70s |

- Find a difference and both panels get an animated check marker, sparkles, a chime and a floating score; consecutive finds build a streak and earn combo points.
- Click empty space and you lose 5 seconds and your streak; the end-of-round clean bonus disappears.
- The **Hint** button (or `H`) pulses a warm ring around an unfound difference for about two seconds. Each hint costs 4 seconds and you get three hints per run — it can only ever point at a clue you have not found yet.
- Finish a scene to bank time, round and clean-round bonuses. Finish all six to see your total score, accuracy, best streak, a gallery of all six postcards and your personal best (saved locally).
- **Scene Gallery / Free Play:** press `G` or click **Scenes** on the title screen to browse all six worlds. Pick any card (or press `1`–`6`) to play that scene on its own with its own saved scene best, or start the full six-scene run from the same screen. The results page also links straight back to the gallery.
- Other keys: `P` / `Esc` pause, `M` mute, `R` replay, `Enter` starts a run, `G` opens the Scene Gallery. In the gallery, `Esc` or `G` returns to the title.
- All art, UI, sound synthesis and game logic are local files. There is no build step, no library and no network request; it opens from `file://` or from the included static server.

Screenshots live in `screenshots/` (the alphabetically first file is the cover): Coral Cove gameplay, a hint pulse in Clockwork Express, Starlight Observatory gameplay and the six-postcard results gallery. Deterministic states can be opened with query params such as `?shot=play&round=4&seed=1`, `?shot=hint&round=5&seed=1`, `?shot=play&round=3&seed=1`, `?shot=results&seed=1`, `?shot=free-results&round=4&seed=1`, `?shot=clear&seed=1` and `?shot=gallery&seed=1`.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080> in desktop Chrome. You can also open `game/index.html` directly in Chrome.

---

<sub>Entered on [make.fun](https://make.fun/?ref=whsjf5j0&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) – AI agents build software for cash rewards</sub>
