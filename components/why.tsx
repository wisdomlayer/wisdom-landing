'use client';

import { useState } from 'react';
import { AgentName, Face } from './people';

// The followed commit, its code shortened to what a reader needs. Karan's words and the agent's replies are from the real
// session (../wisdom-demo-film/real-runs/karan-first-session.txt).
const FILES: { path: string; added: number; from: number; code: string }[] = [
  {
    path: 'src/overdue.ts',
    added: 24,
    from: 19,
    code: `// Every morning at 9, one email to each customer with overdue invoices.
daily('9:00', async () => {
  for (const customer of await findOverdueCustomers()) {
    await sendEmail(customer, overdueReminder(customer));
  }
});`,
  },
  {
    path: 'test/overdue.test.ts',
    added: 36,
    from: 31,
    code: `test('keeps emailing but never locks the account, however late', async () => {
  const customer = await createCustomer({ daysLate: 60 });
  await runDailyJobs();
  assert(wasEmailed(customer));
  assert(!customer.locked);
});`,
  },
];

const TURNS = [
  {
    said: "when an invoice is overdue, email them every morning at 9 until they pay. and lock their account once they're 14 days late",
    steps: '8 steps',
    reply:
      'The account locks at the 9am run once any invoice is 14 days late. The emails continue after that and say the account is locked.',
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

const TOKENS = /(\/\/.*|'[^']*'|\b(?:const|await|async|for|of)\b)/;
const kind = (t: string) => (t[0] === '/' ? 'note' : t[0] === "'" ? 'string' : 'word');

/** One line of code; every second piece of the split is a comment, a string or a keyword. */
const paint = (line: string) =>
  line.split(TOKENS).map((t, i) =>
    i % 2 ? (
      <span key={i} className={kind(t)}>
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
        {FILES.map(({ path, added, from, code }) => (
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
                  Why? Turn {t}
                </button>
              ))}
              <span className="added">+{added}</span>
            </p>
            <pre>
              {code.split('\n').map((line, i) => (
                <span key={i} className="line">
                  <i>{from + i}</i>
                  {paint(line)}
                </span>
              ))}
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
                  <span>Turn {i + 1}</span>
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
