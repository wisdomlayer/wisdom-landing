import { LINKS } from '@/lib/content';
import { Portrait, SessionBubble, mark } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function Onboarding() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          Understand the <em>code you inherit.</em>
        </h2>
        <p className={feature.detail}>
          New teammates can ask their agent why a change was made and trace the answer to the
          original session.
        </p>
        <a href={`${LINKS.docs}/guides/agents-read-sessions/#what-to-ask`}>
          See what to ask your agent <span aria-hidden="true">↗</span>
        </a>
      </div>
      <figure
        className={feature.art}
        aria-label="A new teammate asks Codex why the team chose an approach. Wisdom traces the change to a teammate’s original Claude Code session."
      >
        <TeamHistory />
      </figure>
    </>
  );
}

// Follow the question backwards along the commit history to the recorded decision.
const lookup = 'M450 120V176H90V253';

function TeamHistory() {
  return (
    <svg className={styles.art} viewBox="0 0 540 366" fill="none" aria-hidden="true">
      <text x="450" y="22" textAnchor="middle" fill="#d6deea">
        New teammate
      </text>
      <Portrait person="newcomer" x={450} y={79} size={76} withAgent />
      <path
        d="M63 45H359Q371 45 371 57V67L386 79L371 91V101Q371 113 359 113H63Q51 113 51 101V57Q51 45 63 45Z"
        fill="#1e1b2e"
        stroke="#8066aa"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <text x="211" y="86" textAnchor="middle" fill="#e2d5f8" fontSize="20">
        Why this approach?
      </text>
      <path d="M450 120V176M90 176V253" stroke="#617081" strokeWidth="2" />
      <g className={styles.history}>
        <path d="M0 176H540" stroke="#369954" strokeWidth="2" />
        <path d={lookup} pathLength="1" className={`${styles.travel} ${styles.lookup}`} />
        {Array.from({ length: 10 }, (_, i) => {
          const x = 45 * (i + 1);
          const selected = x === 90;
          return (
            <circle
              key={x}
              cx={x}
              cy="176"
              r={selected || x === 450 ? 10 : 5}
              fill="var(--bg)"
              stroke={selected ? '#c8a6ff' : '#369954'}
              strokeWidth="2"
            />
          );
        })}
      </g>
      <rect x="446" y="172" width="8" height="8" fill="var(--g4)" />
      <rect x="86" y="172" width="8" height="8" fill="#c8a6ff" />
      <text x="450" y="211" textAnchor="middle" fill="#89c99a">
        HEAD
      </text>
      <SessionBubble x={90} y={218} />
      <Portrait person={0} x={90} y={294} size={76} withAgent />
      <g className={styles.source}>
        <path
          d="M181 238H477Q489 238 489 250V338Q489 350 477 350H181Q169 350 169 338V306L154 294L169 282V250Q169 238 181 238Z"
          fill="#111a20"
          stroke="#40505e"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d={mark} transform="translate(192 258)" fill="var(--g4)" />
        <text x="235" y="273" fill="#dce6ef" fontWeight="500">
          Original session
        </text>
        <g strokeWidth="6" strokeLinecap="round">
          <path d="M196 297h47m14 0h87m14 0h96M196 331h64m14 0h43" stroke="#465462" />
          <path d="M196 314h95m14 0h67m14 0h31" stroke="#b699df" />
        </g>
      </g>
    </svg>
  );
}
