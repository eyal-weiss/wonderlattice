import { readFileSync } from 'node:fs';
import { test, expect, expectRoom } from './helpers.js';

// The translation publishes the room. Check the announcement relative to that release, even after a long review.
const source = readFileSync(new URL('../../src/rooms/flavours/room.js', import.meta.url), 'utf8');
const release = Date.parse(source.match(/added: '([0-9-]+)'/)[1]);
const day = 86400000;
test('the home map names the newest rooms, newest first, and each opens its room', async ({ page }) => {
  await page.clock.setFixedTime(new Date(release + day / 2));
  await page.goto('/');
  const line = page.locator('#whats-new');
  await expect(line).toBeVisible();
  await expect(line.locator('button').first()).toHaveText('The machine that found flavours');
  await line.getByRole('button', { name: 'The machine that found flavours' }).click();
  await expectRoom(page, 'flavours');
});

test('with nothing new for 30 days, there is no line', async ({ page }) => {
  await page.clock.setFixedTime(new Date(release + 30 * day + 1));
  await page.goto('/');
  await expect(page.locator('#whats-new')).toBeHidden();
  await expect(page.locator('.map-room').first()).toBeVisible();
});

test('the line speaks the page language', async ({ page }) => {
  await page.clock.setFixedTime(new Date(release + day / 2));
  await page.goto('/?lang=he');
  await expect(page.locator('#whats-new .eyebrow')).toHaveText('חדש');
  // Each room is named as the map's list names it: in Hebrew once the room is translated, in English until then.
  const buttons = page.locator('#whats-new button');
  await expect(buttons.first()).toHaveAttribute('data-go', 'flavours');
  for (const button of await buttons.all()) {
    const card = page.locator(`.room-list-room[data-go="${await button.getAttribute('data-go')}"] span`);
    await expect(button).toHaveText((await card.textContent()) ?? '');
  }
});

test('the announcement is still there on the last day', async ({ page }) => {
  await page.clock.setFixedTime(new Date(release + 30 * day - 1));
  await page.goto('/');
  await expect(page.locator('#whats-new [data-go=flavours]')).toBeVisible();
});
