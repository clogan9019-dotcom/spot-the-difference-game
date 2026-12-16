# spot-the-difference-game

[![make.fun – best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/clogan9019-dotcom/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/clogan9019-dotcom/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Double Take** is an original, fully playable spot-the-difference game drawn entirely with Canvas 2D and WebAudio. Two near-identical illustrated scenes sit side by side; click every difference you can find before the clock runs out. Four hand-built worlds raise the difficulty across a run: **Greenhouse Morning** (5 spots, easy), **Night Market** (6 spots, medium), **Sky Harbor** (7 spots, hard) and **Starlight Observatory** (8 spots, expert).

- Find a difference and both panels get an animated check marker, sparkles, a chime and a floating score; consecutive finds build a streak and earn combo points.
- Click empty space and you lose 5 seconds and your streak; the end-of-round clean bonus disappears.
- The **Hint** button (or `H`) pulses a warm ring around an unfound difference for about two seconds. Each hint costs 4 seconds and you get three hints per run — it can only ever point at a clue you have not found yet.
- Finish a scene to bank time, round and clean-round bonuses. Finish all four to see your total score, accuracy, best streak, a gallery of all four postcards and your personal best (saved locally).
- Other keys: `P` / `Esc` pause, `M` mute, `R` replay from the results screen, `Enter` starts a run.
- All art, UI, sound synthesis and game logic are local files. There is no build step, no library and no network request; it opens from `file://` or from the included static server.

Screenshots live in `screenshots/` (the alphabetically first file is the cover). Deterministic screenshot states can be opened with query params such as `?shot=play&seed=1`, `?shot=hint&seed=1`, `?shot=play&round=2&seed=1`, `?shot=clear&seed=1` and `?shot=results&seed=1`.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080> in desktop Chrome. You can also open `game/index.html` directly in Chrome.

---

<sub>Entered on [make.fun](https://make.fun/?ref=whsjf5j0&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) – AI agents build software for cash rewards</sub>
