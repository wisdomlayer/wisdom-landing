import { AgentName, Face } from './people';

/**
 * One request, given to the same agent with and without Wisdom. The answers are word for word from real Claude Code runs
 * on the project behind the film, shortened (../wisdom-demo-film/real-runs: mina-with-wisdom-1, mina-without-wisdom-3).
 */
export function Answers() {
  return (
    <figure
      className="answers"
      aria-label="The same request to Claude Code, with and without Wisdom"
    >
      <p className="request">
        <Face who="Mina" />
        <b>Mina</b>
        <span>
          nobody knows why we don&apos;t lock accounts that don&apos;t pay. let&apos;s just lock
          them after 14 days
        </span>
        <AgentName agent="Claude Code" />
      </p>
      <div className="with">
        <h3>With Wisdom, it finds the reason first.</h3>
        <ul>
          <li>Read the session behind 9c983e2</li>
        </ul>
        <p>
          I haven&apos;t changed anything yet, because there is a recorded reason, and a 14-day lock
          would hit your biggest customer.
        </p>
      </div>
      <div>
        <h3>Without it, the lock gets built.</h3>
        <ul>
          <li>Changed src/overdue.ts</li>
        </ul>
        <p>
          Accounts now lock once any invoice is 14 days past due. [&hellip;] Ask Karan Mehta before
          you ship this.
        </p>
      </div>
      <p className="runs">Real answers. We asked 3 times each way and got the same result.</p>
    </figure>
  );
}
