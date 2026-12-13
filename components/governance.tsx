import { Portrait, mark } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function Governance() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          An audit trail <em>for agent work.</em>
        </h2>
        <p className={feature.detail}>
          Trace a merged change back to the agent that made it and the people who reviewed and
          approved it.
        </p>
        <a href="#talk">
          Planned for Enterprise · Talk to us <span aria-hidden="true">↓</span>
        </a>
      </div>
      <figure
        className={feature.art}
        aria-label="An audit report links a merged commit to its agent session, review and approval."
      >
        <AuditHistory />
      </figure>
    </>
  );
}

const branch = 'M49 182C104 182 60 88 134 88H321C393 88 354 182 436 182';
function AuditHistory() {
  return (
    <svg className={styles.art} viewBox="0 0 540 368" fill="none" aria-hidden="true">
      <g textAnchor="middle" fill="#d5dee8">
        <text x="135" y="27">
          Author
        </text>
        <text x="320" y="27">
          Reviewer
        </text>
      </g>
      <path d="M6 182H534" stroke="#36844c" strokeWidth="2.5" />
      <path d={branch} stroke="#896cb5" strokeWidth="2.5" />
      <path d={branch} className={styles.travel} pathLength="1" />
      {[211, 249].map((x) => (
        <circle key={x} cx={x} cy="88" r="6" fill="#191427" stroke="#b996f1" strokeWidth="2" />
      ))}
      <Portrait person={0} x={135} y={88} size={66} withAgent />
      <Portrait person={1} x={320} y={88} size={66} />
      <g transform="translate(346 110)">
        <circle r="17" fill="#153925" stroke="#0d1117" strokeWidth="4" />
        <path d="M-7 0l5 5 10-11" className={styles.approval} stroke="#62de8e" strokeWidth="3.5" />
      </g>
      <text x="12" y="165" fill="#91a6b5">
        main
      </text>
      <text x="436" y="149" textAnchor="middle" fill="#81d99d">
        Merged
      </text>
      {[49, 92, 135, 178, 221, 264, 307, 350, 393, 436, 479, 522].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="182"
          r={x === 436 ? 11 : 5.5}
          stroke={x === 436 ? '#58db79' : '#399a54'}
          strokeWidth="2"
          fill="var(--bg)"
        />
      ))}
      <rect x="432" y="178" width="8" height="8" fill="var(--g4)" />
      <path d="M436 194V206Q436 222 420 222H290Q270 222 270 250" stroke="#44805c" strokeWidth="2" />
      <g className={styles.receipt}>
        <rect
          x="120"
          y="250"
          width="300"
          height="100"
          rx="12"
          fill="#121d22"
          stroke="#395149"
          strokeWidth="1.5"
        />
        <path d={mark} transform="translate(182 270)" fill="var(--g4)" />
        <text x="225" y="285" fill="var(--fg)" fontWeight="500">
          Audit report
        </text>
        <g transform="translate(146 308)">
          <image href="/agents/claude-code.svg" width="24" height="24" />
          <path
            stroke="#657881"
            strokeDasharray="3 4"
            strokeWidth="2"
            d="M29 12H70M106 12H150M186 12H230"
          />
          <Portrait person={0} x={88} y={12} size={26} />
          <Portrait person={1} x={168} y={12} size={26} />
          <circle cx="236" cy="12" r="6" stroke="#49c070" strokeWidth="2" fill="#153221" />
        </g>
      </g>
    </svg>
  );
}
