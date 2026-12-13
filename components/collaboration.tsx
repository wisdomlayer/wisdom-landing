import { developers, mark, SessionBubble } from './team-art';
import Image from 'next/image';
import { LINKS } from '@/lib/content';
import feature from './feature.module.css';
import styles from './collaboration.module.css';

export function Collaboration() {
  return (
    <>
      <div className={feature.copy}>
        <h2 id="collaboration-title">
          Your team’s <em>shared intelligence.</em>
        </h2>
        <p className={feature.detail}>
          Wisdom keeps your team’s agent sessions in one place, linked to the code they shaped.
        </p>
        <a href={`${LINKS.docs}/team/how-sharing-works/`}>
          How team sharing works <span aria-hidden="true">↗</span>
        </a>
      </div>
      <TeamHistory />
    </>
  );
}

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
        <g stroke="#617081" strokeWidth="1.75">
          <path d="M90 0v32c0 44 60 13 60 66M270 0v98M450 0v32c0 44-60 13-60 66" />
          <path className={styles.share} pathLength="1" d="M90 32c0 44 60 13 60 66" />
          <path className={styles.read} pathLength="1" d="M390 98c0-53 60-22 60-66" />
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
        x="14"
        width="512"
        height="78"
        rx="13"
        fill="#111a20"
        stroke="#32424a"
        strokeWidth="1.5"
      />
      {[150, 270, 390].map((x) => (
        <circle key={x} cx={x} cy="0" r="4" fill="#9daaba" stroke="#111a20" strokeWidth="2" />
      ))}
      <Contributions x={29} />
      <Contributions x={511} mirrored />
      <path transform="translate(207 29) scale(1.2)" fill="var(--g4)" d={mark} />
      <text x="252" y="47" fontSize="23" fontWeight="600" letterSpacing="-0.6" fill="var(--fg)">
        wisdom
      </text>
    </g>
  );
}

function Contributions({ x, mirrored = false }: { x: number; mirrored?: boolean }) {
  const rows = ['001003020', '020100001', '100020100', '003010030', '010002001'];
  const shades = ['#1e2931', '#16392b', '#165434', '#207345'];
  return (
    <g transform={`translate(${x} 11) scale(${mirrored ? -1 : 1} 1)`}>
      {rows.map((row, y) =>
        Array.from(row, (level, col) => (
          <rect
            key={`${y}-${col}`}
            x={col * 13}
            y={y * 12}
            width="9"
            height="9"
            rx="2"
            fill={shades[Number(level)]}
          />
        )),
      )}
    </g>
  );
}
