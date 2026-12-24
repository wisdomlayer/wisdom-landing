import { test, expect, type Page } from '@playwright/test';

const noSideScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

for (const [width, height] of [
  [320, 700],
  [390, 844],
  [768, 1024],
  [1001, 800],
  [1101, 800],
  [1366, 700],
  [1920, 1000],
  [2560, 1300],
])
  test(`layout at ${width}x${height}: nothing scrolls sideways, no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await noSideScroll(page)).toBe(true);
    await page.locator('footer').scrollIntoViewIfNeeded();
    expect(await noSideScroll(page)).toBe(true);
    expect(errors).toEqual([]);
  });

test('the nav leads to the page, the docs, GitHub and a demo; every link on the page has a target', async ({
  page,
}) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
  await expect(links).toHaveText(['Product', 'Security', 'Docs', 'GitHub', 'Book a demo']);
  await expect(links.nth(2)).toHaveAttribute('href', 'https://wisdomlayer.github.io/wisdom-docs');
  await expect(links.nth(3)).toHaveAttribute('href', 'https://github.com/wisdomlayer/wisdom');
  const dead = await page.evaluate(() =>
    [...document.querySelectorAll('a')]
      .map((a) => a.getAttribute('href') ?? '')
      .filter((h) => (h.startsWith('#') ? !document.getElementById(h.slice(1)) : !h)),
  );
  expect(dead).toEqual([]);
});

test('the log opens commits by itself until the visitor picks one', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const open = page.locator('.log li[data-open=true]');
  await expect(open).toContainText('take the lock out');
  await expect(open).toContainText('we promised it in their contracts', { timeout: 6000 });
  await page.getByRole('button', { name: /Stop multiplying yen by 100/ }).hover();
  await expect(open).toContainText('yen has no cents');
  await page.waitForTimeout(5000);
  await expect(open).toContainText('yen has no cents');
  await expect(open).toHaveCount(1);
  await expect(page.locator('.log .said:visible')).toHaveCount(1);
});

test('the film is an MP4 that plays muted and stays paused once paused, and seeks', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const video = page.locator('.film video');
  await expect(video).toHaveAttribute('src', /\.mp4$/);
  await expect(video).toHaveJSProperty('muted', true);
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
  await page.getByRole('button', { name: 'Pause walkthrough' }).click();
  await page.locator('footer').scrollIntoViewIfNeeded();
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.getByRole('button', { name: 'Play walkthrough' }).click();
  await page.getByRole('slider', { name: 'Seek' }).fill('70');
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(60);
  await page.getByRole('button', { name: 'Turn sound on' }).click();
  await expect(video).toHaveJSProperty('muted', false);
  await page.getByRole('button', { name: 'Turn sound off' }).click();
  await expect(video).toHaveJSProperty('muted', true);
});

test('the map leads to the four steps in order, and each step says its name while you read it', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const links = page.locator('.map a');
  await expect(links).toHaveCount(4);
  const ids = await links.evaluateAll((all) => all.map((a) => a.getAttribute('href')!.slice(1)));
  const inPage = await page
    .locator('#features section[id]')
    .evaluateAll((all) => all.map((s) => s.id));
  expect(inPage).toEqual(ids);
  for (const [i, id] of ids.entries()) {
    const name = (await links.nth(i).locator('b').innerText()).trim();
    await page.evaluate((id) => {
      const r = document.getElementById(id)!.getBoundingClientRect();
      scrollTo({ top: r.top + scrollY + r.height / 2 - innerHeight / 2, behavior: 'instant' });
    }, id);
    const step = page.locator(`#${id} .step`);
    await expect(step).toContainText(name);
    await expect(step).toBeInViewport({ ratio: 1 });
  }
});

test('each session is joined to its own commit, on one shared line', async ({ page }) => {
  await page.goto('/');
  for (const width of [1440, 1001, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const nodes = await page.locator('.node').evaluateAll((all) =>
      all.map((n) => {
        const { left, top } = n.getBoundingClientRect();
        return { left: Math.round(left), top: Math.round(top) };
      }),
    );
    expect(nodes).toHaveLength(3);
    expect(new Set(nodes.map((n) => (width > 1000 ? n.top : n.left))).size).toBe(1);
  }
  // the same commits, with the same words, as in the log
  for (const li of await page.locator('.sessions li').all()) {
    const inLog = page.locator('.log li', { hasText: await li.locator('code').innerText() });
    await expect(inLog).toContainText(await li.locator('blockquote').innerText());
  }
});

test('the same request is answered without and with Wisdom', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/no reason was recorded/)).toBeVisible();
  await expect(page.getByText(/there is a recorded reason/)).toBeVisible();
});

test('"Why?" on a file opens the turn that wrote it', async ({ page }) => {
  await page.goto('/#code-review');
  const open = page.locator('.session li[data-open=true]');
  await expect(open).toContainText('take the lock out');
  await page.getByRole('button', { name: 'Why src/overdue.ts? Turn 1' }).click();
  await expect(open).toHaveCount(1);
  await expect(open).toContainText("lock their account once they're 14 days late");
  await expect(page.getByText(/locks at the 9am run/)).toBeVisible();
});

test('a change of mind changes the policy, and it is marked as planned', async ({ page }) => {
  await page.goto('/#governance');
  const section = page.locator('#governance');
  await section.getByRole('button', { name: 'Today' }).click();
  await expect(section.getByText(/when a payment is 30 days late/)).toBeVisible();
  await expect(section.getByText('Never lock an account for paying late.')).toBeHidden();
  await expect(section.getByText('Version 2')).toBeVisible();
  await expect(section.getByRole('link', { name: /Planned for Enterprise/ })).toHaveAttribute(
    'href',
    '#talk',
  );
});

test('the setup prompt is copied whole', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#start');
  await page.getByRole('button', { name: 'Copy setup prompt' }).click();
  await expect(page.getByRole('button', { name: /Copied/ })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    'Set up Wisdom (https://github.com/wisdomlayer/wisdom',
  );
});

test('the calendar offers the next ten weekdays', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 24, 23, 30));
  await page.goto('/#talk');
  const days = page.locator('.days li a');
  await expect(days).toHaveCount(10);
  await expect(days.first()).toHaveAttribute('href', /\?date=2026-12-25&month=2026-12$/);
  await expect(days.nth(1)).toHaveAccessibleName('Monday, December 28');
  await expect(days.last()).toHaveAttribute('href', /\?date=2027-01-07&month=2027-01$/);
});

test('phones: nothing moves on its own, and a tap still opens a commit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const video = page.locator('.film video');
  await expect(video).toHaveJSProperty('controls', true);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.locator('.scrub')).toHaveCount(0);
  const open = page.locator('.log li[data-open=true]');
  await page.locator('.log').scrollIntoViewIfNeeded();
  await page.waitForTimeout(4600);
  await expect(open).toContainText('take the lock out');
  await page.getByRole('button', { name: /Skip the bank import/ }).click();
  await expect(open).toContainText('skip sundays');
});

test('reduced motion: nothing plays on its own', async ({ browser }) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('/');
  await page.waitForTimeout(4600);
  await expect(page.locator('.log li[data-open=true]')).toContainText('take the lock out');
  const video = page.locator('.film video');
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  expect(
    await page.evaluate(
      () => document.getAnimations().filter((a) => a.playState === 'running').length,
    ),
  ).toBe(0);
  await context.close();
});
