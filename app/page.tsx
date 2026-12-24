import { Answers } from '@/components/answers';
import { Faq } from '@/components/faq';
import { Footer } from '@/components/footer';
import { HeroFilm } from '@/components/hero-film';
import { History } from '@/components/history';
import { Network } from '@/components/network';
import { AGENTS, MARK } from '@/components/people';
import { Policy } from '@/components/policy';
import { Sessions } from '@/components/sessions';
import { SetupPrompt } from '@/components/setup-prompt';
import { Talk } from '@/components/talk';
import { Why } from '@/components/why';
import { LINKS, SETUP_PROMPT } from '@/lib/content';

const blank = { target: '_blank', rel: 'noopener noreferrer' };

const PROMISES = [
  [
    'One history for every agent.',
    'Claude Code, Codex and Pi sessions, side by side with their commits.',
  ],
  ['On your own server.', 'Your company runs Wisdom Enterprise itself. Nothing is sent to us.'],
  [
    'Open source underneath.',
    'The part that records on each laptop is Apache 2.0. Read every line of it.',
  ],
];

/** One decision, in the order it happens. Each step is a section below. */
const STEPS = [
  {
    id: 'collaboration',
    name: 'Collaboration',
    when: "The day it's written",
    what: "Karan's session is kept with the commit it made.",
  },
  {
    id: 'code-review',
    name: 'Review',
    when: 'Before it merges',
    what: 'The reviewer reads why, right next to the diff.',
  },
  {
    id: 'past-decisions',
    name: 'Past decisions',
    when: '10 months later',
    what: 'Mina asks for the lock again. The agent finds the reason first.',
  },
  {
    id: 'governance',
    name: 'Governance',
    when: 'From then on',
    what: 'The decision becomes a policy every agent follows. Planned.',
  },
];

/** The top line of a step's section. It stays under the menu until the next step takes its place. */
function Step({ n }: { n: number }) {
  const { name, when, what } = STEPS[n - 1];
  return (
    <p className="step">
      <b>
        <i>{n}</i> {name}
      </b>
      <span>
        {when}. {what}
      </span>
    </p>
  );
}

const FACTS = [
  ['Machine', 'One Linux machine with Docker, in your cloud or in your office.'],
  ['Network', "It can be reachable only from inside, with your company's own certificate."],
  [
    'Sign-in',
    'Your team signs in with GitHub, and sees only the repositories they can read there.',
  ],
  ['Secrets', 'Possible secrets are redacted by default, before a session leaves a laptop.'],
  ['Audit log', 'What was done on the server is added to a log, and never edited.'],
  ['Backups', 'Made every day your team works, on a disk you choose, and kept for 14 days.'],
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="logo" href="#top">
            <svg viewBox="0 0 29 17" aria-hidden="true">
              <path d={MARK} />
            </svg>
            wisdom
          </a>
          <nav aria-label="Main">
            <a className="wide" href="#features">
              Product
            </a>
            <a className="wide" href="#security">
              Security
            </a>
            <a href={LINKS.docs} {...blank}>
              Docs
            </a>
            <a className="wide" href={LINKS.github} {...blank}>
              GitHub
            </a>
            <a className="btn" href="#talk">
              Book a demo
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="intro">
              <h1>Nobody knows why the code is like this.</h1>
              <p className="lede">
                An agent writes it, the session closes, and the intent is gone. Wisdom keeps every
                session with the commit it made, so your team and your agents can look it up.
              </p>
              <div className="cta">
                <a className="btn" href="#talk">
                  Book a demo
                </a>
                <a className="btn quiet" href="#start">
                  Get started
                </a>
              </div>
              <ul className="works" aria-label="Works with">
                {Object.entries(AGENTS).map(([name, logo]) => (
                  <li key={name}>
                    <img src={logo} alt="" width={20} height={20} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
            <History />
          </div>
        </section>

        <section aria-label="In short">
          <ul className="wrap cells promises">
            {PROMISES.map(([name, promise]) => (
              <li key={name}>
                <b>{name}</b> {promise}
              </li>
            ))}
          </ul>
        </section>

        <section className="filmed" id="film" aria-label="The film">
          <div className="wrap">
            <HeroFilm />
          </div>
        </section>

        <div id="features">
          <section>
            <div className="wrap">
              <div className="head">
                <h2>Follow one decision.</h2>
                <p>
                  Karan asked an agent to email customers about overdue invoices, and to lock their
                  accounts after 14 days. Then Karan took the lock out, because Northwind, their
                  biggest customer, always pays late. The emails shipped. The reason is nowhere in
                  the code.
                </p>
              </div>
              <ol className="map">
                {STEPS.map(({ id, name, when, what }, i) => (
                  <li key={id}>
                    <a href={`#${id}`}>
                      <small>{when}</small>
                      <b>
                        <i>{i + 1}</i> {name}
                      </b>
                      <span>{what}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="collaboration">
            <div className="wrap">
              <Step n={1} />
              <div className="head">
                <h2>Every agent, one shared history.</h2>
                <div>
                  <p>
                    When an agent session closes, the intent behind the code goes with it. Wisdom
                    links each session to its commit, so your whole team builds on the same history,
                    whichever agent they use.
                  </p>
                  <a className="more" href={`${LINKS.docs}/team/how-sharing-works/`} {...blank}>
                    How team sharing works
                  </a>
                </div>
              </div>
              <Sessions />
            </div>
          </section>

          <section id="code-review">
            <div className="wrap">
              <Step n={2} />
              <div className="head">
                <h2>Review the why before it merges.</h2>
                <div>
                  <p>
                    Right now you ask an agent to reverse-engineer what a diff does and why. With
                    Wisdom Enterprise, you open the session that wrote the code, right next to the
                    diff.
                  </p>
                  <a className="more" href="#talk">
                    See it on your own code
                  </a>
                </div>
              </div>
              <Why />
            </div>
          </section>

          <section id="past-decisions">
            <div className="wrap">
              <Step n={3} />
              <div className="head">
                <h2>Code is cheap now. The intent isn&apos;t.</h2>
                <div>
                  <p>
                    An agent can rewrite the code in minutes, but it can&apos;t guess why your team
                    chose this way. With Wisdom it can ask, and get the answer from the session
                    where it was decided.
                  </p>
                  <a
                    className="more"
                    href={`${LINKS.docs}/guides/agents-read-sessions/#what-to-ask`}
                    {...blank}
                  >
                    See what to ask your agent
                  </a>
                </div>
              </div>
              <Answers />
            </div>
          </section>

          <section id="governance">
            <div className="wrap">
              <Step n={4} />
              <div className="head">
                <h2>Stop explaining it to every agent.</h2>
                <div>
                  <p>
                    Your team already decided how things are done. Wisdom will turn those decisions
                    into policies and skills your agents follow, and update them when you change
                    your mind.
                  </p>
                  <a className="more" href="#talk">
                    Planned for Enterprise. Talk to us
                  </a>
                </div>
              </div>
              <Policy />
            </div>
          </section>
        </div>

        <section id="security">
          <div className="wrap">
            <div className="head">
              <h2>It runs on your own server.</h2>
              <p>
                Recorded sessions contain your code, so they stay with you. Your company runs Wisdom
                Enterprise itself, and nothing is sent to us.
              </p>
            </div>
            <Network />
            <dl className="cells facts">
              {FACTS.map(([name, fact]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{fact}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="start">
          <div className="wrap start">
            <h2>Start setting up with your favourite coding agent.</h2>
            <div>
              <SetupPrompt text={SETUP_PROMPT} />
              <p>
                Paste it into Claude Code, Codex or Pi. Want to set it up yourself?{' '}
                <a href={`${LINKS.docs}/getting-started/quick-start/`} {...blank}>
                  Read the docs
                </a>
              </p>
            </div>
          </div>
        </section>

        <Faq />
        <Talk />
      </main>
      <Footer />
    </>
  );
}
