import type { ReactNode } from 'react';
import { Label, Portrait, ink, mark, wire } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function Governance() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          Agents write the code. <em>Your team answers for it.</em>
        </h2>
        <p className={feature.detail}>
          Every merged change keeps an audit trail: the agent that wrote it, the person who asked
          for it and the reviewer who approved it.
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

const branch = wire([
  [92, 160],
  [92, 76],
  [436, 76],
  [436, 160],
]);
const commits = [49, 92, 135, 178, 221, 264, 307, 350, 393, 436, 479, 522];

function Row({
  y,
  icon,
  name,
  value,
}: {
  y: number;
  icon: ReactNode;
  name: string;
  value: ReactNode;
}) {
  return (
    <g transform={`translate(0 ${y})`} fontSize="15">
      {icon}
      <text x="148" y="5" fill={ink.label}>
        {name}
      </text>
      <text x="426" y="5" textAnchor="end" fill={ink.text}>
        {value}
      </text>
    </g>
  );
}

function AuditHistory() {
  return (
    <svg className={styles.art} viewBox="0 0 540 392" fill="none" aria-hidden="true">
      <g textAnchor="middle">
        <Label x={200} y={20}>
          Author
        </Label>
        <Label x={340} y={20}>
          Reviewer
        </Label>
      </g>
      <g className={styles.history}>
        <path d="M0 160H540" stroke="#36844c" strokeWidth="2" />
        {commits.map((x) => (
          <circle key={x} cx={x} cy="160" r="5" stroke="#399a54" strokeWidth="2" fill="var(--bg)" />
        ))}
      </g>
      <path d={branch} stroke="#7d68a0" strokeWidth="2" />
      <path d={branch} className={styles.travel} pathLength="1" />
      <circle cx="270" cy="76" r="5" fill="#191427" stroke="#b996f1" strokeWidth="2" />
      <Portrait person={0} x={200} y={76} size={56} withAgent />
      <Portrait person={1} x={340} y={76} size={56} />
      <g transform="translate(362 96)">
        <circle r="14" fill="#153925" stroke="var(--bg)" strokeWidth="3" />
        <path d="M-6 0l4 4 8-9" className={styles.approval} stroke="#62de8e" strokeWidth="3" />
      </g>
      <Label x={12} y={148} anchor="start">
        main
      </Label>
      <circle cx="436" cy="160" r="10" stroke="#58db79" strokeWidth="2" fill="var(--bg)" />
      <rect x="432" y="156" width="8" height="8" fill="var(--g4)" />
      <Label x={452} y={188} anchor="start" fill="#81d99d">
        merged
      </Label>
      <path d="M436 170V224" stroke="#44805c" strokeWidth="1.25" />

      <g className={styles.receipt}>
        <rect
          x="96"
          y="224"
          width="348"
          height="164"
          rx="6"
          fill={ink.card}
          stroke={ink.edge}
          strokeWidth="1.25"
        />
        <path d={mark} transform="translate(116 241) scale(0.75)" fill="var(--g4)" />
        <text x="148" y="254" fontSize="16" fontWeight="600" fill="var(--fg)">
          Audit report
        </text>
        <Label x={426} y={253} anchor="end">
          merge commit
        </Label>
        <path d="M96 270H444" stroke={ink.edge} strokeWidth="1.25" />
        <Row
          y={296}
          icon={<image href="/agents/claude-code.svg" x="114" y="-11" width="22" height="22" />}
          name="Agent"
          value="Claude Code session"
        />
        <Row
          y={326}
          icon={<Portrait person={1} x={125} y={0} size={20} />}
          name="Review"
          value="approved"
        />
        <Row
          y={356}
          icon={<circle cx="125" r="6" fill="#123722" stroke="#49be6f" strokeWidth="2" />}
          name="Tests"
          value="passed"
        />
      </g>
    </svg>
  );
}
