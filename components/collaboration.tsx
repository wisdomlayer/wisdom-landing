import { developers, ink, mark, SessionBubble, wire } from './team-art';
import Image from 'next/image';
import { LINKS } from '@/lib/content';
import feature from './feature.module.css';
import styles from './collaboration.module.css';

export function Collaboration() {
  return (
    <>
      <div className={feature.copy}>
        <h2 id="collaboration-title">
          Every agent, <em>one shared history.</em>
        </h2>
        <p className={feature.detail}>
          When an agent session closes, the intent behind the code goes with it. Wisdom links each
          session to its commit, so your whole team builds on the same history, whichever agent they
          use.
        </p>
        <a href={`${LINKS.docs}/team/how-sharing-works/`}>
          How team sharing works <span aria-hidden="true">↗</span>
        </a>
      </div>
      <TeamHistory />
    </>
  );
}

const share = wire([
  [90, 0],
  [90, 62],
  [150, 62],
  [150, 98],
]);
const read = wire([
  [390, 98],
  [390, 62],
  [450, 62],
  [450, 0],
]);

function TeamHistory() {
  return (
    <figure
      className={feature.art}
      aria-label="Three developers use different agents. Wisdom links their sessions to the commits they share."
    >
      <div className={styles.people}>
        {developers.map(({ agent, logo, portrait }) => (
          <div key={agent}>
            <svg className={styles.portrait} viewBox="0 0 20 20" aria-hidden="true">
              {portrait}
            </svg>
            <span>
              <Image src={logo} width={32} height={32} alt="" unoptimized />
              {agent}
            </span>
          </div>
        ))}
      </div>
      <svg className={styles.graph} viewBox="0 0 540 232" fill="none" aria-hidden="true">
        <g stroke={ink.wire} strokeWidth="1.25">
          <path d={share} />
          <path d="M270 0V98" />
          <path d={read} />
          <path className={styles.share} pathLength="1" d={share} />
          <path className={styles.read} pathLength="1" d={read} />
          {[90, 270, 450].map((x) => (
            <SessionBubble key={x} x={x} y={21} />
          ))}
        </g>
        <HistoryBase />
      </svg>
      <figcaption className={styles.caption}>Shared commits + sessions</figcaption>
    </figure>
  );
}

function HistoryBase() {
  return (
    <>
      <WisdomBar />
      <g stroke="#369954" strokeWidth="2" fill="var(--bg)" className={styles.commits}>
        <path d="M270 176v40M0 216h540" />
        {[18, 60, 102, 144, 186, 228, 270, 312, 354, 396, 438, 480, 522].map((x) => (
          <circle key={x} cx={x} cy="216" r={x === 270 ? 8 : 5} />
        ))}
        <rect
          className={styles.commit}
          x="267"
          y="213"
          width="6"
          height="6"
          fill="var(--g4)"
          stroke="none"
        />
      </g>
    </>
  );
}

function WisdomBar() {
  return (
    <g transform="translate(0 98)">
      <rect
        x="90"
        width="360"
        height="78"
        rx="6"
        fill={ink.card}
        stroke={ink.edge}
        strokeWidth="1.25"
      />
      {[150, 270, 390].map((x) => (
        <circle key={x} cx={x} cy="0" r="4" fill="#9daaba" stroke="#111a20" strokeWidth="2" />
      ))}
      <path transform="translate(207 29) scale(1.2)" fill="var(--g4)" d={mark} />
      <text x="252" y="47" fontSize="23" fontWeight="600" letterSpacing="-0.6" fill="var(--fg)">
        wisdom
      </text>
    </g>
  );
}
