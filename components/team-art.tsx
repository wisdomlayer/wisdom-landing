import styles from './team-art.module.css';

export const developers = [
  {
    agent: 'Claude Code',
    logo: '/agents/claude-code.svg',
    portrait: (
      <>
        <path fill="#f9c99c" d="M0 0h20v20H0z" />
        <path fill="#402d44" d="M5 3h2V2h6v1h2v2h1v3h1v7H3V7h1V5h1z" />
        <path fill="#c6755a" d="M8 12h4v6H8z" />
        <path fill="#f6a876" d="M6 8h2V7h2V6h2v1h2v2h1v3h-1v1h-1v1H9v-1H8v-1H7v-1H6z" />
        <path fill="#402d44" d="M9 9h1v2H9zm4 0h1v2h-1z" />
        <path fill="#754d98" d="M3 20v-3h2v-1h2v-1h1v1h1v1h3v-2h2v1h2v1h1v3z" />
        <path fill="#ac83de" d="M5 17h2v3H5zm7-1h2v4h-2z" />
      </>
    ),
  },
  {
    agent: 'Codex',
    logo: '/agents/codex.png',
    portrait: (
      <>
        <path fill="#99c5e9" d="M0 0h20v20H0z" />
        <path fill="#1c2536" d="M4 5h1V4h1V3h2V2h4v1h2v1h2v2h1v3h-2v3H5V9H3V6h1z" />
        <path fill="#85452f" d="M8 12h4v5H8z" />
        <path fill="#b87351" d="M6 7h2V6h2v1h4v2h2v2h-2v2h-1v1H7v-1H6v-2H4V9h2z" />
        <path fill="#252130" d="M5 8h10v3h-1v1h-3v-1h-1V9H9v2H8v1H5z" />
        <path fill="#ffdfbe" d="M6 9h2v2H6zm5 0h2v2h-2z" />
        <path fill="#234981" d="M2 20v-3h2v-1h3v-1h1v1h4v-1h1v1h3v1h2v3z" />
        <path fill="#457db8" d="M5 15h3v1h1v2H7v-1H5zm7 0h3v2h-2v1h-2v-2h1z" />
      </>
    ),
  },
  {
    agent: 'Pi',
    logo: '/agents/pi.svg',
    portrait: (
      <>
        <path fill="#a6d9c4" d="M0 0h20v20H0z" />
        <path fill="#563337" d="M4 5h1V4h2V3h5v1h2v1h2v3h-1v4H5z" />
        <path fill="#d38560" d="M8 12h4v5H8z" />
        <path fill="#ffbe8d" d="M5 7h7v1h1v2h1V9h1v2h-2v2h-2v1H6v-1H5z" />
        <path fill="#563337" d="M5 9h1v2H5zm4 0h1v2H9zm3 1h1v4h-2v1H6v-1H5v-2h3v1h2v-1h2z" />
        <path fill="#236259" d="M2 20v-3h2v-1h3v-1h1v1h3v-1h2v1h3v1h2v3z" />
        <path fill="#ec885c" d="M5 4h2V3h6v1h2v1h1v2H5z" />
        <path fill="#aa4935" d="M2 6h10v1H2z" />
      </>
    ),
  },
];

// The newcomer appears only in Onboarding, separate from the original team.
const newcomer = {
  logo: '/agents/codex.png',
  portrait: (
    <>
      <path fill="#c9b7eb" d="M0 0h20v20H0z" />
      <path fill="#342539" d="M11 4V2h1V1h4v1h1v3h-2v2h1v7H4V6h1V5h2V4z" />
      <path fill="#aa5843" d="M8 12h4v6H8z" />
      <path fill="#de9268" d="M6 7h3V6h1v2h2v1h2v2h-1v2h-2v1H8v-1H6z" />
      <path fill="#342539" d="M6 9h1v2H6zm4 0h1v2h-1z" />
      <path fill="#ffe1a1" d="M13 11h1v2h-1z" />
      <path fill="#73405c" d="M2 20v-3h2v-1h3v-1h1v1h4v-1h1v1h3v1h2v3z" />
      <path fill="#e98e96" d="M5 16h2v-1h1v2h1v3H5zm7-1h1v1h2v4h-4v-3h1z" />
    </>
  ),
};

type Person = 0 | 1 | 2 | 'newcomer';

export function SessionBubble({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      strokeWidth="1.75"
      strokeLinejoin="round"
      stroke="#b59adf"
    >
      <path fill="#1d1c30" d="M-8-8H8q3 0 3 3V5q0 3-3 3H-3l-5 4V8q-3 0-3-3V-5q0-3 3-3Z" />
      <path d="M-6-2H6M-6 2h8" />
    </g>
  );
}

export function Portrait({
  person,
  x,
  y,
  size,
  withAgent = false,
}: {
  person: Person;
  x: number;
  y: number;
  size: number;
  withAgent?: boolean;
}) {
  const { portrait, logo } = person === 'newcomer' ? newcomer : developers[person];
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={size / 2 + 3} fill="var(--bg)" stroke="#475564" strokeWidth="1.4" />
      <svg
        x={-size / 2}
        y={-size / 2}
        width={size}
        height={size}
        viewBox="0 0 20 20"
        className={styles.face}
      >
        {portrait}
      </svg>
      {withAgent && (
        <g transform={`translate(${size * 0.4} ${size * 0.32})`}>
          <circle r="18" fill="var(--bg)" stroke="#3a4550" strokeWidth="1.5" />
          <image href={logo} x="-13" y="-13" width="26" height="26" />
        </g>
      )}
    </g>
  );
}

// Shared ink for every diagram: hairline wires, quiet cards, small uppercase labels.
export const ink = {
  wire: '#3d4956',
  card: '#0e151b',
  edge: '#2b3641',
  label: '#8593a0',
  text: '#d5dde5',
};

// A straight, right-angled wire through the given points.
export function wire(points: [number, number][]) {
  return 'M' + points.map(([x, y]) => `${x} ${y}`).join('L');
}

export function Label({
  x,
  y,
  children,
  anchor = 'middle',
  fill = ink.label,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: 'start' | 'middle' | 'end';
  fill?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize="12.5" letterSpacing="1.6">
      {children.toUpperCase()}
    </text>
  );
}

export const mark =
  'M0 0h5v5H0zM24 0h5v5h-5zM0 6h5v5H0zM12 6h5v5h-5zM24 6h5v5h-5zM6 12h5v5h-5zM18 12h5v5h-5z';
