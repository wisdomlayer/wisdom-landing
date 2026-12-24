'use client';

import type { CSSProperties } from 'react';
import { AGENT_OF, COMMITS, FOLLOWED } from '@/lib/commits';
import { useSteps } from '@/lib/motion';
import { AgentName, Face } from './people';

// newest first, as git log lists them
const LOG = COMMITS.toReversed();

/** The hero: a project's commit log. Opening a commit shows who asked for it, and in what words. */
export function History() {
  const start = LOG.findIndex((c) => c.hash === FOLLOWED);
  const { step, pick, watch } = useSteps(LOG.length, 4200, LOG.length, start);
  return (
    <div className="log" ref={watch} style={{ '--n': LOG.length } as CSSProperties}>
      <p className="bar">
        <span>acme/billing</span>
        <span>Sample project</span>
      </p>
      <ol aria-label="A sample project's commits">
        {LOG.map((c, i) => (
          <li
            key={c.hash}
            data-open={i === step}
            data-after={i > step}
            style={{ '--i': i } as CSSProperties}
            onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}
          >
            <button
              type="button"
              aria-expanded={i === step}
              aria-controls={`commit-${c.hash}`}
              onClick={() => pick(i)}
            >
              <span className="hash">{c.hash}</span>
              <span className="msg">{c.message}</span>
              <span className="when">{c.when}</span>
            </button>
            <div className="said" id={`commit-${c.hash}`}>
              <p className="by">
                <Face who={c.who} />
                <b>{c.who}</b>
                <AgentName agent={AGENT_OF[c.who]} />
              </p>
              <blockquote>{c.said}</blockquote>
              <p className="foot">
                <span>{c.files}</span>
                <span>{c.turns} turns</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
