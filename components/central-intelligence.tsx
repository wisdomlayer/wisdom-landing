import { Label, Portrait, SessionBubble, ink, mark, wire } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function CentralIntelligence() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          Decide once. <em>Every agent follows.</em>
        </h2>
        <p className={feature.detail}>
          Wisdom learns your team’s decisions from the sessions behind your commits, and gives them
          to every agent before it starts.
        </p>
        <a href="#talk">
          Planned for Enterprise · Talk to us <span aria-hidden="true">↓</span>
        </a>
      </div>
      <figure
        className={feature.art}
        aria-label="Wisdom uses sessions linked to code changes to understand intent, identify team preferences and create policies for Claude Code, Codex and Pi."
      >
        <PolicyFlow />
      </figure>
    </>
  );
}

const sources = [90, 270, 450];
const derived = ['Intent', 'Preferences', 'Policies'];

function PolicyFlow() {
  return (
    <svg
      className={styles.art}
      viewBox="0 0 540 388"
      fill="none"
      textAnchor="middle"
      aria-hidden="true"
    >
      <Label x={270} y={16}>
        Sessions linked to code
      </Label>
      <g className={styles.history}>
        <path d="M0 84H540" stroke="#358750" strokeWidth="2" />
        {Array.from({ length: 11 }, (_, i) => (
          <circle
            key={i}
            cx={45 + i * 45}
            cy="84"
            r="5"
            stroke="#369954"
            strokeWidth="2"
            fill="var(--bg)"
          />
        ))}
      </g>
      {sources.map((x, i) => {
        const path = wire([
          [x, 93],
          [x, 120],
          [210 + i * 60, 120],
          [210 + i * 60, 150],
        ]);
        return (
          <g key={x}>
            <path d={`M${x} 52V84`} stroke="#7d68a0" strokeWidth="1.25" />
            <SessionBubble x={x} y={46} />
            <path d={path} stroke={ink.wire} strokeWidth="1.25" />
            <path d={path} pathLength="1" className={`${styles.travel} ${styles.collect}`} />
            <circle cx={x} cy="84" r="9" stroke="#36aa59" strokeWidth="2" fill="var(--bg)" />
            <rect x={x - 3} y="81" width="6" height="6" fill="var(--g4)" />
          </g>
        );
      })}

      <rect
        x="30"
        y="150"
        width="480"
        height="108"
        rx="6"
        fill={ink.card}
        stroke={ink.edge}
        strokeWidth="1.25"
      />
      {[210, 270, 330].map((x) => (
        <circle key={x} cx={x} cy="150" r="3.5" fill="#9daaba" stroke={ink.card} strokeWidth="2" />
      ))}
      <path d={mark} transform="translate(52 170) scale(0.9)" fill="var(--g4)" />
      <text x="90" y="183" textAnchor="start" fontSize="19" fontWeight="600" fill="var(--fg)">
        Central intelligence
      </text>
      <Label x={490} y={182} anchor="end">
        wisdom
      </Label>
      <path d="M31 202H509V252Q509 257 504 257H36Q31 257 31 252Z" fill="#15131f" />
      <path d="M30 202H510M190 214V246M350 214V246" stroke="#3a3150" strokeWidth="1.25" />
      <g className={styles.policy} fill="#d4b7ff" fontSize="17">
        {derived.map((name, i) => (
          <text key={name} x={110 + i * 160} y="236">
            {name}
          </text>
        ))}
      </g>

      {([0, 1, 2] as const).map((person) => {
        const x = sources[person];
        const path = wire([
          [270, 258],
          [270, 282],
          [x, 282],
          [x, 306],
        ]);
        return (
          <g key={person}>
            <path d={path} stroke={ink.wire} strokeWidth="1.25" />
            <path d={path} className={`${styles.travel} ${styles.distribute}`} pathLength="1" />
            <Portrait person={person} x={x} y={340} size={56} withAgent />
          </g>
        );
      })}
    </svg>
  );
}
