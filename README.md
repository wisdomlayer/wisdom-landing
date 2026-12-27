# Wisdom landing

The Wisdom landing page: a Next.js app that renders to one static page.

One frame runs down the page: two rails, hairlines between sections, and every picture flush in its own cells. Each picture looks like the Wisdom Server dashboard, and lines are straight or turn at right angles.

- **Hero:** the solution first ("Keep the intent behind your code."), what we build in the line under it. The picture is GitHub's commit list, in GitHub's colours, joined to the session behind the chosen commit: what changed, and why. It opens on `OPENS_ON`, a commit that needs no story. Below it, one strip of facts and the demo film.
- **Follow one decision:** the map. Every section after it follows the same commit, `9c983e2`, in the order things happen, and its name stays under the menu while you read.
  1. **Collaboration:** three sessions from three agents, each joined to its commit on one line.
  2. **Review:** the diff beside the session that wrote it; "Why?" on a file opens the turn. Wisdom Server.
  3. **Past decisions:** ten months later, the same request with Wisdom and without it. This is in Wisdom itself.
  4. **Governance:** sessions go into Wisdom and one playbook comes out for every agent: policies, skills, decisions, guides. Decisions and guides exist today; policies and skills made from sessions do not yet.
- **Security:** the box is the customer's network. The server is joined to GitHub; we are outside and joined to nothing.
- **Footer:** the wordmark, with the bot as its "o".

Keep it short: one line of text per section, and the picture says the rest. Solution first, problem second.

Plex Sans is us, Plex Mono is the machine, and cream is what a person said. Green joins the two.

## What is real

- The answers with and without Wisdom are real Claude Code answers, word for word and shortened, from `../wisdom-demo-film/real-runs`. So is the count, 3 of 3 runs each way.
- Commit `9c983e2` is from that same project: Karan's words and the agent's replies (their first sentences). Its code in Review is shortened and renamed so a visitor can read it. The other commits in `lib/commits.ts` are written for this page, and so are the playbook under Governance.
- The project lives in one file, `lib/commits.ts`, so a person, an agent, a hash or a quote is the same wherever it appears. Each person keeps to one agent. Every commit must look odd in the code until you read what was said, and must make sense to somebody who runs billing.
- The facts under "It runs on your own server" come from `server/SETUP.md` and `server/GITHUB.md` in `wisdom-server`. The server contacts GitHub and nothing else.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production preview:

```sh
npm run build
npm run start
```

## Checks

```sh
npm run lint
npm run build
npm run test:e2e
```

The browser tests start the production app on port 3100, so build first. To use an existing Chromium or Edge, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path.

The tests cover:

- Layout at eight viewport sizes, from 320px to 2560px: no sideways scroll and no page errors.
- The nav links, and that every link on the page leads somewhere.
- The log opens commits by itself, and stops once the visitor picks one.
- The map leads to the four steps in order, and each step's name stays in view while you read it.
- Each session stays joined to its own commit, wide and narrow, with the same words as in the log.
- The film: it plays muted, stays paused once paused, the progress bar seeks, and the sound turns on.
- The two answers, "Why?" on a file, what sessions become, the setup prompt and the booking days.
- Phones and reduced motion: nothing moves on its own.

To run them side by side: `npx playwright test --fully-parallel --workers=4`.

## The film

The page plays the demo film, which still says Wisdom Enterprise, the earlier name of Wisdom Server: music only, muted until the visitor turns the sound on. Its source and its 4K master are in `../wisdom-demo-film`, which has its own README. To update the site's copy after a new render (2560×1440, 60 fps):

```sh
ffmpeg -i ../wisdom-demo-film/wisdom-enterprise-demo.mp4 -vf scale=2560:1440:flags=lanczos -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart public/film/wisdom-enterprise-demo.mp4
ffmpeg -ss 24 -i ../wisdom-demo-film/wisdom-enterprise-demo.mp4 -frames:v 1 -vf scale=1920:-1 -q:v 3 public/film/wisdom-enterprise-demo-poster.jpg
```

If its length changes, update `WALKTHROUGH.duration` in `lib/content.tsx`.

`lib/film/`, `npm run film:sync` and `npm run film:render` belong to the previous walkthrough. The page no longer uses them.

## Structure

The page is composed on the server. The client components only add behaviour.

```text
app/layout.tsx            fonts (self-hosted) and metadata
app/page.tsx              every section, in order
app/globals.css           all styles, in rem
components/
  history.tsx             the hero: GitHub's commit list, and the session behind the chosen commit
  hero-film.tsx           the MP4 under a plain video bar (play, progress, time, sound, full screen); plays only on screen
  sessions.tsx            three sessions joined to their commits on one line
  answers.tsx             the two real answers to one request
  why.tsx                 a diff beside the session that wrote it
  governance.tsx          sessions in, one playbook out
  network.tsx             the customer's network, GitHub, and us
  people.tsx              the portraits, the agents' logos and the Wisdom mark
  setup-prompt.tsx        one button that copies the setup prompt
  faq.tsx                 questions, as native <details>
  talk.tsx                the next ten weekdays; each opens the booking page on that day
  footer.tsx              links, wordmark, social icons
  footer-bot.tsx          the bot's eyes follow the pointer
lib/
  commits.ts              the project in every picture: people, agents, commits and words
  content.tsx             shared links, setup prompt, FAQ and footer links
  motion.ts               phone and reduced-motion rules, and useSteps for the pictures that change by themselves
  film/                   the previous walkthrough, no longer used
scripts/
  sync-film.mjs           previous walkthrough -> lib/film/film.generated.js
  render-walkthrough.mjs  previous walkthrough -> MP4 and poster
```

## Behaviour worth knowing

- **Scrolling is always the browser's own.** Nothing catches the wheel. Nothing waits for a scroll position, so no picture is ever half drawn.
- **Pictures that change by themselves** (the commit list, governance) do it only while on screen, for a few turns, and stop as soon as the visitor touches them.
- **Phones (700px and narrower) and reduced motion:** nothing moves on its own, and the film shows its poster with native controls. Taps still work.
- **Up to 1000px wide,** the pictures stand up: what ran across runs down one vertical line.
- **Big screens:** the root font size grows from about a 1600×1000 window, by the smaller of width and height, up to twice the size. Everything is in rem, so the whole page grows with it.
- Link directly to `#collaboration`, `#past-decisions`, `#code-review`, `#governance` or `#security`.
