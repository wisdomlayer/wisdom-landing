import { Portrait, SessionBubble, mark } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function CentralIntelligence() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          Keep code consistent <em>across agents.</em>
        </h2>
        <p className={feature.detail}>
          Wisdom learns from the sessions behind your commits and turns recurring decisions into
          policies every agent can follow.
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

function PolicyFlow() {
  return (
    <svg
      className={styles.art}
      viewBox="0 0 540 380"
      fill="none"
      textAnchor="middle"
      aria-hidden="true"
    >
      <text x="270" y="22" fill="#d5dee8">
        Sessions linked to code
      </text>
      <path d="M15 84H525" stroke="#358750" strokeWidth="2" />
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
      {[90, 270, 450].map((x, i) => {
        const port = 210 + i * 60;
        const path = `M${x} 84 C${x} 121 ${port} 103 ${port} 144`;
        return (
          <g key={x}>
            <path d={`M${x} 50V84`} stroke="#9076b4" strokeWidth="2" />
            <SessionBubble x={x} y={48} />
            <path d={path} stroke="#416951" strokeWidth="2" />
            <path d={path} pathLength="1" className={`${styles.travel} ${styles.collect}`} />
            <circle cx={x} cy="84" r="9" stroke="#36aa59" strokeWidth="2" fill="var(--bg)" />
            <rect x={x - 3} y="81" width="6" height="6" fill="var(--g4)" />
          </g>
        );
      })}
      <g>
        <rect
          x="30"
          y="144"
          width="480"
          height="106"
          rx="13"
          fill="#111a20"
          stroke="#32424a"
          strokeWidth="1.5"
        />
        <path d={mark} transform="translate(116 161) scale(1.2)" fill="var(--g4)" />
        <text x="292" y="178" fontSize="22" fontWeight="600" fill="var(--fg)">
          Central intelligence
        </text>
        <path d="M31 196H509V237Q509 249 497 249H43Q31 249 31 237Z" fill="#1c192c" />
        <path d="M30 196H510" stroke="#44385a" strokeWidth="1.5" />
        <g className={styles.policy} fill="#d4b7ff">
          <text x="100" y="229">
            Intent
          </text>
          <text x="264" y="229">
            Preferences
          </text>
          <text x="435" y="229">
            Policies
          </text>
          <path d="M169 210V236M360 210V236" stroke="#594772" strokeWidth="1.5" />
        </g>
      </g>
      {([0, 1, 2] as const).map((person) => {
        const x = 90 + person * 180;
        const path = `M270 251 C270 280 ${x} 260 ${x} 302`;
        return (
          <g key={person}>
            <path d={path} stroke="#66567f" strokeWidth="2" />
            <path d={path} className={`${styles.travel} ${styles.distribute}`} pathLength="1" />
            <Portrait person={person} x={x} y={334} size={60} withAgent />
          </g>
        );
      })}
    </svg>
  );
}
