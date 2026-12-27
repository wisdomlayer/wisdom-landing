import { AGENT_OF, type Who } from '@/lib/commits';
import { GITHUB_ICON } from '@/lib/content';
import { AgentName, Face, MARK } from './people';

/** The customer's network as a box. The server inside reads from GitHub; we are outside, and joined to nothing. */
export function Network() {
  return (
    <figure
      className="network"
      aria-label="Your team's laptops, the Wisdom server and its backups are inside your network. The server is joined to GitHub outside it. We are outside too, and nothing is sent to us."
    >
      <div className="edge">Your network</div>
      <div className="panel laptops">
        <p className="bar">Your team&apos;s laptops</p>
        <ul>
          {(Object.keys(AGENT_OF) as Who[]).map((who) => (
            <li key={who} className="by">
              <Face who={who} />
              <b>{who}</b>
              <AgentName agent={AGENT_OF[who]} />
            </li>
          ))}
        </ul>
      </div>
      <i className="to-server" aria-hidden="true" />
      <div className="box server">
        <svg viewBox="0 0 29 17" aria-hidden="true">
          <path d={MARK} />
        </svg>
        <b>wisdom.acme.com</b>
        <small>Your Linux machine</small>
      </div>
      <i className="to-backups" aria-hidden="true" />
      <div className="box backups">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5h16v5H4zM4 14h16v5H4zM7 7.5h2M7 16.5h2" />
        </svg>
        <b>Backups</b>
        <small>A disk you choose</small>
      </div>
      <i className="to-github" aria-hidden="true" />
      <div className="box github">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={GITHUB_ICON} />
        </svg>
        <b>GitHub</b>
        <small>Sign-in, and read-only access</small>
      </div>
      <div className="box us">
        <b>Us</b>
        <small>Nothing is sent here</small>
      </div>
    </figure>
  );
}
