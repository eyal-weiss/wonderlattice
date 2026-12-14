// Run these same finger gestures in WebKit with PW_WEBKIT=1 and Playwright's WebKit installed.
import { test, expect, expectRoom, tool } from './helpers.js';
test.use({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  ...(process.env.PW_WEBKIT ? { browserName: 'webkit', channel: undefined } : {}),
});

test('a first finger tap selects a die without scrolling', async ({ page }) => {
  await page.addInitScript(() => {
    const arc = CanvasRenderingContext2D.prototype.arc;
    window.__dice = [];
    CanvasRenderingContext2D.prototype.arc = function (x, y, r, ...rest) {
      if (this.canvas.id === 'scene-canvas' && r >= 11.9) window.__dice.push([x, y]);
      return arc.call(this, x, y, r, ...rest);
    };
  });
  await page.goto('/#room=dice&set=0&you=0');
  await expectRoom(page, 'dice');
  const target = await page.evaluate(() => {
    window.__dice = [];
    globalThis.Wonderlattice.stage.draw();
    const box = document.querySelector('#scene-canvas').getBoundingClientRect();
    const [x, y] = window.__dice[1];
    return [box.left + x, box.top + y];
  });
  await page.touchscreen.tap(...target);
  expect((await tool(page, 'read_exploration')).settings.you).toBe(1);
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('browse by theme, copy a changed scene, navigate back and follow the link', async ({ page }) => {
  await page.goto('/?lang=he');
  await page.locator('[data-jump="room-list-title"]').tap();
  await page.locator('.room-list-room[data-go=traffic]').tap();
  await expectRoom(page, 'traffic');
  await page.locator('#scene-action').tap();
  await page.locator('#scene-share').tap();
  const link = await page.evaluate(() => window.__clipboard.at(-1));
  expect(link).toContain('lang=he');
  expect(link).toContain('shortcut=true');
  await page.goBack();
  await expectRoom(page, 'home');
  await page.goto(link);
  await expectRoom(page, 'traffic');
  await expect(page.locator('#traffic-result')).toContainText('80');
});
