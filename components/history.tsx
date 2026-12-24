'use client';

import { AGENT_OF, COMMITS, OPENS_ON } from '@/lib/commits';
import { GITHUB_ICON } from '@/lib/content';
import { useSteps } from '@/lib/motion';
import { AgentName, Face, MARK } from './people';

// newest first, as GitHub lists them
const LOG = COMMITS.toReversed();
const START = LOG.findIndex((c) => c.hash === OPENS_ON);

/** The hero: a commit list as GitHub shows it, joined to the session behind the chosen commit, in Wisdom. */
export function History() {
  const { step, pick, watch } = useSteps(LOG.length, 4200, LOG.length, START);
  return (
    <figure
      className="history"
      ref={watch}
      aria-label="Commits on GitHub, and beside them the agent session behind the chosen commit, in Wisdom"
    >
      <div className="gh">
        <p className="bar">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={GITHUB_ICON} />
            </svg>
            acme / billing / <b>Commits</b>
          </span>
          <span>What changed</span>
        </p>
        <ol>
          {LOG.map((c, i) => (
            <li key={c.hash} data-open={i === step}>
              <button
                type="button"
                aria-pressed={i === step}
                onClick={() => pick(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}
              >
                <b>
                  {c.message} <i>(#{c.pr})</i>
                </b>
                <span>
                  <Face who={c.who} />
                  {c.who} committed {c.when}
                </span>
                <code>{c.hash}</code>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="behind">
        <p className="bar">
          <span>
            <svg viewBox="0 0 29 17" aria-hidden="true">
              <path d={MARK} />
            </svg>
            <b>Wisdom</b>
          </span>
          <span>Why it changed</span>
        </p>
        <div className="swap">
          {LOG.map((c, i) => (
            <div key={c.hash} aria-hidden={i !== step}>
              <p className="by">
                <Face who={c.who} />
                <b>{c.who}</b>
                <AgentName agent={AGENT_OF[c.who]} />
              </p>
              <blockquote>{c.said}</blockquote>
              <ul>
                <li>Edited {c.file}</li>
                <li>Committed {c.hash}</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
