import { FAQS, LINKS } from '@/lib/content';

/** The questions a company asks before rolling Wisdom out; native <details>, so no script. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <div>
          <h2 id="faq-title">Asked by teams.</h2>
          <p>
            More in the{' '}
            <a href={`${LINKS.docs}/concepts/privacy/`} target="_blank" rel="noopener noreferrer">
              privacy
            </a>{' '}
            and{' '}
            <a
              href={`${LINKS.docs}/guides/share-with-your-team/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              team mode
            </a>{' '}
            docs.
          </p>
        </div>
        <div>
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
