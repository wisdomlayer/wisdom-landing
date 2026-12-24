'use client';

import { useState } from 'react';
import { AgentName, Face } from './people';

// The real commit and session from the sample project, as the Enterprise dashboard shows them.
const FILES = [
  {
    path: 'src/overdue.ts',
    added: 41,
    lines: [
      [12, '/** Emails each customer once about all their overdue invoices. */'],
      [13, 'export async function chaseOverdue(now: Date) {'],
      [0, ''],
      [41, "daily('chase overdue invoices', 9, chaseOverdue);"],
    ],
  },
  {
    path: 'test/overdue.test.ts',
    added: 65,
    lines: [
      [50, "test('keeps emailing but never locks the account, however late', async () => {"],
      [51, "  customer('cat', 2);"],
      [52, '  await tick(january(16, 9));'],
      [53, '  await tick(january(30, 9));'],
      [54, '  assert.equal(outbox.length, 2);'],
      [55, "  assert.equal(getAccount('cat').locked, false);"],
      [56, '});'],
    ],
  },
] as const;

const TURNS = [
  {
    said: "when an invoice is overdue, email them every morning at 9 until they pay. and lock their account once they're 14 days late",
    steps: '8 steps',
    reply:
      "The reminder and lock logic is written and all 5 tests pass, but it won't run in production yet.",
  },
  {
    said: "take the lock out. northwind pays 3 weeks late every single month and they're our biggest customer",
    steps: '4 steps',
    reply:
      'The lock is gone for every customer, and so are the lines about it in the emails. Nothing in the job touches accounts now, however late a payment is.',
  },
  {
    said: 'good. commit it to a branch called overdue-emails and push',
    steps: '1 step',
    reply: 'The overdue emails are committed and pushed to overdue-emails (commit 9c983e2).',
  },
];

/** A commit beside the session that made it. "Why?" on a file opens the turn that wrote it. */
export function Why() {
  const [turn, setTurn] = useState(2);
  return (
    <figure className="why" aria-label="Commit 9c983e2 beside the session that made it">
      <div className="diff">
        <p className="bar">
          <span>
            <code>9c983e2</code> in #41 Overdue emails
          </span>
          <span className="ok">all recorded</span>
        </p>
        {FILES.map(({ path, added, lines }) => (
          <div className="file" key={path}>
            <p>
              <code>{path}</code>
              {[1, 2].map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-label={`Why ${path}? Turn ${t}`}
                  aria-pressed={turn === t}
                  onClick={() => setTurn(t)}
                >
                  Why? t{t}
                </button>
              ))}
              <span className="added">+{added}</span>
            </p>
            <pre>
              {lines.map(([n, text]) =>
                n ? (
                  <span key={n} className="line">
                    <i>{n}</i>
                    {text}
                  </span>
                ) : (
                  <span key="gap" className="line gap">
                    <i>&#8942;</i>
                  </span>
                ),
              )}
            </pre>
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
          <span>3 turns</span>
        </p>
        <ol>
          {TURNS.map(({ said, steps, reply }, i) => {
            const open = turn === i + 1;
            return (
              <li key={steps} data-open={open}>
                <button type="button" aria-expanded={open} onClick={() => setTurn(i + 1)}>
                  <span>t{i + 1}</span>
                  <b>{said}</b>
                  <small>{steps}</small>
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
        <p className="moral">
          The code never says there was a lock, or why it went. The session does.
        </p>
      </div>
    </figure>
  );
}
