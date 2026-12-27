'use client';

import { useState } from 'react';
import { AgentName, Face } from './people';

// The followed commit, its code shortened to what a reader needs. Karan's words and the agent's replies are from the real
// session (../wisdom-demo-film/real-runs/karan-first-session.txt).
const FILES: { path: string; added: number; turn: number; code?: [from: number, text: string] }[] =
  [
    { path: 'src/overdue.ts', added: 24, turn: 1 },
    {
      path: 'test/overdue.test.ts',
      added: 36,
      turn: 2,
      code: [
        31,
        `test('keeps emailing but never locks the account, however late', async () => {
  const customer = await createCustomer({ daysLate: 60 });
  await runDailyJobs();
  assert(wasEmailed(customer));
  assert(!customer.locked);
});`,
      ],
    },
  ];

const TURNS = [
  {
    said: "when an invoice is overdue, email them every morning at 9 until they pay. and lock their account once they're 14 days late",
    reply: 'The account locks at the 9am run once any invoice is 14 days late.',
  },
  {
    said: "take the lock out. northwind pays 3 weeks late every single month and they're our biggest customer",
    reply: 'The lock is gone for every customer, and so are the lines about it in the emails.',
  },
];

const TOKENS = /('[^']*'|\b(?:const|await|async)\b)/;

/** One line of code; every second piece of the split is a string or a keyword. */
const paint = (line: string) =>
  line.split(TOKENS).map((t, i) =>
    i % 2 ? (
      <span key={i} className={t[0] === "'" ? 'string' : 'word'}>
        {t}
      </span>
    ) : (
      t
    ),
  );

/** A commit beside the session that made it. "Why?" on a file opens the turn that wrote it. */
export function Why() {
  const [turn, setTurn] = useState(2);
  return (
    <figure className="why" aria-label="Commit 9c983e2 beside the session that made it">
      <div className="diff">
        <p className="bar">
          <span>
            <code>9c983e2</code> pull request #41
          </span>
          <span className="ok">fully recorded</span>
        </p>
        {FILES.map(({ path, added, turn: wrote, code }) => (
          <div className="file" key={path}>
            <p>
              <code>{path}</code>
              <button
                type="button"
                aria-label={`Why ${path}?`}
                aria-pressed={turn === wrote}
                onClick={() => setTurn(wrote)}
              >
                Why?
              </button>
              <span className="added">+{added}</span>
            </p>
            {code && (
              <pre>
                {code[1].split('\n').map((line, i) => (
                  <span key={i} className="line">
                    <i>{code[0] + i}</i>
                    {paint(line)}
                  </span>
                ))}
              </pre>
            )}
          </div>
        ))}
      </div>
      <div className="session">
        <p className="bar">
          <span className="by">
            <Face who="Karan" />
            <b>Karan</b>
            <AgentName agent="Claude Code" />
          </span>
        </p>
        <ol>
          {TURNS.map(({ said, reply }, i) => {
            const open = turn === i + 1;
            return (
              <li key={said} data-open={open}>
                <button type="button" aria-expanded={open} onClick={() => setTurn(i + 1)}>
                  <span>Turn {i + 1}</span>
                  <b>{said}</b>
                </button>
                <div className="reply" inert={!open}>
                  <div>
                    <p>{reply}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="moral">The code says never lock. The session says why.</p>
      </div>
    </figure>
  );
}
