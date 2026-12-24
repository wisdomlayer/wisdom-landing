'use client';

import { useSyncExternalStore } from 'react';
import { FOUNDERS, LINKS } from '@/lib/content';

const DAYS = 10;

// today comes from the visitor's clock; the page itself is static, so the server knows no date
const never = () => () => {};
const todayIso = () => iso(new Date());
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** The next ten weekdays, from tomorrow. */
function weekdays(today: string) {
  const [y, m, d] = today.split('-').map(Number);
  const days: Date[] = [];
  for (let k = 1; days.length < DAYS; k++) {
    const date = new Date(y, m - 1, d + k);
    if (date.getDay() % 6) days.push(date);
  }
  return days;
}

/** Ten days to pick from; each opens the booking page on that day (Cal.com reads ?date and ?month). */
export function Talk() {
  const today = useSyncExternalStore(never, todayIso, () => null);
  const days = today ? weekdays(today) : [];
  return (
    <section id="talk" aria-labelledby="talk-title">
      <div className="wrap talk">
        <div>
          <h2 id="talk-title">Questions? Let&apos;s talk.</h2>
          <p>
            Book a 30-minute call with us. We&apos;ll show you Wisdom Enterprise, help you set it
            up, or answer any questions.
          </p>
          <ul aria-label="You'll talk to">
            {FOUNDERS.map(([name, github, role]) => (
              <li key={github}>
                <a href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer">
                  <b>{name}</b> {role}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="days">
          <p>Pick a day</p>
          <ol>
            {Array.from({ length: DAYS }, (_, k) => {
              const d = days[k];
              const key = d && iso(d);
              return (
                <li key={k}>
                  <a
                    href={key ? `${LINKS.talk}?date=${key}&month=${key.slice(0, 7)}` : LINKS.talk}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={d?.toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  >
                    <span>{d?.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <b>{d?.getDate()}</b>
                    <span>{d?.toLocaleDateString('en-US', { month: 'short' })}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <a className="btn" href={LINKS.talk} target="_blank" rel="noopener noreferrer">
            Book a demo
          </a>
        </div>
      </div>
    </section>
  );
}
