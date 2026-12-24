import { test, expect } from './helpers.js';

const examples = {
  flock: 'orchestra',
  motion: 'emblem',
  loom: 'signature',
  rhythm: 'duet',
  traffic: 'neighbors',
  dice: 'reversal',
  tiles: 'crowd',
  cake: 'handoff',
  waves: 'signature',
  dragon: 'dance',
  fireflies: 'rebel',
  arch: 'doorway',
  sunflower: 'brooch',
  cube: 'dance',
  maps: 'postcard',
  matching: 'plot',
  stairs: 'ghost',
  blocks: 'skyline',
  galton: 'dunes',
  storm: 'postage',
  ribbon: 'trail',
  heart: 'duet',
  flavours: 'supper',
  wheels: 'cargo',
  plane: 'kite',
  treasure: 'museum',
  billiards: 'lace',
  handshakes: 'relay',
  julia: 'coast',
  voltage: 'festival',
  floor: 'rug',
  shower: 'echo',
  truss: 'parade',
  weather: 'twins',
  chaos: 'window',
  hotel: 'bell',
  fingerprint: 'meet',
  needles: 'ring',
  shots: 'headline',
  globe: 'dance',
  beam: 'creature',
  pools: 'fingers',
  cheaters: 'monogram',
  gasket: 'house',
  sudoku: 'fork',
  rollers: 'vehicle',
  phases: 'balance',
  sample: 'headline',
  secret: 'potion',
  stopping: 'treasure',
  regress: 'nonsense',
  parrondo: 'spell',
  compress: 'ghost',
};
const rooms = Object.keys(examples);

test('draw a full round before repeating, look back, and switch to the next room’s ideas', async ({ page }) => {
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
  await page.goto('/#room=globe');
  await expect(page.locator('body')).toHaveAttribute('data-room', 'globe');
  await expect(page.locator('#invitation')).toBeVisible();
  await expect(page.locator('#invite-previous')).toBeDisabled();
  const globeIdeas = await page.evaluate(() =>
    Object.values(window.Wonderlattice.text('globe').invitations).map((idea) => idea[0]),
  );
  expect(globeIdeas).toContain(await read());
});

test('idea links and trail entries preserve the choice and settings, never private prompt edits', async ({ page }) => {
  await page.goto('/?lang=en#room=traffic&idea=gate&demand=3700');
  await page.locator('#invite-explore').click();
  await expect(page.locator('#invite-question')).toContainText('clock');
  await page.locator('#invite-ai').click();
  const box = page.locator('#invite-prompt');
  await expect(page.locator('#invite-settings')).toContainText('3,700');
  await box.fill('my private edit');
  await page.locator('#invite-include').uncheck();
  await expect(page.locator('#invite-settings')).toBeHidden();
  await page.locator('#invite-copy').click();
  await expect.poll(() => page.evaluate(() => window.__clipboard.at(-1))).toBe('my private edit');
  await page.locator('#invite-share').click();
  const link = await page.evaluate(() => window.__clipboard.at(-1));
  expect(link).toContain('idea=gate');
  expect(link).toContain('demand=3700');
  expect(link).not.toContain('private');
  await page.locator('#invite-keep').click();
  await expect(page.locator('#trail-note')).toHaveValue('');
  await expect(page.locator('#trail-note')).toHaveAttribute(
    'placeholder',
    await page.locator('#invite-choice').innerText(),
  );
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

for (const lang of ['en', 'he', 'ar', 'es', 'fr', 'pt']) {
  test('six creative choices per room at phone width in ' + lang, async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 360, height: 760 });
    for (const room of rooms) {
      await page.goto('/?lang=' + lang + '#room=' + room);
      await expect(page.locator('body')).toHaveAttribute('data-room', room);
      const questions = await page.evaluate(() => {
        const cards = [];
        for (let i = 0; i < 6; i++) {
          if (i) document.getElementById('invite-another').click();
          document.getElementById('invite-explore').click();
          const text = (id) => document.getElementById(id).innerText;
          const choice = text('invite-choice');
          const card = document.getElementById('invitation');
          const W = window.Wonderlattice;
          const id = document.body.dataset.room;
          const words = W.text(id);
          const draft = document.getElementById('invite-prompt').value;
          const url =
            'https://wonderlattice.com/room/' + id + '/?lang=' + W.lang + '#room=' + id + '&idea=' + W.invitations.key;
          if (
            !choice.includes('____') ||
            !draft.includes(choice) ||
            !draft.includes(words.name) ||
            !words.invitationContext ||
            !draft.includes(words.invitationContext) ||
            !draft.endsWith(url) ||
            !text('invite-action') ||
            card.scrollWidth > card.clientWidth + 1 ||
            document.documentElement.scrollWidth > innerWidth + 1
          )
            throw new Error('Broken invitation in ' + document.body.dataset.room);
          cards.push(text('invite-question'));
        }
        return cards;
      });
      expect(new Set(questions).size).toBe(6);
    }
  });
  test('the prompt keeps edits and copies live settings in ' + lang, async ({ page }) => {
    await page.goto('/?lang=' + lang + '#room=traffic&idea=sign&demand=4000');
    await page.locator('#invite-explore').click();
    await page.locator('#invite-ai').click();
    const box = page.locator('#invite-prompt');
    const preview = page.locator('#invite-settings');
    await expect(preview).toContainText('65');
    await box.fill('my street');
    await page.locator('#c-demand').press('Home');
    await expect(preview).toContainText('50');
    await page.locator('#invite-explore').click();
    await page.locator('#invite-explore').click();
    await page.locator('#invite-ai').click();
    await expect(box).toHaveValue('my street');
    await page.locator('#invite-copy').click();
    const text = await preview.textContent();
    expect(text).not.toContain('65');
    expect(await page.evaluate(() => window.__clipboard.at(-1))).toBe('my street\n\n' + text);
  });
}

// Keep the phone checks short as more rooms gain invitations.
for (let start = 0; start < rooms.length; start += 12) {
  const group = rooms.slice(start, start + 12);
  test('instructions stay with the drawing and can be dismissed on a phone, from ' + group[0], async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 785 });
    for (const id of group) {
      const key = examples[id];
      await page.goto('/#room=' + id + '&idea=' + key);
      await expect(page.locator('body')).toHaveAttribute('data-room', id);
      await page.locator('#invite-explore').press('Enter');
      await expect(page.locator('dialog[open]')).toHaveCount(0);
      await expect(page.locator('#invite-choice')).toBeVisible();
      await expect(page.locator('#invite-prompt')).toBeHidden();
      await page.locator('#invite-try').press('Enter');
      await expect(page.locator('#invite-reminder')).toBeFocused();
      await expect(page.locator('#invite-reminder')).toBeInViewport();
      await expect(page.locator('main:visible .drawing canvas')).toBeInViewport();
      await page.locator('#invite-close').click();
      await expect(page.locator('#invite-guide')).toBeHidden();
      await expect(page.locator('#invite-activity')).toBeVisible();
    }
  });
}

test('paper activities stay in place and a draft lasts through a second draw', async ({ page }) => {
  await page.goto('/#room=flock&idea=chorus');
  await page.locator('#invite-explore').click();
  await expect(page.locator('#invite-try')).toBeHidden();
  await page.locator('#invite-ai').click();
  await page.locator('#invite-prompt').fill('my signal');
  await page.locator('#invite-another').click();
  await page.locator('#invite-previous').click();
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  await expect(page.locator('#invite-prompt')).toHaveValue('my signal');
});

test('a suggested setup does not replace the actual settings', async ({ page }) => {
  await page.goto('/#room=dice&idea=reversal&set=1');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  await expect(page.locator('#invite-prompt')).toHaveValue(/Grime/);
  await expect(page.locator('#invite-settings')).toContainText('Efron');
  await page.goto('/#room=rhythm&idea=knock&beats=0');
  await expect(page.locator('body')).toHaveAttribute('data-room', 'rhythm');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  await expect(page.locator('#invite-prompt')).toHaveValue(/three beats/);
  await expect(page.locator('#invite-settings')).toContainText('0 beats');
});

test('a shared invitation survives a language change and gives way to a new idea', async ({ page }) => {
  await page.goto('/?lang=en#room=motion&idea=sky&k=-3&r=30&p=0&ink=1');
  await expect(page.locator('#invite-question')).toContainText('constellation');
  await page.locator('#language').selectOption('he');
  await expect(page.locator('html')).toHaveAttribute('lang', 'he');
  await expect(page.locator('#invite-question')).toContainText('כוכבים');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  await expect(page.locator('#invite-settings')).toContainText('30');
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

test('switching the wave view refreshes settings without erasing the choice', async ({ page }) => {
  await page.goto('/?lang=en#room=waves&idea=signature');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  await page.locator('#invite-prompt').fill('my silent mark');
  const preview = page.locator('#invite-settings');
  await expect(preview).toContainText('Adding waves');
  await page.locator('#view-portrait').click();
  await expect(preview).toContainText('Circle portrait');
  await page.locator('#invite-copy').click();
  expect(await page.evaluate(() => window.__clipboard.at(-1))).toBe(
    'my silent mark\n\n' + (await preview.textContent()),
  );
});

test('moving the top block updates the overhang in the prompt settings', async ({ page }) => {
  await page.goto('/?lang=en#room=blocks&idea=skyline');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  const preview = page.locator('#invite-settings');
  await expect(preview).toBeVisible();
  const before = await preview.innerText();
  await page.locator('#scene-canvas').press('ArrowRight');
  await expect(preview).not.toHaveText(before);
});

test('settings follow the selected Galton experiment without changing the visitor’s text', async ({ page }) => {
  await page.goto('/?lang=en#room=galton&idea=sled');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  const preview = page.locator('#invite-settings');
  await expect(preview).toContainText('Rows of pegs');
  await page.locator('#invite-prompt').fill('a moonlit hill');
  await page.locator('#scene-controls [data-view="1"]').click();
  await expect(preview).toContainText('Throws in each average');
  await page.locator('#scene-controls [data-view="2"]').click();
  await expect(preview).toContainText('Spins in each average');
  await expect(preview).not.toContainText('Rows of pegs');
  await expect(page.locator('#invite-prompt')).toHaveValue('a moonlit hill');
});

test('moving the Julia seed updates the prompt settings and preserves an edit', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?lang=en#room=julia&idea=coast');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  const preview = page.locator('#invite-settings');
  await expect(preview).toContainText('0.745');
  const draft = page.locator('#invite-prompt');
  await draft.fill('two editions');
  await page.locator('#c-cy').press('ArrowUp');
  await expect(preview).toContainText('0.746');
  await expect(draft).toHaveValue('two editions');
});

test('changing the floor tool refreshes the prompt without replacing an edit', async ({ page }) => {
  await page.goto('/?lang=en#room=floor&idea=rug');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  const preview = page.locator('#invite-settings');
  await expect(preview).toContainText('Lay dominoes');
  const draft = page.locator('#invite-prompt');
  await draft.fill('a secret view');
  await page.locator('#scene-controls [data-mode="1"]').click();
  await expect(preview).toContainText('Remove squares');
  await expect(draft).toHaveValue('a secret view');
});

test('a copied prompt explains the experiment and links only to the activity', async ({ page }) => {
  await page.goto('/?lang=en#room=chaos&idea=window&jump=65');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  await page.locator('#invite-include').uncheck();
  await page.locator('#invite-copy').click();
  const copied = await page.evaluate(() => window.__clipboard.at(-1));
  expect(copied).toContain('“Random jumps, perfect triangle” on wonderlattice.com');
  expect(copied).toContain('halfway toward a randomly chosen corner');
  expect(copied).toContain('Outside my tiny triangular window is ____');
  const url = 'https://wonderlattice.com/room/chaos/?lang=en#room=chaos&idea=window';
  expect(copied.endsWith(url)).toBe(true);
  expect(copied).not.toContain('65');
  await page.locator('#invite-prompt').fill(copied.replace(url, '').trim());
  await page.locator('#invite-copy').click();
  expect(await page.evaluate(() => window.__clipboard.at(-1))).not.toContain('https://');
});

test('changing the fingerprint look refreshes the settings without touching the draft', async ({ page }) => {
  await page.goto('/?lang=en#room=fingerprint&idea=meet');
  await page.locator('#invite-explore').click();
  await page.locator('#invite-ai').click();
  await page.locator('#invite-prompt').fill('a seam for my city');
  await page.locator('#scene-controls [data-select="look"]').selectOption('2');
  await expect(page.locator('#invite-settings')).toContainText('Night glow');
  await expect(page.locator('#invite-prompt')).toHaveValue('a seam for my city');
});
