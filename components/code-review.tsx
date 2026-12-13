import { Portrait, mark } from './team-art';
import feature from './feature.module.css';
import styles from './team-art.module.css';

export function CodeReview() {
  return (
    <>
      <div className={feature.copy}>
        <h2>
          Review against <em>team standards.</em>
        </h2>
        <p className={feature.detail}>
          Check the code and the agent’s actions against your team’s policies and the intent behind
          them.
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
  { line: 18, indent: 0, tokens: [43, 70] },
  { line: 19, indent: 1, tokens: [28, 48, 26] },
  { line: 20, indent: 1, tokens: [80, 40], sign: '-' },
  { line: 20, indent: 1, tokens: [45, 23, 54], sign: '+' },
  { line: 21, indent: 2, tokens: [34, 70], sign: '+' },
  { line: 22, indent: 1, tokens: [59, 30] },
  { line: 23, indent: 0, tokens: [30] },
];

function ReviewTrace() {
  return (
    <svg className={styles.art} viewBox="0 -75 540 395" fill="none" aria-hidden="true">
      <rect
        x="90"
        y="-70"
        width="360"
        height="52"
        rx="12"
        fill="#1c192c"
        stroke="#594772"
        strokeWidth="1.5"
      />
      <path d={mark} transform="translate(119 -53)" fill="var(--g4)" />
      <text x="292" y="-37" textAnchor="middle" fill="#d4b7ff" fontSize="20" fontWeight="500">
        Team intent &amp; policies
      </text>
      <path
        d="M212-18C212 6 110-8 110 19M328-18C328 6 407-8 407 19"
        stroke="#8e74b3"
        strokeWidth="2"
      />
      <g textAnchor="middle" fill="#dfe7ef" fontWeight="500">
        <text x="110" y="44">
          Agent session
        </text>
        <text x="407" y="44">
          Code changes
        </text>
      </g>

      <path d="M33 105V263" stroke="#394656" strokeWidth="2" />
      <Portrait person={0} x={33} y={98} size={44} />
      <text x="72" y="96" fill="#d4dde7">
        Request
      </text>
      <g stroke="#596777" strokeWidth="6" strokeLinecap="square">
        <path d="M75 114h26m11 0h56m11 0h11M75 128h43m11 0h20" />
      </g>
      <rect
        x="4"
        y="140"
        width="212"
        height="83"
        rx="10"
        fill="#201d30"
        stroke="#8a6cbb"
        strokeWidth="1.5"
      />
      <image href="/agents/claude-code.svg" x="15" y="148" width="36" height="36" />
      <text x="72" y="172" fill="#dac6fa">
        Action
      </text>
      <g stroke="#967abd" strokeLinecap="square" strokeWidth="6">
        <path d="M75 190h26m12 0h68M75 205h60m12 0h13" />
      </g>
      <circle cx="33" cy="263" r="7" fill="#123722" stroke="#49be6f" strokeWidth="2" />
      <text x="72" y="269" fill="#d4dde7">
        Test run
      </text>
      <g transform="translate(278 65)">
        <rect width="258" height="244" rx="11" fill="#111920" stroke="#35404b" strokeWidth="1.5" />
        {diff.map(({ line, tokens, indent, sign }, i) => {
          const added = sign === '+';
          const ink = sign ? (added ? '#60cf82' : '#ec8180') : '#5d6a7d';
          return (
            <g key={i} transform={`translate(0 ${26 + i * 30})`}>
              {sign && (
                <rect x="1" y="-15" width="256" height="30" fill={added ? '#103123' : '#351e25'} />
              )}
              <text x="11" y="6" fontSize="16" fill="#8693a3">
                {line}
              </text>
              <text x="44" y="6" fill={ink}>
                {sign}
              </text>
              {tokens.map((w, j) => (
                <rect
                  key={j}
                  x={61 + indent * 14 + tokens.slice(0, j).reduce((n, v) => n + v + 9, 0)}
                  y="-4"
                  width={w}
                  height="8"
                  rx="2"
                  fill={ink}
                  opacity={j === 1 ? 0.55 : 0.95}
                />
              ))}
            </g>
          );
        })}
        <path d="M37 1V243" stroke="#32414a" />
      </g>
      <path d="M216 181H278" stroke="#9e7ace" strokeWidth="2" />
      <path d="M216 181H278" className={styles.travel} pathLength="1" />
      <g fill="#c8a6ff" stroke="#2d223e" strokeWidth="2">
        <circle cx="216" cy="181" r="5" />
        <circle cx="278" cy="181" r="5" />
      </g>
      <g className={styles.reviewer}>
        <path
          d="M447 185l11 32 5-13 14-4Z"
          fill="#c5acf5"
          stroke="#211e2e"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect
          x="361"
          y="224"
          width="161"
          height="41"
          rx="20.5"
          fill="#32274a"
          stroke="#8d72bf"
          strokeWidth="1.5"
        />
        <Portrait person={1} x={380} y={244} size={40} />
        <text x="414" y="250" fill="#e0d0fb">
          Reviewer
        </text>
      </g>
    </svg>
  );
}
