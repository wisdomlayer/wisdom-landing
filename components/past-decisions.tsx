import { LINKS } from '@/lib/content';
import { Label, Portrait, SessionBubble, ink, mark, wire } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function PastDecisions() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          Code is cheap now. <em>The intent isn’t.</em>
        </h2>
        <p className={feature.detail}>
          An agent can rewrite the code in minutes, but it can’t guess why your team chose this way.
          With Wisdom it can ask, and get the answer from the session where it was decided.
        </p>
        <a href={`${LINKS.docs}/guides/agents-read-sessions/#what-to-ask`}>
          See what to ask your agent <span aria-hidden="true">↗</span>
        </a>
      </div>
      <figure
        className={feature.art}
        aria-label="A developer’s agent asks why the team chose this approach. Wisdom traces it back to the original session, where it was decided months ago."
      >
        <TeamHistory />
      </figure>
    </>
  );
}

// Follow the question backwards along the commit history to the recorded decision.
const lookup = wire([
  [450, 120],
  [450, 176],
  [90, 176],
  [90, 256],
]);

const rows = [
  { name: 'Request', width: 150 },
  { name: 'Decision', width: 176, picked: true },
  { name: 'Tests', width: 96 },
];

function TeamHistory() {
  return (
    <svg className={styles.art} viewBox="0 0 540 384" fill="none" aria-hidden="true">
      <Label x={450} y={18}>
        Today
      </Label>
      <Portrait person={1} x={450} y={76} size={70} withAgent />
      <path
        d="M56 50H360Q366 50 366 56V68L378 76L366 84V96Q366 102 360 102H56Q50 102 50 96V56Q50 50 56 50Z"
        fill={ink.card}
        stroke="#3d3452"
        strokeWidth="1.25"
      />
      <text x="208" y="82" textAnchor="middle" fill="#e2d5f8" fontSize="19">
        Why this approach?
      </text>
      <path d="M450 120V176M90 176V256" stroke={ink.wire} strokeWidth="1.25" />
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
      <Label x={450} y={210} fill="#89c99a">
        head
      </Label>
      <Label x={90} y={150}>
        Months ago
      </Label>
      <SessionBubble x={90} y={222} />
      <Portrait person={0} x={90} y={306} size={70} withAgent />
      <g className={styles.source}>
        <path
          d="M176 246H482Q488 246 488 252V368Q488 374 482 374H176Q170 374 170 368V318L156 306L170 294V252Q170 246 176 246Z"
          fill={ink.card}
          stroke={ink.edge}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d={mark} transform="translate(190 262) scale(0.75)" fill="var(--g4)" />
        <text x="222" y="275" fill={ink.text} fontSize="16" fontWeight="600">
          Original session
        </text>
        <path d="M170 290H488" stroke={ink.edge} strokeWidth="1.25" />
        {rows.map(({ name, width, picked }, i) => (
          <g key={name} transform={`translate(0 ${314 + i * 24})`}>
            {picked && <rect x="178" y="-11" width="302" height="22" rx="4" fill="#1c1829" />}
            <text x="190" y="5" fontSize="13" fill={picked ? '#dac6fa' : ink.label}>
              {name}
            </text>
            <rect
              x="280"
              y="-3"
              width={width}
              height="6"
              rx="1.5"
              fill={picked ? '#b699df' : '#3e4b58'}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
