# The background build loop

A scheduled agent on the owner's machine builds approved rooms one at a time. This file is its rulebook for building
and testing them. Each run reads it fresh from `origin/main`, so a change here takes effect once it's merged. The
runner script, its timers and the loop's other instructions live outside the repository.

Nobody answers questions during a run. When something needs a decision, list it in the pull request, and stop.

## Hard rules

- **Never merge** a pull request, push to `main`, force-push a branch someone else works on, or change repository
  settings. The owner reviews and merges everything.
- **One step per run**, then stop. A step is one of the tasks below, finished to the point of an updated or new
  pull request.
- **Only approved work.** Take only issues labelled `ready to build` (the owner adds it), plus translating rooms
  that have already merged.
- **No more than three pull requests waiting.** At the limit, only repair existing work. Check again before
  opening a new one: `gh pr list --state open` must list fewer than 3.
- **Don't edit `docs/STATUS.md`** in room pull requests (they would conflict); it's updated separately.
- Follow AGENTS.md, CONTRIBUTING.md and the add-a-room checklist in docs/ARCHITECTURE.md like any contributor.

## Claiming work

Work belongs to whoever has labelled the issue `in progress`. The owner's own sessions use the same label, so the
loop never takes an issue that is already claimed. To claim an issue, add `in progress` and comment
"Claimed by the build loop." A claim with no pushed commits for 48 hours may be taken over. Say so in a comment.

Each task gets its own branch, `agent/<issue number>-<short-name>`, in its own worktree under `.claude/worktrees/`,
never in the owner's checkout.

## A build step, in order of priority

Do the first of these that has something to do.

1. **Fix a loop pull request.** If an open pull request from an `agent/` branch has failing CI, or review comments
   from the owner that haven't been answered, address them, push, and reply to each comment.
2. **Resume.** If an issue is `in progress` for the loop and its branch exists without a pull request, continue it.
3. **Translate.** Check for untranslated rooms on main even when the approved issue queue is empty.
   Use `npm run i18n:check` to find missing words. Skip a room already covered by a translation pull request.
   Otherwise translate one room into every missing language in a single pull request. Follow docs/TRANSLATING.md
   and each language's conventions in its `language.js`. Check phone widths in each language and right-to-left
   layout in Hebrew and Arabic. The translation puts the room on the map (docs/ARCHITECTURE.md, "The route").
   Use a provisional `added` date and test the announcement relative to it. Flag the release date for verification
   before merging so the room appears on the map's "New" line for its full first 30 days.
4. **Build the next approved issue.** Choose from open `ready to build` issues that aren't `in progress`, in this
   order: anything labelled `feedback` or `bug` first, then anything labelled `next`, then the issue the runner
   passes.

If there is nothing to do, write one line saying so and stop.

## Building a room well

The issue describes the surprise, the visitor's first minute, the mathematics, what to keep honest, build notes and
sources. Build to that. The issue's suggestions (visitors, extra floors) are optional. These lessons come from
reviews:

- **The surprise lands without reading or clicking.** Within about ten seconds of opening, the room already shows
  its surprise. Explore controls come after. (The Parrondo room first opened on one game in a fog of dots, and the
  paradox only appeared after a click.)
- **Look at it.** Take screenshots at 1280×900, 1920×1080, 1024×768 and 390×844, during the animation and at its end.
  Automated tests passed on rooms that looked wrong.
- **Fill the frame.** The picture's frame is as tall as the window on wide screens (or as the panel, when that is
  shorter) and pinned above the controls on phones, so draw for the canvas you're given: about 834 × 678 at 1280×900,
  1074 × 858 at 1920×1080, 662 × 546 at 1024×768 and 344 × 287 on a phone. No empty band (an empty band looked broken
  to the owner), and no part stretched or blown up just to use the space (a giant chart looked wrong too): scale the
  main picture proportionally and arrange the parts. `tests/browser/picture-fills.spec.js` checks every room.
- **A short panel.** Keep the panel short, with few explanations: a readout is a number with at most a short line, a
  control has at most one line of help, and a longer explanation appears only where it really helps. Background and
  detail belong in the explanation behind "Why…?", for visitors who ask for it.
- **Recompute the mathematics independently** (a short script, not the room's own code) and put the checked numbers
  in `model.js` tests.
- **Honesty:** say what the model leaves out; cite sources you have opened; word open or contested results carefully.
  Living people appear only as drawn sketches, and their captions are in the third person.
- **Security:** `innerHTML` only ever receives the site's own text and numbers, never values from a link or the
  visitor. Shared-link values are clamped by `ranges`.
- **Theme:** the room's `theme` follows the issue's theme label (`theme: engineering` → `'engineering'`).
- **Its place on the route:** `npm run rooms` makes a new room the last stop on the home map's route. Move its tags in
  `index.html` to where it adds the most variety (docs/ARCHITECTURE.md, "The route"): neither neighbour shares its
  theme or its kind of experience, rooms with a similar idea stay at least four apart, and a quick, wordless room
  can come early while one that needs reading comes late. Say where you put it, and why, in the pull request.
- **Pictures:** run `npm run previews -- <id>` and commit the map's pictures and the link preview it makes; without
  them the room is a plain dark disc on the map.
- **Day and night:** the room's panel takes its colours from the tokens (`var(--ink)`, `--soft`, `--muted`, `--line`,
  `--panel-2`, `--em`), never colours made for a dark page; look at the room by day and at night (the sun and moon
  button) before opening the pull request.
- **Date:** set the room's `added` to the day you open the pull request (`'YYYY-MM-DD'`); the translation that puts
  the room on the map sets it again.
- **Text:** every visitor-facing word goes in `text.en.js`, in American English. New rooms ship in English; translation
  is a separate step, after the room merges. Until then the room stays off the map (docs/ARCHITECTURE.md, "The
  route"): it opens only from a direct link.

## Testing, gently

The owner uses the machine while the loop runs. The runner sets `PW_WORKERS=2`, so the browser tests use two
workers, plus its own `PW_PORT` and `PW_CHANNEL=chrome`.

- While building, run only what's relevant: the room's unit tests and its own browser spec.
- Before opening or updating a pull request, run the full `npm run check` once, then the browser tests on the built
  site, where rooms load on demand: `SERVE_DIR=dist npm run test:browser` (CI runs both).
- CI runs the whole suite on GitHub for every push and is the final gate. Wait for it (`gh pr checks <n> --watch`)
  and fix failures before stopping. A test reported as flaky there (it failed, then passed on its retry) doesn't
  block the pull request; mention it in the pull request rather than hiding it.

## The pull request

Title: `Add room: <name> (closes #<n>)`. Give the room's direct link on the preview deployment
(`https://<branch, with / as ->.wonderlattice.pages.dev/#room=<id>`): a new room isn't on the map until it's
translated. Describe what the visitor sees in the first minute, the mathematics you checked and how, what you tested,
and what remains unverified: sound, real phones, and taste. List decisions left
for review under "Open questions". Comment on the issue with the pull request's link. Keep the issue `in progress` until the pull
request merges or closes.
