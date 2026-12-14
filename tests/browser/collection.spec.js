import { test, expect, expectRoom, setRange, openRoom, PUBLISHED } from './helpers.js';

test('theme shortcuts move focus and the invitation goes straight to play', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-jump="room-list-title"]').click();
  await expect(page.locator('#room-list-title')).toBeFocused();
  await page.locator('.back-to-map').click();
  await expect(page.locator('#home-title')).toBeFocused();
  await expect(page.locator('.map-legend button')).toHaveCount(7);
  for (const button of await page.locator('.map-legend button').all()) {
    await button.click();
    await expect(page.locator('#' + (await button.getAttribute('data-jump')))).toBeFocused();
  }
  const pick = page.locator('#featured-room');
  const id = await pick.getAttribute('data-go');
  await pick.click();
  await expectRoom(page, id);
});

test('each published experiment receives suggestions and supports a long walk', async ({ page }) => {
  await page.goto('/');
  const graph = await page.evaluate(() => {
    const W = globalThis.Wonderlattice;
    return Object.fromEntries(
      W.rooms.filter((r) => W.published(r.id)).map((r) => [r.id, W.related(r.id).map((x) => x.to)]),
    );
  });
  const incoming = new Set(Object.values(graph).flat());
  expect(PUBLISHED.filter((id) => !incoming.has(id))).toEqual([]);
  for (const id of PUBLISHED) {
    expect(new Set(graph[id]).size, id).toBeGreaterThanOrEqual(2);
    expect(graph[id].length, id).toBeLessThanOrEqual(3);
    const seen = new Set();
    let next = id;
    while (next && !seen.has(next)) {
      seen.add(next);
      next = graph[next].find((to) => !seen.has(to));
    }
    expect(seen.size, id).toBeGreaterThanOrEqual(10);
  }
  await openRoom(page, 'waves');
  const target = await page.locator('#connection button').getAttribute('data-go');
  await page.locator('#connection button').click();
  await expectRoom(page, target);
  await openRoom(page, 'waves');
  await expect(page.locator('#connection button')).not.toHaveAttribute('data-go', target);
});

test('a saved straight stack stays straight after Best stack and Escape', async ({ page }) => {
  await page.goto('/#room=blocks');
  await expectRoom(page, 'blocks');
  const initial = await page.locator('#scene-status').textContent();
  await page.locator('#trail-keep-scene').click();
  await page.locator('#trail-save').click();
  await page.locator('#trail-dialog .trail-close').click();
  await page.locator('#scene-action').click();
  await page.locator('#scene-canvas').press('Escape');
  await expect(page.locator('#scene-status')).not.toHaveText(initial);
  await page.locator('#trail-open').click();
  await page.getByRole('button', { name: 'Revisit' }).click();
  await expect(page.locator('#scene-status')).toHaveText(initial);
});

test('a fresh browser gets exactly the block positions, empty table and language', async ({ page, browser }) => {
  const other = await browser.newPage();
  try {
    await page.goto('/?lang=he#room=blocks');
    await page.locator('#scene-canvas').press('ArrowLeft');
    for (const empty of [false, true]) {
      if (empty) await page.locator('#scene-reset').click();
      await page.locator('#scene-share').click();
      const link = await page.evaluate(() => window.__clipboard.at(-1));
      await page.locator('#scene-send').click();
      await expect(page.locator('#send-link')).toHaveText(link);
      await page.keyboard.press('Escape');
      await other.goto(link);
      await expectRoom(other, 'blocks');
      await expect(other.locator('html')).toHaveAttribute('lang', 'he');
      const snapshot = (p) => p.evaluate(() => globalThis.Wonderlattice.app.snapshot());
      expect(await snapshot(other)).toEqual(await snapshot(page));
    }
  } finally {
    await other.close();
  }
});

test('changing language uses the current controls, even after following a link', async ({ page }) => {
  await page.goto('/?lang=he#room=traffic&demand=1000');
  await setRange(page, '#c-demand', 3500);
  await page.locator('#scene-action').click();
  await page.locator('#language').selectOption('es');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('#c-demand')).toHaveValue('3500');
  await expect(page).toHaveURL(/shortcut=true/);
  await page.locator('#display-open').click();
  await page.locator('#include-language').uncheck();
  await page.keyboard.press('Escape');
  await page.locator('#scene-share').click();
  expect(await page.evaluate(() => window.__clipboard.at(-1))).not.toContain('lang=');
  await page.locator('#scene-send').click();
  await expect(page.locator('#send-link')).toContainText('lang=es');
  if (process.env.SERVE_DIR === 'dist') await expect(page.locator('#send-link')).toContainText('/es/room/traffic/');
  await page.reload();
  await expect(page.locator('#include-language')).not.toBeChecked();
});

test('no comparison without attempts, and a reset restores the verdict, slider and preset', async ({ page }) => {
  await page.goto('/#room=shots');
  const status = page.locator('#scene-status');
  await page.locator('#scene-action').click();
  await expect(status).toHaveText('Player A leads overall.');
  await expect(page.locator('.scene-preset[aria-pressed=true]')).toHaveCount(0);
  await page.locator('#scene-reset').click();
  await expect(status).toContainText('yet trails overall');
  await expect(page.locator('#c-aClose')).toHaveAttribute('aria-valuetext', '10');
  await expect(page.locator('.scene-preset').last()).toHaveAttribute('aria-pressed', 'true');
  await setRange(page, '#c-aClose', 500);
  await setRange(page, '#c-aFar', 500);
  await setRange(page, '#c-bFar', 0);
  await expect(status).toHaveText('Player B leads overall.');
  await expect(page.locator('#rates-b')).toContainText('Far range —');
  await setRange(page, '#c-bClose', 0);
  await expect(status).toHaveText('No overall comparison yet');
  const draws = await page.evaluate(async () => {
    const room = globalThis.Wonderlattice.stage.current;
    const draw = room.draw;
    let count = 0;
    room.draw = (...args) => {
      count++;
      draw(...args);
    };
    await new Promise((resolve) => setTimeout(resolve, 250));
    return count;
  });
  expect(draws).toBe(0);
});

test('paused flock measures new directions immediately and ribbon controls agree', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#room=flock');
  await page.evaluate(() => {
    Math.random = () => 0;
  });
  await page.locator('#scene-action').click();
  await expect(page.locator('#flock-order')).toHaveText('100%');
  await page.evaluate(() => {
    let i = 0;
    Math.random = () => (Math.floor(i++ / 3) % 2) / 2;
  });
  await page.locator('#scene-action').click();
  await expect(page.locator('#flock-order')).toHaveText('0%');
  await openRoom(page, 'ribbon');
  await page.locator('[data-check=edges]').check();
  await expect(page.locator('#scene-action')).toHaveText('Hide the edges');
  await openRoom(page, 'loom');
  await expect(page.locator('#scene-canvas')).toHaveAttribute('role', 'img');
});

test('stage rooms expose a text outcome and declare what can travel in a link', async ({ page }) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const issues = await page.evaluate(async () => {
    const W = globalThis.Wonderlattice;
    const issues = [];
    for (const card of W.rooms) {
      if (card.layout === 'custom') continue;
      document.getElementById('scene-status').textContent = '';
      await W.app.open(card.id);
      const room = W.stage.current;
      const settings = W.app.snapshot();
      for (const [key, value] of Object.entries(settings)) {
        if (
          typeof value === 'boolean' ||
          key in (room.ranges ?? {}) ||
          key in (room.extraSettings?.() ?? {}) ||
          (card.id === 'blocks' && key === 'centres')
        )
          continue;
        issues.push(card.id + '.' + key);
      }
      if (!document.getElementById('scene-status').textContent.trim()) issues.push(card.id + ' lacks an outcome');
    }
    return issues;
  });
  expect(issues).toEqual([]);
});

test('shared views and position lists reject invalid or extra values', async ({ page }) => {
  await page.goto('/#room=blocks&blocks=2&centres=-0.5,-0.45');
  await expectRoom(page, 'blocks');
  const snapshot = () => page.evaluate(() => globalThis.Wonderlattice.app.snapshot());
  expect((await snapshot()).centres).toEqual([-0.5, -0.45]);
  await page.goto('/#room=blocks&centres=-0.3,-0.2,-0.1');
  await expect.poll(snapshot).toMatchObject({ blocks: 3, centres: [-0.3, -0.2, -0.1] });
  await page.goto('/#room=blocks&blocks=2');
  await expect.poll(snapshot).toMatchObject({ blocks: 2 });
  const best = await snapshot();
  for (const invalid of ['0,NaN', '1,', '0,500', '1,2,3']) {
    await page.goto('/?case=' + encodeURIComponent(invalid) + '#room=blocks&blocks=2&centres=' + invalid);
    await expectRoom(page, 'blocks');
    expect(await snapshot()).toEqual(best);
  }
  await page.goto('/#room=ribbon&rx=1&ry=-0.8&spin=false');
  await expectRoom(page, 'ribbon');
  expect(await snapshot()).toMatchObject({ rx: 1, ry: -0.8, spin: false });
  await page.goto('/#room=ribbon&rx=99999&ry=Infinity&spin=false');
  await expect.poll(snapshot).toMatchObject({ rx: -0.5, ry: 0.25, spin: false });
});

test('the first lap, audible beat rate and changing road costs match the picture', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#room=ribbon');
  await expectRoom(page, 'ribbon');
  await page.evaluate(() => {
    const { stage } = globalThis.Wonderlattice;
    stage.current.step(9, stage.settingsFor('ribbon'), stage);
    stage.draw();
  });
  await expect(page.locator('#scene-status')).toContainText('One lap');
  await page.locator('#scene-reset').click();
  await expect(page.locator('#scene-status')).not.toContainText('One lap');
  await openRoom(page, 'waves');
  await page.locator('.scene-preset').nth(1).click();
  await expect(page.locator('#scene-status')).toContainText('4.4 beats/s');
  await openRoom(page, 'traffic');
  const costs = () =>
    page.evaluate(() => {
      const { stage } = globalThis.Wonderlattice;
      const labels = [];
      const original = stage.ctx.fillText;
      stage.ctx.fillText = function (label, ...args) {
        labels.push(label);
        original.call(this, label, ...args);
      };
      stage.draw();
      stage.ctx.fillText = original;
      return labels.filter((label) => /^\d+ min$/.test(label)).sort();
    });
  expect(await costs()).toEqual(['20 min', '20 min', '45 min', '45 min']);
  await page.locator('#scene-action').click();
  expect(await costs()).toEqual(['0 min', '40 min', '40 min', '45 min', '45 min']);
});

for (const lang of ['he', 'ar']) {
  test('shot percentages read left to right in ' + lang, async ({ page }) => {
    await page.goto('/?lang=' + lang + '#room=shots');
    await expectRoom(page, 'shots');
    const positions = await page.locator('#rates-a').evaluate((el) => {
      const text = el.firstChild;
      const start = text.data.indexOf('90%');
      const range = document.createRange();
      return [0, 1, 2].map((i) => {
        range.setStart(text, start + i);
        range.setEnd(text, start + i + 1);
        return range.getBoundingClientRect().x;
      });
    });
    expect(positions[0]).toBeLessThan(positions[1]);
    expect(positions[1]).toBeLessThan(positions[2]);
  });
}
