# Pop Music of the 1950s: five graded experiences

Five short 3D animations in the "Ink and Toon" style, built with three.js from the slides of a general-music lesson
on 1950s pop. Each one ends with a check the student answers by tapping the objects in the scene, and a score card
adds the marks up out of 28.

| # | Experience | From the deck | Check |
|---|---|---|---|
| 1 | Small, cheap, and yours | Slides 5 and 2 | pick the three inventions; one number question (4 points) |
| 2 | Two worlds | Slides 3 and 4 | sort six clues: pop or rock (6) |
| 3 | Three styles in one | Slide 6 | pick the three styles; clap the backbeat (7) |
| 4 | How teenagers heard the music | Slide 10 | match six places to six objects (6) |
| 5 | Five artists to remember | Slide 11 | match five clues to five artists (5) |

## Use it

`index.html` is the whole thing in one file. It loads three.js 0.187.0 and three Google Fonts from their CDNs, so it
needs to be served over http(s) (GitHub Pages works; opening the file straight from disk may not, because browsers
block module imports on `file://`).

- Play/pause, scrub, time, sound toggle, loop (on by default).
- "Your turn" starts the check for that chapter. Answer by tapping the picture or the buttons under it.
- "Score card" shows the name, every answer and the total, and can be copied as text. Scores are kept in the
  browser they were made in (`localStorage`), nowhere else.

`storyboard.html` is the approved storyboard: one still per beat, with timings, on-screen text, moves, camera and sound.

`video/` holds one MP4 of each animation: 1920x1080, 30 fps, 16 samples a frame, sound at about -15 LUFS. They were
rendered in headless Chrome with a software renderer (no GPU was available), which changes the speed, not the picture.

## How it is put together

```
lib/stage.js    the rendering kit (unchanged): one clock, seek(t) renders the whole frame for time t
lib/sound.js    the synthesized sound kit (unchanged): the same score plays live or renders offline
lib/ink.js      the Ink and Toon look: banded fills, brush outline, marks, lettering, print finish, staging helpers
lib/props.js    the 1950s objects: records, pocket radio, TV, microphone, guitars, amp, jukebox, piano ...
lib/tunes.js    shared bits of music, all on the 15-drawings-a-second grid
scenes/e1..e5   one style object per experience: content block, timing, build(S) -> update(t), sound(k), check
src/app.html    the player: chapters, controls, tap-to-answer checks, score card
tools/          build and render scripts
```

Every scene is a pure function of time: `update(t)` sets the whole scene for time `t`, so frames can be rendered
in any order. Props move on twos (15 drawings a second); only the camera moves on every frame.

## Rebuild

```bash
python3 tools/make_final.py
```

writes `index.html` (and local test copies under `out/`). To render stills or video you also need a local copy of
three.js and a web server:

```bash
mkdir -p out && curl -o lib/three.module.js https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js && curl -o lib/three.core.js https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.core.js
```

```bash
python3 -m http.server 8765
```

```bash
node tools/render.mjs 1
```

`tools/render.mjs <chapter>` drives headless Chrome (Playwright), seeks every frame at 30 fps with the full sample
count, pipes the frames to ffmpeg and muxes the offline-rendered sound.

## Bell ringers: one game per slide

Separate from the five experiences above, `bell/` and `games/` hold **bell ringers** in the Tiny Diorama style:
a round town on a turntable where a toy car drives to one stop per slide, and the student answers 3 questions
at each stop. Every question is marked correct or incorrect, and a score card can be copied as text.

- `games/slide-NN.js`: one game per slide (slides 2 to 10, every slide of the deck but the title slide)
- `bell/world.js`, `bell/player.html`: the shared diorama and the page around it
- `bell/<slides>/index.html`: compiled bell ringers, live at `https://50s.johnshawler.com/bell/<slides>/`
  and at `https://johnshawler.com/50s/<slides>`. Compiled so far: `1-7`, `1-10` (the whole deck, called a "Practice test" on its page through `kinds` in
  `bell/deck.json`) and `8-10`.

To make the bell ringer for the slides covered yesterday:

```bash
python3 tools/make_bell.py 1-10
```

The brass-instruments deck is kept in `brass/` (its own `deck.json` and `games/`); compile it with
`python3 tools/make_bell.py 1-2 --deck brass` and storyboard it with `bell/board.html?deck=brass&slides=1-2`.
Its bell ringers are live at `https://50s.johnshawler.com/brass/<slides>/` and at
`https://johnshawler.com/brass/<slides>` (the `brass-bell-ringers` Worker in `tools/worker-brass/`).
Compiled so far: `1-2` and `4-5`.

The music-history deck "Five Eras, Five Sounds" is kept in `eras/` the same way; compile it with
`python3 tools/make_bell.py 1-3 --deck eras` and storyboard it with `bell/board.html?deck=eras&slides=1-3`.
Its bell ringers are live at `https://johnshawler.com/eras/<slides>` (the `eras-bell-ringers` Worker in
`tools/worker-eras/`, which serves the GitHub Pages copy at `50s.johnshawler.com/eras/<slides>/`). Give teachers
the johnshawler.com address. Slides 12 and 13 (review) and 14 (pop quiz) get no game. Compiled so far: `1-3`, `4-6`.

`bell/board.html?slides=2-10` renders a storyboard still of every stop. `BELLRINGER_BRIEF.md` explains the whole
system, how to write a new slide's game, and how to start the same thing for another PowerPoint.

## Facts shown

All dates and numbers come from the slide faces: the 45 in 1949, the pocket transistor radio in 1954, U.S. homes
with a television about 9% (1950), 65% (1955) and 86% (1959), rock and roll "about 1954" / "1955 and after",
Sister Rosetta Tharpe "from the late 1930s". Objects stand in for people, as in the deck.
