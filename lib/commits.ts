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
 * The sample project, oldest first. 9c983e2, its words, files and turns are from the real run behind the film; the others
 * are examples written for this page.
 */
export const COMMITS: Commit[] = [
  {
    hash: 'd03e7c9',
    message: 'Wait 3 seconds after the bank redirect',
    when: '19 months ago',
    who: 'Karan',
    said: 'leave the 3 second wait. without it the bank says paid before it really is',
    files: 'src/redirect.ts',
    turns: 6,
  },
  {
    hash: 'b8a5210',
    message: 'Show yen without decimals',
    when: '16 months ago',
    who: 'Mina',
    said: 'yen has no cents. they saw ¥1200.00 and thought we made a typo',
    files: 'src/money.ts',
    turns: 2,
  },
  {
    hash: '1f60b7e',
    message: 'Keep the old /export endpoint',
    when: '13 months ago',
    who: 'Arjun',
    said: 'leave the old endpoint in. two customers still call it from a script nobody owns',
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
    message: 'Round invoice totals down',
    when: '8 months ago',
    who: 'Priya',
    said: 'always round down. we spent a week on a ticket about one cent',
    files: 'src/totals.ts',
    turns: 4,
  },
  {
    hash: 'c27af15',
    message: 'Remove the retry from charge()',
    when: '6 months ago',
    who: 'Karan',
    said: 'no retry on this one. in march it charged someone twice',
    files: 'src/charge.ts',
    turns: 3,
  },
  {
    hash: '80b3ac4',
    message: 'Skip the bank import on Sundays',
    when: '4 months ago',
    who: 'Arjun',
    said: 'skip sundays. the file comes in empty and the import wipes everything',
    files: 'src/import.ts',
    turns: 7,
  },
  {
    hash: 'e95d218',
    message: 'Attach the receipt as a PDF',
    when: '7 weeks ago',
    who: 'Mina',
    said: "attach the pdf. their finance team isn't allowed to open links from outside",
    files: 'src/receipts.ts',
    turns: 4,
  },
  {
    hash: '27c0f4d',
    message: 'Allow address changes on paid invoices',
    when: 'yesterday',
    who: 'Priya',
    said: 'let them change the address even after it is paid. accountants only look in january',
    files: 'src/invoices.ts',
    turns: 5,
  },
];

/** The commit the whole page follows. */
export const FOLLOWED = '9c983e2';
