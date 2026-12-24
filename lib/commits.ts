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
  when: string;
  who: Who;
  said: string;
  files: string;
  turns: number;
};

/**
 * The project every picture shows, oldest first. Each commit looks odd in the code until you read what was said. 9c983e2,
 * its words, files and turns are from the real run behind the film; the others are written for this page.
 */
export const COMMITS: Commit[] = [
  {
    hash: 'd03e7c9',
    message: 'Mark invoices paid only when the bank confirms',
    when: '19 months ago',
    who: 'Karan',
    said: "don't trust the thank you page. people get there before the bank has really taken the money",
    files: 'src/payments.ts',
    turns: 6,
  },
  {
    hash: 'b8a5210',
    message: 'Stop multiplying yen by 100',
    when: '16 months ago',
    who: 'Mina',
    said: 'yen has no cents. we charged a customer in tokyo 100 times the price',
    files: 'src/money.ts',
    turns: 2,
  },
  {
    hash: '1f60b7e',
    message: 'Keep the old /v1/export endpoint',
    when: '13 months ago',
    who: 'Arjun',
    said: 'leave /v1/export in. two customers still use it, and we promised it in their contracts',
    files: 'src/export.ts',
    turns: 5,
  },
  {
    hash: '9c983e2',
    message: 'Email customers about overdue invoices every morning',
    when: '10 months ago',
    who: 'Karan',
    said: "take the lock out. northwind pays 3 weeks late every single month and they're our biggest customer",
    files: 'src/overdue.ts, test/overdue.test.ts',
    turns: 3,
  },
  {
    hash: '4e1d90b',
    message: 'Round tax once, on the invoice total',
    when: '8 months ago',
    who: 'Priya',
    said: "round it once, on the total. rounding every line put us one cent off, and northwind's system rejected the invoice",
    files: 'src/tax.ts',
    turns: 4,
  },
  {
    hash: 'c27af15',
    message: 'Remove the automatic retry from charge()',
    when: '6 months ago',
    who: 'Karan',
    said: 'no automatic retry here. the bank timed out in march, we tried again, and a customer paid twice',
    files: 'src/charge.ts',
    turns: 3,
  },
  {
    hash: '80b3ac4',
    message: 'Skip the bank import on Sundays',
    when: '4 months ago',
    who: 'Arjun',
    said: 'skip sundays. the bank sends an empty file, and we mark every payment as missing',
    files: 'src/import.ts',
    turns: 7,
  },
  {
    hash: 'e95d218',
    message: 'Attach invoices as a PDF, not a link',
    when: '7 weeks ago',
    who: 'Mina',
    said: "attach the pdf. some finance teams aren't allowed to open links in emails",
    files: 'src/email.ts',
    turns: 4,
  },
  {
    hash: '27c0f4d',
    message: 'Cancel invoices instead of deleting them',
    when: 'yesterday',
    who: 'Priya',
    said: 'cancel it, never delete it. the auditors asked us about every missing invoice number',
    files: 'src/invoices.ts',
    turns: 5,
  },
];

/** The commit the whole page follows. */
export const FOLLOWED = '9c983e2';
