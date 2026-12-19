import { test, expect } from './helpers.js';

const rooms = ['motion', 'flock', 'rhythm', 'loom', 'dice', 'traffic'];

test('draw a full round before repeating, look back, and leave other rooms alone', async ({ page }) => {
  await page.goto('/#room=flock');
  const read = () => page.locator('#invite-question').innerText();
  const next = () => page.locator('#invite-another').click();
  const seen = [await read()];
  for (let i = 0; i < 5; i++) {
    await next();
    seen.push(await read());
  }
  expect(new Set(seen).size).toBe(6);
  await page.reload();
  expect(await read()).not.toBe(seen.at(-1));
  const first = await read();
  await next();
  await page.locator('#invite-previous').click();
  expect(await read()).toBe(first);
  await page.goto('/#room=waves');
  await expect(page.locator('#invitation')).toBeHidden();
});

test('idea links and trail entries preserve the choice and settings, never private prompt edits', async ({ page }) => {
  await page.goto('/?lang=en#room=traffic&idea=gate&demand=3700');
  await page.locator('#invite-explore').click();
  await expect(page.locator('#invite-title')).toContainText('clock');
  await page.locator('#invite-ai').click();
  const box = page.locator('#invite-prompt');
  await expect(box).toHaveValue(/3,700/);
  await box.fill('my private edit');
  await page.locator('#invite-copy').click();
  await expect.poll(() => page.evaluate(() => window.__clipboard.at(-1))).toBe('my private edit');
  await page.locator('#invite-share').click();
  const link = await page.evaluate(() => window.__clipboard.at(-1));
  expect(link).toContain('idea=gate');
  expect(link).toContain('demand=3700');
  expect(link).not.toContain('private');
  await page.locator('#invite-keep').click();
  await page.locator('#trail-save').click();
  await expect(page.locator('.trail-card h3')).toContainText('clock');
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('private');
  await page.locator('#trail-dialog .trail-close').click();
  await page.goto('/#room=motion');
  await page.locator('#trail-open').click();
  await page.locator('.trail-card-actions button').first().click();
  await expect(page.locator('#invite-question')).toContainText('clock');
  await expect.poll(() => page.evaluate(() => window.Wonderlattice.app.params().get('demand'))).toBe('3700');
  await page.goto(link);
  await expect(page.locator('#invite-question')).toContainText('clock');
});

for (const lang of ['en', 'he', 'ar', 'es', 'fr', 'pt'])
  test('six creative choices per room at phone width in ' + lang, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 760 });
    await page.goto('/?lang=' + lang + '#room=motion');
    for (const room of rooms) {
      await page.goto('/?lang=' + lang + '#room=' + room);
      await expect(page.locator('body')).toHaveAttribute('data-room', room);
      const questions = new Set();
      for (let i = 0; i < 6; i++) {
        if (i) await page.locator('#invite-another').click();
        const question = await page.locator('#invite-question').innerText();
        questions.add(question);
        await page.locator('#invite-explore').click();
        await expect(page.locator('#invite-title')).toHaveText(question);
        await expect(page.locator('#invite-prompt')).toHaveValue(/____/);
        expect(await page.locator('#invite-prompt').inputValue()).not.toMatch(/undefined|NaN/);
        expect(
          await page.evaluate(() =>
            [document.documentElement, document.getElementById('invitation-dialog')].every(
              (el) => el.scrollWidth <= el.clientWidth + 1,
            ),
          ),
        ).toBeTruthy();
        await page.keyboard.press('Escape');
      }
      expect(questions.size).toBe(6);
    }
  });

test('a shared invitation survives a language change and gives way to a new idea', async ({ page }) => {
  await page.goto('/?lang=en#room=motion&idea=sky&k=-3&r=30&p=0&ink=1');
  await expect(page.locator('#invite-question')).toContainText('constellation');
  await page.locator('#language').selectOption('he');
  await expect(page.locator('html')).toHaveAttribute('lang', 'he');
  await expect(page.locator('#invite-question')).toContainText('כוכבים');
  await page.locator('#invite-explore').click();
  await expect(page.locator('#invite-prompt')).toHaveValue(/30/);
  await page.keyboard.press('Escape');
  await page.locator('#invite-another').click();
  await expect(page.locator('#invite-question')).not.toContainText('כוכבים');
});

test('unknown idea and unavailable storage still give a full round', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('unavailable');
      },
    }),
  );
  await page.goto('/#room=loom&idea=constructor');
  const round = new Set();
  for (let i = 0; i < 6; i++) {
    if (i) await page.locator('#invite-another').click();
    round.add(await page.locator('#invite-question').innerText());
  }
  expect(round.size).toBe(6);
});
