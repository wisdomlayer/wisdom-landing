import type { Agent, Who } from '@/lib/commits';

export const AGENTS: Record<Agent, string> = {
  'Claude Code': '/agents/claude-code.svg',
  Codex: '/agents/codex.png',
  Pi: '/agents/pi.svg',
};

/** Pixel portraits of the developers in lib/commits.ts, 20x20. Mina, Karan and Priya are the ones in the film. */
const PORTRAITS = {
  Mina: (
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
  Karan: (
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
  Priya: (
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
  Arjun: (
    <>
      <path fill="#e9d59b" d="M0 0h20v20H0z" />
      <path fill="#231a1e" d="M4 5h1V4h1V3h2V2h5v1h2v1h1v5h-1v2H5V9H4z" />
      <path fill="#7a4628" d="M8 12h4v5H8z" />
      <path fill="#a8683d" d="M6 7h3V6h5v3h1v2h-1v2h-1v1h-1v1H8v-1H7v-1H6v-2H5V9h1z" />
      <path fill="#231a1e" d="M8 9h1v2H8zm4 0h1v2h-1zM9 13h3v1H9z" />
      <path fill="#8c3f35" d="M2 20v-3h2v-1h3v-1h1v1h1v1h2v-1h1v-1h1v1h3v1h2v3z" />
      <path fill="#c56a50" d="M4 17h2v3H4zm10 0h2v3h-2zM9 18h2v2H9z" />
    </>
  ),
};

export function Face({ who }: { who: Who }) {
  return (
    <svg className="face" viewBox="0 0 20 20" aria-hidden="true">
      {PORTRAITS[who]}
    </svg>
  );
}

/** An agent's logo and name. */
export function AgentName({ agent }: { agent: Agent }) {
  return (
    <span className="agent">
      <img src={AGENTS[agent]} alt="" width={16} height={16} />
      {agent}
    </span>
  );
}

/** The Wisdom W, 29x17. */
export const MARK =
  'M0 0h5v5H0zM24 0h5v5h-5zM0 6h5v5H0zM12 6h5v5h-5zM24 6h5v5h-5zM6 12h5v5h-5zM18 12h5v5h-5z';
