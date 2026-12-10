# Work brief: modular bell ringers from a PowerPoint deck

Give this brief to Claude Code together with a PowerPoint file. It asks for what was built for
"Pop Music of the 1950s": **one small 3D game per slide**, kept as separate files in a GitHub repository. Any day's
bell ringer is then compiled from the slides the class covered the day before ("we covered slides 8–10"), in
the Tiny Diorama style, with every question marked correct or incorrect.

Working example: <https://50s.johnshawler.com/bell/1-7/>. Its code lives in
<https://github.com/johnshawler/50s> (`bell/`, `games/`, `tools/make_bell.py`).

## Fill these in before you send it

| | |
|---|---|
| Deck | *attach the .pptx (copy it out of OneDrive first; see Traps)* |
| Start from | https://github.com/johnshawler/50s |
| Repository for this deck | *a new repo such as `johnshawler/<topic>`, or "same repo" for more games from the 1950s deck* |
| Web address | *GitHub Pages custom domain, for example `<topic>.johnshawler.com`* |
| Who it is for | *for example: grade 7 general music* |
| Slides that get no game | *default: the title slide, agenda, review and quiz slides* |
| Questions per game | *default: 3* |
| First bell ringer to build | *for example: slides 1–7* |

## How the system works

```
lib/stage.js, lib/sound.js   rendering and sound kits (never change them)
bell/world.js                the shared diorama: round tile, ring road, toy car, signs, light, camera
bell/player.html             the page: title, question card (upper left), grading, sound, score card, saved progress
bell/deck.json               the deck's name, the game's title, the hub label, and which slides have no game and why
bell/board.html              storyboard: one 16-sample still per game (?slides=2-7)
games/slide-NN.js            ONE GAME PER SLIDE (the only files written per deck)
tools/make_bell.py           compiles bell/<slides>/index.html from the games for those slides
bell/<slides>/index.html     a compiled bell ringer, one self-contained page
```

A bell ringer is a round tile on a turntable. The toy car drives the ring road and stops once per game, in slide
order. Each stop is that slide's little scene: the student answers 3 questions there by tapping things in the
picture or the buttons under it. The scene acts out each answer and always ends up showing the right one. The
stop's sign flips to the accent colour when its questions are done, and the car drives on. After the last stop
the sun sets, the lamps come on and the score card opens.

`world.js` lays out any number of games: up to 6 fill the tile in 60° wedges, fewer leave little parks in the
empty slots, and more than 6 make the tile larger.

## Daily use

When the teacher says "make the bell ringer for slides 8–10":

1. Check that `games/slide-08.js` to `slide-10.js` exist. If a slide has no game and should have one, write it
   first (storyboard it and get an OK; see below). Slides listed under `noGame` in `bell/deck.json` are skipped.
2. Run this from the repository root:

```bash
python3 tools/make_bell.py 8-10
```

3. Test it (see Testing), then commit and push to `main`. GitHub Pages publishes
   `https://<domain>/bell/8-10/` about a minute later. Lists also work: `2,4,6` becomes `bell/2_4_6/`.
4. Send the teacher the link. `bell/index.html` lists every compiled bell ringer.

## Setting up a new deck

1. Clone the "start from" repository into the new repository: keep `lib/`, `bell/world.js`,
   `bell/player.html`, `bell/board.html` and `tools/make_bell.py`. Delete `games/`, every `bell/<slides>/`
   folder and the 1950s files you do not need (`index.html`, `scenes/`, `video/` belong to a different set).
2. Write `bell/deck.json` with the deck name, the game's title, the hub label and the no-game slides.
3. Turn on GitHub Pages (branch `main`, folder `/`) and add the `CNAME` file for the domain.
4. In `bell/deck.json` set `name` (the game's title on the start screen, like "Spin the Fifties") and `hub`
   (four short words for the label of the giant record in the middle of town: top, bottom, left, right), and
   `turnIn` (the line on the score card telling students how to hand it in, for example "Take a screenshot here
   and attach it to your Schoology assignment."). The shared files contain no topic words.

A lighter option keeps a second deck in this repository, in its own folder (the brass deck lives in `brass/`):
`brass/deck.json`, `brass/games/slide-NN.js`, compiled with `python3 tools/make_bell.py 1-2 --deck brass` into
`brass/1-2/index.html` (and the list `brass/index.html`), storyboarded with `bell/board.html?deck=brass&slides=1-2`.
Each deck folder keeps its own saved answers in the browser, so the two decks never mix.
   Optionally, `kinds` renames one compiled set without changing its address, for example
   `"kinds": {"1-10": "Practice test"}` makes `bell/1-10/` call itself a practice test instead of a bell ringer.

## Reading the deck

- Extract every slide's text and speaker notes, and render the slides to images so you see the layout (use the
  pptx skill's `slide_text.py`; if `python-pptx` is missing, unzip the file and read `ppt/slides/slideN.xml` in
  the order given by `ppt/presentation.xml`).
- Every word, date and number a student sees must come from the slide face. Notes help you understand a slide;
  facts in a question must be on the slide or clearly stated in its notes. List anything you inferred.
- Decide which slides get no game (title, agenda, review) and record them in `deck.json` with a reason.

## Storyboard first, then stop for an OK

Before writing a game for real, block it out and show it. For a whole new deck, do this for the first set of
games:

- Render the stops with `bell/board.html?slides=<range>` (serve the repo with `python3 -m http.server`). It
  shows each stop with all its questions answered, plus the overview, a drive and the finale.
- Under each still: the slide it comes from, the 3 questions with their answers and decoys, what moves when the
  student answers (right and wrong), and the sounds.
- Below: every fact you assumed or inferred, the slides with no game, and any decision the teacher must make.
- Show it to the teacher and wait for an OK. Build exactly what was approved.

## Writing a slide game

One file, `games/slide-NN.js`, calls `BELL.game({...})`. Read `games/slide-02.js` (choose), `slide-04.js`
(type, pick) and `slide-06.js` (pick, choose, beats) as the pattern.

```js
BELL.game({
  slide: 8,                         // the slide number in the deck
  word: 'SHORT SIGN',               // the stop's sign, in capitals, 1–2 short words
  title: 'Name of the game',        // caption and score card heading
  from: 'The slide’s title',        // the slide face title, for reference
  questions: [ /* exactly 3, see the kinds below */ ],
  build(sg, W) {                    // build the stop's scene in its frame; return update(t, A, D)
    // ... meshes made with W.box, W.peg, W.record, W.plaque, ...
    return (t, A, D) => { /* set the whole stop for time t: A('q1') = { t, ok, value } once answered; D('q1') = the selection not yet checked */ };
  },
  sound(k, q, a) { /* schedule this game's sounds for answer a to question q, at the same times as the picture */ },
});
```

### Question kinds (the player handles all five)

| kind | fields | the student | correct when |
|---|---|---|---|
| `choose` | `options: [{id, label, color?}]`, `answer`, optional `item: {text, swatch?}`, optional `pick` | taps one option or the matching object | value equals `answer` |
| `type` | `answer`, optional `accept: []`, `placeholder` | types a word | spelling within 2 letters (5+ letter words) |
| `pick` | `options`, `answer: [ids]`, `count`, optional `pick` | chooses exactly `count`, then Check | the set equals `answer` |
| `count` | `total`, `answer`, `range: [lo, hi]`, `unit`, `go`, `ref`, `pick` | taps objects to switch them on (or uses + / −) | the number on is inside `range` |
| `beats` | `answer: [2, 4]` | chooses beats 1–4, then Play | the set equals `answer` |

Every question also has `id` (`q1`–`q3`), `prompt` and `explain` (one sentence shown after answering, which
teaches the right answer). `pick: 'year'` means tapping a hitbox registered as `'year:<option id>'` answers
the question.

### The stop's frame and the helpers

- `sg` is the stop's group: **x to the right, z toward the camera (and the road), y up**. Keep the scene inside
  x from −1.9 to 1.9 at the back (z ≈ −1.3) and from −2.6 to 2.6 at the front (z ≈ 1.6). The neighbours' wedges
  start outside that. Buildings go at the back (z ≈ −0.5), the things the student taps at the front (z ≈ 0.6 to 1.1).
- The stop's sign stands at (0, 0, −1.5) at height 2.35. Keep tall things off that spot.
- The parked car is at `W.carLocal` (front left). Things that fly in start there.
- Helpers on `W`: `THREE, K, PAL` (the palette), `put, box, cyl, decal, group, plinth, plaque(text…),
  windowPane, gable, prism, loft, ring, lip, peg(color, hat), tree, record(r, label), lampPaint, paint`; motion:
  `hop, bump, wobble, blink, mix, trap`; state: `hover(id)`, `active(qid)`, `dusk(t)`; registration:
  `pickable(W.hitbox(…), 'kind:id')` and `chimney(at, {size, rise, drift})`.
- `update(t, A, D)` sets everything for time `t` and nothing may build up between calls: no `Math.random`,
  dates, timers, or meshes made inside update. Animations are functions of `t - A(q).t`.

### Rules for the games

- 3 questions per slide, each about a different idea on that slide where possible.
- **The picture ends right.** Whatever the student answers, the scene then shows the correct answer. A record
  lands on its real year, the right musicians walk in, and the right barrels pour. A wrong choice makes the
  tapped object wobble (and buzz). The score card keeps the record of what was right.
- Decoys come from the same deck or are plainly wrong. Do not label anything in a way that gives the answer away.
- When three questions are one-to-one matches (three records, three rows), add a decoy target so the last one
  is not free.
- Things that are tapped should be at least about 0.5 units wide, and given a generous `hitbox`.
- Words in the scene are short labels on cards (`W.plaque`, at least 0.25 units tall). The questions live in the
  question card, not in 3D.
- **Every question goes in the upper-left corner, so it is easy to see.** The player shows the whole question in
  one card there: the stop's name, the prompt, the clue and the answer buttons (or the typing box, the counter or
  the beat pads). Do not move any of it to the bottom or the middle of the picture. The answer feedback appears in
  the upper-right corner. The card covers the upper-left corner of the picture (the far left of the stop and the
  sign's number), so keep tappable things and anything a question is about out of the back-left; the front row
  (z 0.6 to 1.1), where tappable things go, is never covered. On a phone held
  upright, the card sits directly under the picture.

## The look (Tiny Diorama; already built into `world.js`)

A whole little world on one floating tile, like a designer's model on a desk: chunky rounded buildings, peg
people and lollipop trees in a few matte paint colours, on a thick slab whose cut side shows soil, clay and rock.
One soft warm sun from the front left that sinks and warms at the finale; a cool sky that darkens every crease.
Long lens, three-quarter view from above. Tilt-shift: a thin sharp band on the action, with the near and far
edges melting away. One accent colour (`PAL.accent`) is kept for the car and the finished signs. Everything is
built in code: no downloaded models, images or textures. Keep each new stop in this look: simple forms, the same
paints, the same small motions (hops, wobbles, spins, puffs, lights coming on).

## Grading and results

- Every question is marked **correct** or **incorrect** on the first answer. No points, no stars, no retries.
- The score card shows name, date, attempt number, "X of N correct" and the percent, every question with ✓ or ✗,
  and what the student answered when it was wrong, laid out to fit on one screen (with more than 18 questions it
  switches to a tighter layout so it still fits). Its `turnIn` line (from
  `deck.json`) tells students how to hand it in. For the 1950s deck: take a screenshot and attach it to the
  Schoology assignment. **Copy results as text** is there as a backup.
- Progress saves in the browser (`localStorage`, one key per bell ringer). Reloading continues where the
  student stopped, and an answer cannot be changed. "Start over" raises the attempt number.
- Nothing is sent to a server. If the teacher wants a whole-class view, raise it as a storyboard decision.

## Testing (every time)

1. Serve the repo locally and open `bell/<slides>/`.
2. Play every question, with at least one wrong answer per game and every kind of question. Tap the 3D objects
   for some and use the buttons for the others. The final score must match what you answered.
3. Reload in the middle: the page must welcome the student back and continue at the next question.
4. Check every question appears in full in the upper-left card, with nothing important hidden behind it. Check
   phone width (375 px): no sideways scrolling, and the question card sits under the picture.
5. Check the console has no errors, and look at a screenshot of every stop and of the score card.
6. Check "Copy results as text", and that the whole score card fits on a 1366×768 screen for a screenshot.
7. Check the sound really plays (see Traps): in the browser, the AudioContext must be `running` and its
   `currentTime` must advance.

## Publishing

Push to `main`. GitHub Pages serves `https://<domain>/bell/<slides>/`. For the 1950s deck, a Cloudflare Worker
also forwards `https://johnshawler.com/50s/<slides>` to `https://50s.johnshawler.com/bell/<slides>/`. It's the
`fifties-bell-ringers` Worker in `tools/worker/` (route `johnshawler.com/50s/*`; deploy with `npx wrangler deploy`
from that folder). A new deck can get the same short link by
deploying a copy of that Worker with a new route and upstream: the brass deck's is `brass-bell-ringers` in
`tools/worker-brass/` (route `johnshawler.com/brass/*`, upstream `https://50s.johnshawler.com/brass/`), and the
"Five Eras, Five Sounds" deck's is `eras-bell-ringers` in `tools/worker-eras/` (route `johnshawler.com/eras/*`,
upstream `https://50s.johnshawler.com/eras/`). When you hand a link to the teacher, give the johnshawler.com short
link, not the 50s.johnshawler.com address.

## Traps already found

- **OneDrive files.** On macOS the shell cannot read files in the OneDrive folder ("Operation not
  permitted"), even after folder access is granted. Look for a copy on the Mac's own Desktop or in Downloads, or
  ask the teacher to copy the deck there.
- **Hidden preview pane.** `requestAnimationFrame` does not fire when the preview pane is hidden, so loops that
  wait on it stall. Use `setTimeout` between storyboard stills. Screenshots of the pane can lag a few hundred
  milliseconds behind the page, so check state with JavaScript, not only pictures.
- **Headless Chrome on macOS.** Use `--use-angle=metal` for the GPU. There is no `timeout` command, so wrap the
  call as `perl -e 'alarm 110; exec @ARGV' "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" …`.
  `--dump-dom` with `--virtual-time-budget` saves a rendered storyboard page.
- **Live speed.** Live play renders 1 sample at 1280×720, with a cheap tilt-shift filter instead of true depth of
  field. Stills use 16 samples. Keep stops light (a few dozen meshes) so school Chromebooks keep up.
- **Overlap.** Before adding a big building, check its corners against the wedge limits above. Neighbouring
  stops collide near the hub first.
- **Sound.** Schedule background sound a few seconds ahead at a time, never for the whole session. Scheduling
  30 minutes of record crackle at the start created about 6,400 sound sources and silenced the game on real
  machines. The player places every sound on the audio clock (`at()` in `player.html`), so sounds still land
  on their picture if the audio clock drifts. The in-app preview pane has no real audio device, and its audio
  clock runs slow, so confirm sound in a normal browser.
- **Timing.** The player waits after each answer for its animation (choose 2 s, type 2.8 s, pick 4.2 s, count
  2.6 s, beats 5.4 s). If a new game's animation runs longer, raise the matching hold in `player.html`.
