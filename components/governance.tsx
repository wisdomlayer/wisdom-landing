'use client';

import type { Agent, Who } from '@/lib/commits';
import { useSteps } from '@/lib/motion';
import { AGENTS, AgentName, Face, MARK } from './people';

// What each person said is from lib/commits.ts.
const MADE: { who: Who; said: string; kind: string; text: string }[] = [
  {
    who: 'Karan',
    said: 'northwind pays 3 weeks late every single month',
    kind: 'Policy',
    text: 'Never lock an account for paying late.',
  },
  {
    who: 'Priya',
    said: 'rounding every line put us one cent off',
    kind: 'Skill',
    text: 'To add tax, round once, on the total.',
  },
  {
    who: 'Arjun',
    said: 'leave /v1/export in. two customers still use it',
    kind: 'Decision',
    text: 'Keep /v1/export. Two customers need it.',
  },
  {
    who: 'Mina',
    said: "some finance teams aren't allowed to open links",
    kind: 'Guide',
    text: 'Why invoices go out as a PDF, not a link.',
  },
];

/** The team's sessions go into Wisdom and one playbook comes out, for every agent. One path lights at a time. */
export function Governance() {
  const { step, pick, watch } = useSteps(MADE.length, 2800, MADE.length);
  return (
    <figure
      className="governance"
      ref={watch}
      aria-label="Wisdom turns the team's sessions into one playbook of policies, skills, decisions and guides for every agent."
    >
      <ul className="from">
        {MADE.map(({ who, said }, i) => (
          <li key={who} data-on={i === step} onPointerEnter={() => pick(i)}>
            <Face who={who} />
            <div>
              <p>{who}&apos;s session</p>
              <q>{said}</q>
            </div>
          </li>
        ))}
      </ul>
      <i className="link" aria-hidden="true" />
      <p className="maker">
        <svg viewBox="0 0 29 17" aria-hidden="true">
          <path d={MARK} />
        </svg>
        Wisdom creates
      </p>
      <i className="link" aria-hidden="true" />
      <ul className="to">
        {MADE.map(({ kind, text }, i) => (
          <li key={kind} data-on={i === step} onPointerEnter={() => pick(i)}>
            <div>
              <b>{kind}</b>
              {text}
            </div>
          </li>
        ))}
      </ul>
      <figcaption>
        <span>The same playbook for every agent</span>
        {(Object.keys(AGENTS) as Agent[]).map((agent) => (
          <AgentName key={agent} agent={agent} />
        ))}
      </figcaption>
    </figure>
  );
}
