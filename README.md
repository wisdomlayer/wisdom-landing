# Wisdom landing

The Wisdom landing page: a Next.js app that renders to one static page.

- **Hero:** a tilted contribution board with "wisdom" written in it, and the walkthrough film as an MP4.
- **Collaboration** shows how Wisdom links sessions from three different coding agents to one shared commit history.
- **Central intelligence** previews how Wisdom will use sessions linked to commits to understand intent, identify team preferences and create policies for agents.
- **Code review** previews how reviewers can check code changes and recorded agent actions against team policies and their intent.
- **Governance** previews the planned Enterprise audit report linking a merged change to its agent session, review and approval.
- **Onboarding** follows a new teammate’s question back to the shared session that explains a decision.
- **Footer:** the wordmark, with the bot as its "o".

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

- Layout at six viewport sizes, from 320px to 2560px: no sideways scroll and no page errors.
- The nav links.
- The walkthrough video: it plays muted, stays paused once paused, and the progress bar seeks.
- The slideshow starts with Collaboration, advances on a timer, and supports manual navigation and direct links.
- The static phone page.
- Reduced motion.

## The film

The film page, `../assets/wisdom-team-final.html`, is the source for the hero. Every frame of it is a pure function of time, `render(t)`.

| What                     | How                                                                              | Output                                              |
| ------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------------- |
| Hero walkthrough         | `npm run film:render`: draws every frame at 1920×1080 and encodes it with ffmpeg | `public/film/wisdom-walkthrough.mp4` and its poster |
| Film source and duration | `npm run film:sync` copies the film's drawing code                               | `lib/film/film.generated.js`                        |

When the film changes, run both commands again. The sync script stops with a message if the film's structure changes in a way it can't follow. `film:render` needs ffmpeg on PATH and takes about 15 minutes.

## Structure

The page is composed on the server. The client components only add behaviour.

```text
app/layout.tsx            fonts (self-hosted), metadata, the page scale --z set before first paint
app/page.tsx              nav, hero, feature slides, setup, FAQ, contact, footer
app/globals.css           shared styles sized with --z (page) and --k (board)
components/
  board.tsx               the hero board: cells, --k, dimming on scroll, click to light a cell
  hero-film.tsx           the MP4 under a plain video bar (play, progress, time, full screen); plays only on screen
  feature-slides.tsx      feature playback, scrolling, controls and deep links
  feature.module.css      layout and typography shared by the slides
  collaboration.tsx       shared history diagram
  team-art.tsx            pixel portraits, agent badges and Wisdom mark shared by the slides
  central-intelligence.tsx     team standards shared across agents
  code-review.tsx         team standards applied to both the session and the diff
  governance.tsx          audit trail for a merged change
  onboarding.tsx          a new teammate finds an earlier decision
  talk.tsx                "Talk to us": the next 12 weeks as a contribution graph; a day opens the booking page on it
  footer.tsx              links, wordmark, social icons
  footer-bot.tsx          the bot's eyes follow the pointer
  copy-button.tsx         a shell command with a copy button
  to-top.tsx              back to top
lib/
  content.tsx             shared links, setup prompt, FAQ and footer links
  board.ts                the seeded board and heat strip
  motion.ts               phone and reduced-motion rules
  film/                   the generated film, its types, the steady cut, the video-time map
scripts/
  sync-film.mjs           film page -> lib/film/film.generated.js
  render-walkthrough.mjs  film page -> public/film/*.mp4 and poster
```

## Behaviour worth knowing

- **Phones (700px and narrower) get a static page.**
  - The board is flat, showing just the word.
  - Nothing animates.
  - The walkthrough shows its poster with native controls.
- **Screens up to 860px wide** show all five features in a vertical list.
- **Reduced motion** keeps the desktop layout, but nothing plays on its own.
- **Big screens:**
  - `--z` grows past 1 from about a 1600×1000 window, by the smaller of width and height, up to 2.
  - The board scales with its own perspective, so the tilt looks the same at every size.
- **Feature slides** advance every five seconds while in view on desktop. Scrolling into the section briefly aligns it below the header. The slide index stays in place as slides change. Select a title, use the previous and next buttons, or pause the timer. Link directly to `#collaboration`, `#central-intelligence`, `#code-review`, `#governance` or `#onboarding`.
- **Fira Code** is self-hosted through `next/font`.
