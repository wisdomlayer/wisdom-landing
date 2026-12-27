import { Answers } from '@/components/answers';
import { Faq } from '@/components/faq';
import { Footer } from '@/components/footer';
import { HeroFilm } from '@/components/hero-film';
import { Governance } from '@/components/governance';
import { History } from '@/components/history';
import { Network } from '@/components/network';
import { AgentName, AGENTS, MARK } from '@/components/people';
import { Sessions } from '@/components/sessions';
import { SetupPrompt } from '@/components/setup-prompt';
import { Talk } from '@/components/talk';
import { Why } from '@/components/why';
import type { Agent } from '@/lib/commits';
import { LINKS, SETUP_PROMPT } from '@/lib/content';

const blank = { target: '_blank', rel: 'noopener noreferrer' };

/** One decision, in the order it happens. Each step is a section below. */
const STEPS = [
  { id: 'collaboration', name: 'Collaboration', when: "The day it's written" },
  { id: 'code-review', name: 'Review', when: 'Before it merges' },
  { id: 'past-decisions', name: 'Past decisions', when: '10 months later' },
  { id: 'governance', name: 'Governance', when: 'From then on' },
];

/** The top line of a step's section. It stays under the menu until the next step takes its place. */
function Step({ n }: { n: number }) {
  const { name, when } = STEPS[n - 1];
  return (
    <p className="step">
      <b>
        <i>{n}</i> {name}
      </b>
      <span>{when}</span>
    </p>
  );
}

const FACTS = [
  ['Machine', 'One Linux machine with Docker.'],
  ['Network', 'Can stay inside your network.'],
  ['Sign-in', 'GitHub, with the access people already have.'],
  ['Secrets', 'Possible secrets are redacted by default.'],
  ['Audit log', 'Only added to, never edited.'],
  ['Backups', 'Every day your team works, kept for 14 days.'],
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
            <div className="head">
              <h1>Keep the intent behind your code.</h1>
              <div>
                <p>
                  We build the infrastructure that stores the why behind your code and makes it
                  accessible to your teams and agents.
                </p>
                <div className="cta">
                  <a className="btn" href="#talk">
                    Book a demo
                  </a>
                  <a className="btn quiet" href="#start">
                    Get started
                  </a>
                </div>
              </div>
            </div>
            <History />
          </div>
        </section>

        <section aria-label="In short">
          <ul className="wrap cells promises">
            <li aria-label="Works with Claude Code, Codex and Pi">
              {(Object.keys(AGENTS) as Agent[]).map((agent) => (
                <AgentName key={agent} agent={agent} />
              ))}
            </li>
            <li>Runs on your own server</li>
            <li>All of it is open source</li>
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
                  Karan told an agent to lock customers who pay late, then took the lock out. Their
                  biggest customer always pays late.
                </p>
              </div>
              <ol className="map">
                {STEPS.map(({ id, name, when }, i) => (
                  <li key={id}>
                    <a href={`#${id}`}>
                      <small>{when}</small>
                      <b>
                        <i>{i + 1}</i> {name}
                      </b>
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
                    Wisdom links each session to the commit it made, whichever agent your team uses.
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
                    With Wisdom Server, the session that wrote the code opens right next to the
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
                  <p>An agent can look up why your team chose this way, before changing it.</p>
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
                <h2>
                  One playbook,
                  <br />
                  made from your sessions.
                </h2>
                <div>
                  <p>
                    Your sessions already hold how your team works: what to do, what to avoid, and
                    why. Wisdom writes it down once, for every agent.
                  </p>
                  <a className="more" href="#talk">
                    See it with your team
                  </a>
                </div>
              </div>
              <Governance />
            </div>
          </section>
        </div>

        <section id="security">
          <div className="wrap">
            <div className="head">
              <h2>It runs on your own server.</h2>
              <div>
                <p>
                  Wisdom Server is free and open source. Your company runs it itself, and nothing is
                  sent to us.
                </p>
                <a className="more" href={`${LINKS.docs}/server/set-up-the-server/`} {...blank}>
                  Set up the server
                </a>
              </div>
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
            <h2>Your agent can set it up.</h2>
            <div>
              <SetupPrompt text={SETUP_PROMPT} />
              <p>
                Paste it into Claude Code, Codex or Pi. Or{' '}
                <a href={`${LINKS.docs}/getting-started/quick-start/`} {...blank}>
                  read the docs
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
