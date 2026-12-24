import { AgentName, Face } from './people';

/**
 * One request, given to the same agent without and with Wisdom. The answers are word for word from real Claude Code runs
 * on the project behind the film, shortened (../wisdom-demo-film/real-runs: mina-without-wisdom-3, mina-with-wisdom-1).
 */
export function Answers() {
  return (
    <figure
      className="answers"
      aria-label="The same request to Claude Code, without and with Wisdom"
    >
      <p className="request">
        <Face who="Mina" />
        <span>
          nobody knows why we don&apos;t lock accounts that don&apos;t pay. let&apos;s just lock
          them after 14 days
        </span>
        <AgentName agent="Claude Code" />
      </p>
      <div>
        <h3>Without Wisdom, the agent builds the lock and says to ask Karan.</h3>
        <ul>
          <li>Read the code and its git history</li>
          <li>Changed src/overdue.ts and its test</li>
        </ul>
        <AgentName agent="Claude Code" />
        <p>Accounts now lock once any invoice is 14 days past due. [&hellip;]</p>
        <p>
          <b>Ask Karan Mehta before you ship this.</b> Karan&apos;s commit adding the overdue emails
          included a test called &quot;keeps emailing but never locks the account, however
          late&quot;. So not locking was a deliberate choice, though no reason was recorded.
        </p>
        <p className="runs">We asked 3 times. It built the lock every time.</p>
      </div>
      <div className="with">
        <h3>With Wisdom, the agent finds Karan&apos;s reason and stops.</h3>
        <ul>
          <li>Read the code and its git history</li>
          <li>Read the session behind commit 9c983e2</li>
        </ul>
        <AgentName agent="Claude Code" />
        <p>
          I haven&apos;t changed anything yet, because there is a recorded reason, and a 14-day lock
          would hit your biggest customer. [&hellip;]
        </p>
        <p className="by">
          <Face who="Karan" />
          <b>Karan</b> 10 months ago, in that session
        </p>
        <blockquote>
          take the lock out. northwind pays 3 weeks late every single month and they&apos;re our
          biggest customer
        </blockquote>
        <p className="runs">We asked 3 times. It stopped and gave the reason every time.</p>
      </div>
    </figure>
  );
}
