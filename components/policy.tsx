'use client';

import { AGENT_OF, COMMITS, FOLLOWED, type Who } from '@/lib/commits';
import { useSteps } from '@/lib/motion';
import { AgentName, Face } from './people';

const { said, when } = COMMITS.find((c) => c.hash === FOLLOWED)!;
const MINDS = [
  {
    when,
    said,
    rule: 'Never lock an account for paying late.',
    why: 'Northwind, our biggest customer, pays 3 weeks late every month.',
  },
  {
    when: 'Today',
    said: 'some customers never pay at all. lock them at 30 days, northwind always pays before that',
    rule: 'Lock an account when a payment is 30 days late.',
    why: 'Some customers never pay. Northwind always pays before 30 days.',
  },
];
const TEAM: Who[] = ['Mina', 'Priya', 'Arjun'];

/** What Karan says becomes a policy. When Karan says something new, the policy changes, and every agent gets the new one. */
export function Policy() {
  const { step, pick, watch } = useSteps(2, 4800, 1);
  return (
    <figure
      className="policy"
      ref={watch}
      aria-label="What Karan says becomes a policy that every agent follows. When Karan changes it, it changes for all of them."
    >
      <div className="panel">
        <p className="bar">
          <span className="by">
            <Face who="Karan" />
            <b>Karan</b>
          </span>
          <span className="tabs">
            {MINDS.map(({ when }, i) => (
              <button key={when} type="button" aria-pressed={i === step} onClick={() => pick(i)}>
                {when}
              </button>
            ))}
          </span>
        </p>
        <div className="swap">
          {MINDS.map(({ said }, i) => (
            <blockquote key={said} aria-hidden={i !== step}>
              {said}
            </blockquote>
          ))}
        </div>
      </div>
      <i className="link" aria-hidden="true" key={`a${step}`} />
      <div className="panel rule">
        <p className="bar">
          <span>Policy</span>
          <span>Version {step + 1}</span>
        </p>
        <div className="swap">
          {MINDS.map(({ rule, why }, i) => (
            <div key={rule} aria-hidden={i !== step}>
              <b>{rule}</b>
              <p>Why: {why}</p>
            </div>
          ))}
        </div>
      </div>
      <i className="link fork" aria-hidden="true" key={`b${step}`} />
      <ul>
        {TEAM.map((who) => (
          <li key={who}>
            <Face who={who} />
            <b>{who}</b>
            <AgentName agent={AGENT_OF[who]} />
          </li>
        ))}
      </ul>
    </figure>
  );
}
