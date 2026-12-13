import { test, expect, type Page } from '@playwright/test';

const noSideScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

for (const [width, height] of [
  [320, 700],
  [390, 844],
  [768, 1024],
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

test('the nav links to the docs and GitHub, nothing else', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
  await expect(links).toHaveCount(2);
  await expect(links.nth(0)).toHaveAttribute('href', 'https://wisdomlayer.github.io/wisdom-docs');
  await expect(links.nth(1)).toHaveAttribute('href', 'https://github.com/wisdomlayer/wisdom');
});

test('the walkthrough is an MP4 that plays muted and stays paused once paused, and seeks', async ({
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
});

test('the shared history diagram follows the demo', async ({ page }) => {
  await page.goto('/#features');
  const section = page.locator('#collaboration-content');
  await expect(section).toBeInViewport();
  const diagram = section.getByRole('figure', { name: /three developers/i });
  for (const agent of ['Claude Code', 'Codex', 'Pi']) {
    await expect(diagram.getByText(agent, { exact: true })).toBeVisible();
  }
  await expect(diagram.locator('figcaption')).toHaveText('Shared commits + sessions');
  await expect(section.getByRole('link')).toHaveAttribute('href', /team\/how-sharing-works\/$/);
  await expect(page.locator('main > .hero + #features + #start')).toHaveCount(1);
});

test('features settle under the nav and advance without moving the controls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const section = page.locator('#features');
  await section.evaluate((el) =>
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - 520, behavior: 'instant' }),
  );
  await page.mouse.wheel(0, 300);
  const nav = await page.locator('header').evaluate((el) => el.getBoundingClientRect().height);
  await expect.poll(async () => Math.abs((await section.boundingBox())!.y - nav)).toBeLessThan(2);
  const team = page.getByRole('button', { name: 'Collaboration' });
  const intelligence = page.getByRole('button', { name: 'Central intelligence' });
  await expect(team).toHaveAttribute('aria-current', 'step');
  const row = await intelligence.boundingBox();
  const timer = page.getByRole('button', { name: 'Pause slideshow' }).locator('circle').last();
  await timer.evaluate((el) =>
    el.dispatchEvent(new AnimationEvent('animationend', { bubbles: true, elapsedTime: 0 })),
  );
  await expect(team).toHaveAttribute('aria-current', 'step');
  await expect(intelligence).toHaveAttribute('aria-current', 'step', { timeout: 9000 });
  await expect(page.locator('#collaboration-content')).toBeHidden();
  expect(await intelligence.boundingBox()).toEqual(row);
  await page.getByRole('button', { name: 'Pause slideshow' }).click();
  await page.getByRole('button', { name: 'Previous feature' }).click();
  await expect(team).toHaveAttribute('aria-current', 'step');
  await expect(page.getByRole('button', { name: 'Play slideshow' })).toBeVisible();
  await page.mouse.wheel(0, 950);
  await expect(page.locator('#start')).toBeInViewport();
  await expect(team).toHaveAttribute('aria-current', 'step');
});

test('a feature link opens the requested slide and manual controls work', async ({ page }) => {
  await page.goto('/#code-review');
  const review = page.locator('#code-review-content');
  await expect(review.getByRole('heading')).toBeInViewport();
  await expect(review.getByRole('figure')).toHaveAccessibleName(
    /agent session and the code changes against the team.*intent and policies/i,
  );
  await expect(review.getByRole('link', { name: /Planned for Enterprise/ })).toHaveAttribute(
    'href',
    '#talk',
  );
  await page.getByRole('button', { name: 'Collaboration' }).press('Enter');
  await expect(review).toBeHidden();
  await expect(page).toHaveURL(/#collaboration$/);
  await page.getByRole('button', { name: 'Next feature' }).click();
  const intelligence = page.locator('#central-intelligence-content');
  await expect(intelligence.getByRole('figure')).toHaveAccessibleName(
    /sessions linked to code changes to understand intent, identify team preferences and create policies/,
  );
  await expect(intelligence.getByRole('link', { name: /Planned for Enterprise/ })).toHaveAttribute(
    'href',
    '#talk',
  );
  await page.getByRole('button', { name: 'Next feature' }).click();
  await expect(review).toBeVisible();
  await page.goto('/#collaboration');
  await expect(page.locator('#collaboration-content h2')).toBeInViewport();
});

test('governance follows review, then onboarding wraps back to collaboration', async ({ page }) => {
  await page.goto('/#code-review');
  const review = page.getByRole('button', { name: 'Code review' });
  await expect(review).toHaveAttribute('aria-current', 'step');
  await page.getByRole('button', { name: 'Next feature' }).click();
  const governance = page.locator('#governance-content');
  await expect(page).toHaveURL(/#governance$/);
  await expect(governance.getByRole('figure')).toHaveAccessibleName(
    /agent session, review and approval/,
  );
  await expect(governance.getByRole('link', { name: /Planned for Enterprise/ })).toHaveAttribute(
    'href',
    '#talk',
  );
  await page.getByRole('button', { name: 'Next feature' }).click();
  const onboarding = page.locator('#onboarding-content');
  await expect(page).toHaveURL(/#onboarding$/);
  await expect(onboarding.getByRole('figure')).toHaveAccessibleName(
    /new teammate.*original Claude Code session/i,
  );
  await expect(onboarding.getByRole('link')).toHaveAttribute(
    'href',
    /guides\/agents-read-sessions\/#what-to-ask$/,
  );
  await page.getByRole('button', { name: 'Next feature' }).click();
  await expect(page.getByRole('button', { name: 'Collaboration' })).toHaveAttribute(
    'aria-current',
    'step',
  );
  await page.getByRole('button', { name: 'Previous feature' }).click();
  await expect(onboarding).toBeVisible();
});

test('phones get a static page: poster with native controls, flat board, all five diagrams', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const video = page.locator('.film video');
  await expect(video).toHaveJSProperty('controls', true);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.locator('.scrub')).toHaveCount(0);
  expect(await page.locator('.board').evaluate((b) => getComputedStyle(b).transform)).not.toContain(
    'matrix3d',
  );
  await expect(page.getByRole('button', { name: 'Next feature' })).toBeHidden();
  const diagrams = page.locator('#features figure');
  await expect(diagrams).toHaveCount(5);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect(diagram).toBeInViewport({ ratio: 1 });
  }
  expect(await noSideScroll(page)).toBe(true);
});

test('reduced motion: nothing plays on its own', async ({ browser }) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('/');
  const video = page.locator('.film video');
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.locator('#features').scrollIntoViewIfNeeded();
  await expect(page.getByRole('button', { name: 'Pause slideshow' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Next feature' })).toBeVisible();
  await context.close();
});
