import { AGENT_OF, COMMITS, FOLLOWED } from '@/lib/commits';
import { AgentName, Face } from './people';

const at = COMMITS.findIndex((c) => c.hash === FOLLOWED);

/** The followed commit and its neighbours: three people's sessions, each joined to its commit on one line, the way the Enterprise dashboard draws it. */
export function Sessions() {
  return (
    <figure
      className="sessions"
      aria-label="Arjun works with Pi, Karan with Claude Code and Priya with Codex. Each session is joined to the commit it made, on one shared line."
    >
      <ol>
        {COMMITS.slice(at - 1, at + 2).map(({ hash, who, said, turns, message, when }) => (
          <li key={hash} data-followed={hash === FOLLOWED}>
            <div className="panel">
              <p className="bar">
                <span className="by">
                  <Face who={who} />
                  <b>{who}</b>
                </span>
                <AgentName agent={AGENT_OF[who]} />
              </p>
              <blockquote>{said}</blockquote>
              <p className="foot">
                <span>Session</span>
                <span>{turns} turns</span>
              </p>
            </div>
            <i className="drop" aria-hidden="true" />
            <div className="node">
              <code>{hash}</code>
              <span>{message}</span>
              <small>{when}</small>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
