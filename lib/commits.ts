export type Who = 'Mina' | 'Karan' | 'Priya' | 'Arjun';
export type Agent = 'Claude Code' | 'Codex' | 'Pi';

/** Each person keeps to one agent, on the whole page. */
export const AGENT_OF: Record<Who, Agent> = {
  Mina: 'Claude Code',
  Karan: 'Claude Code',
  Priya: 'Codex',
  Arjun: 'Pi',
};

export type Commit = {
  hash: string;
  message: string;
  pr: number;
  when: string;
  who: Who;
  said: string;
  file: string;
};

/**
 * The project every picture shows, oldest first. Each commit looks odd in the code until you read what was said. 9c983e2,
 * its words and its file are from the real run behind the film (its message is shortened); the others are written for this
 * page.
 */
export const COMMITS: Commit[] = [
  {
    hash: '1f60b7e',
    message: 'Keep the old /v1/export endpoint',
    pr: 29,
    when: '13 months ago',
    who: 'Arjun',
    said: 'leave /v1/export in. two customers still use it, and we promised it in their contracts',
    file: 'src/export.ts',
  },
  {
    hash: '9c983e2',
    message: 'Email customers about overdue invoices',
    pr: 41,
    when: '10 months ago',
    who: 'Karan',
    said: "take the lock out. northwind pays 3 weeks late every single month and they're our biggest customer",
    file: 'src/overdue.ts',
  },
  {
    hash: '4e1d90b',
    message: 'Round tax once, on the invoice total',
    pr: 48,
    when: '8 months ago',
    who: 'Priya',
    said: "rounding every line put us one cent off, and northwind's system rejected the invoice",
    file: 'src/tax.ts',
  },
  {
    hash: 'c27af15',
    message: 'Remove the automatic payment retry',
    pr: 57,
    when: '6 months ago',
    who: 'Karan',
    said: 'no automatic retry. the bank timed out in march, we tried again, and a customer paid twice',
    file: 'src/charge.ts',
  },
  {
    hash: 'e95d218',
    message: 'Attach invoices as a PDF, not a link',
    pr: 74,
    when: '7 weeks ago',
    who: 'Mina',
    said: "attach the pdf. some finance teams aren't allowed to open links in emails",
    file: 'src/email.ts',
  },
];

/** The commit the hero opens on: what changed and why are clear with no story around them. */
export const OPENS_ON = 'c27af15';

/** The commit the sections follow. */
export const FOLLOWED = '9c983e2';
