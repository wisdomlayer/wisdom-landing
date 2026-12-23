import { Label, Portrait, ink, mark, wire } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function CodeReview() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          Review the work, <em>not just the diff.</em>
        </h2>
        <p className={feature.detail}>
          Each change is checked together with the session that produced it, against your team’s
          policies and the intent behind them.
        </p>
        <a href="#talk">
          Planned for Enterprise · Talk to us <span aria-hidden="true">↓</span>
        </a>
      </div>
      <figure
        className={feature.art}
        aria-label="A reviewer checks both the agent session and the code changes against the team’s intent and policies."
      >
        <ReviewTrace />
      </figure>
    </>
  );
}

const diff = [
  { line: 19, indent: 1, tokens: [26, 44, 22] },
  { line: 20, indent: 1, tokens: [70, 36], sign: '-' },
  { line: 20, indent: 1, tokens: [40, 22, 48], sign: '+' },
  { line: 21, indent: 2, tokens: [30, 62], sign: '+' },
  { line: 22, indent: 1, tokens: [52, 28] },
];

const toSession = wire([
  [270, 50],
  [270, 72],
  [128, 72],
  [128, 96],
]);
const toCode = wire([
  [270, 50],
  [270, 72],
  [412, 72],
  [412, 96],
]);
const fromSession = wire([
  [128, 290],
  [128, 314],
  [270, 314],
  [270, 334],
]);
const fromCode = wire([
  [412, 290],
  [412, 314],
  [270, 314],
  [270, 334],
]);

function Card({ x, title }: { x: number; title: string }) {
  return (
    <>
      <rect
        x={x}
        y="96"
        width="248"
        height="194"
        rx="6"
        fill={ink.card}
        stroke={ink.edge}
        strokeWidth="1.25"
      />
      <Label x={x + 18} y={122} anchor="start">
        {title}
      </Label>
      <path d={`M${x} 136H${x + 248}`} stroke={ink.edge} strokeWidth="1.25" />
    </>
  );
}

function Check({ x, label }: { x: number; label: string }) {
  return (
    <g transform={`translate(${x} 359)`}>
      <circle r="9" fill="#153925" />
      <path d="M-4 0l3 3 5-6" stroke="#62de8e" strokeWidth="2" />
      <text x="16" y="5" textAnchor="start" fontSize="15" fill={ink.text}>
        {label}
      </text>
    </g>
  );
}

function ReviewTrace() {
  return (
    <svg className={styles.art} viewBox="0 0 540 388" fill="none" aria-hidden="true">
      <rect
        x="105"
        y="2"
        width="330"
        height="48"
        rx="6"
        fill={ink.card}
        stroke="#3d3452"
        strokeWidth="1.25"
      />
      <path d={mark} transform="translate(128 19) scale(0.75)" fill="var(--g4)" />
      <text x="162" y="33" fill="#d4b7ff" fontSize="18" fontWeight="500">
        Team intent &amp; policies
      </text>
      <g stroke={ink.wire} strokeWidth="1.25">
        <path d={toSession} />
        <path d={toCode} />
        <path d={fromSession} />
        <path d={fromCode} />
      </g>
      <path d={toSession} pathLength="1" className={styles.travel} />
      <path d={toCode} pathLength="1" className={styles.travel} />

      <Card x={4} title="Agent session" />
      <g fontSize="16" fill={ink.text}>
        <Portrait person={0} x={32} y={166} size={26} />
        <text x="56" y="171">
          Request
        </text>
        <rect x="14" y="192" width="228" height="44" rx="4" fill="#171421" stroke="#352d48" />
        <image href="/agents/claude-code.svg" x="20" y="202" width="24" height="24" />
        <text x="56" y="219" fill="#dac6fa">
          Actions
        </text>
        <circle cx="32" cy="264" r="6" fill="#123722" stroke="#49be6f" strokeWidth="2" />
        <text x="56" y="269">
          Test run
        </text>
      </g>
      <text x="232" y="269" fontSize="13" fill={ink.label} textAnchor="end">
        passed
      </text>

      <Card x={288} title="Code changes" />
      <path d="M326 137V289" stroke={ink.edge} />
      {diff.map(({ line, tokens, indent, sign }, i) => {
        const added = sign === '+';
        const tone = sign ? (added ? '#60cf82' : '#ec8180') : '#5d6a7d';
        return (
          <g key={i} transform={`translate(288 ${158 + i * 28})`}>
            {sign && (
              <rect x="1" y="-14" width="246" height="28" fill={added ? '#0f2a1d' : '#2c1a20'} />
            )}
            <text x="19" y="5" fontSize="13" textAnchor="middle" fill="#6f7d8c">
              {line}
            </text>
            <text x="46" y="5" fontSize="14" fill={tone}>
              {sign}
            </text>
            {tokens.map((w, j) => (
              <rect
                key={j}
                x={60 + indent * 14 + tokens.slice(0, j).reduce((n, v) => n + v + 8, 0)}
                y="-3"
                width={w}
                height="6"
                rx="1.5"
                fill={tone}
                opacity={j === 1 ? 0.55 : 0.9}
              />
            ))}
          </g>
        );
      })}

      <path d="M242 214H289" stroke="#9e7ace" strokeWidth="2" />
      <path d="M242 214H289" className={styles.travel} pathLength="1" />
      <g fill="#c8a6ff" stroke="#2d223e" strokeWidth="2">
        <circle cx="242" cy="214" r="4.5" />
        <circle cx="289" cy="214" r="4.5" />
      </g>
      <g className={styles.reviewer}>
        <path
          d="M468 222l10 29 5-12 13-4Z"
          fill="#c5acf5"
          stroke="#211e2e"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect
          x="384"
          y="252"
          width="144"
          height="34"
          rx="4"
          fill="#1a1626"
          stroke="#4a3e63"
          strokeWidth="1.25"
        />
        <Portrait person={1} x={402} y={269} size={28} />
        <text x="424" y="274" fontSize="15" fill="#e0d0fb">
          Reviewer
        </text>
      </g>

      <g className={styles.source}>
        <rect
          x="90"
          y="334"
          width="360"
          height="50"
          rx="6"
          fill={ink.card}
          stroke={ink.edge}
          strokeWidth="1.25"
        />
        <Label x={112} y={364} anchor="start">
          Policy check
        </Label>
        <path d="M244 346V372" stroke={ink.edge} strokeWidth="1.25" />
        <Check x={270} label="Session" />
        <Check x={380} label="Code" />
      </g>
    </svg>
  );
}
