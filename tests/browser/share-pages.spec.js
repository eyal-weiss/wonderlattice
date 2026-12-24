import { test, expect, ROOMS, PUBLISHED, expectRoom } from './helpers.js';

// The rooms with a full page of their own in English and Spanish (those with a `concept` in their words).
const REFERENCE = [
  ...['traffic', 'shots', 'hotel', 'ribbon', 'galton', 'cheaters', 'weather', 'secret', 'handshakes', 'chaos'],
  ...['stopping', 'treasure', 'matching', 'arch', 'stairs'],
];

// Each room has a share page (/room/<id>/) with its own link preview, made by the build. Only the built
// site (SERVE_DIR=dist, as in CI) has them.
test.beforeEach(() => test.skip(process.env.SERVE_DIR !== 'dist', 'share pages are made by the build'));

test('every room has a share page with its own title, description and picture', async ({ request }) => {
  for (const room of Object.keys(ROOMS)) {
    const html = await (await request.get(`/room/${room}/`)).text();
    expect(html, room).toContain(`data-room="${room}"`);
    expect(html, room).toMatch(/<meta property="og:title" content="[^"]+"/);
    expect(html, room).toMatch(/<meta property="og:description" content="[^"]+"/);
    const image = html.match(/<meta property="og:image" content="https:\/\/wonderlattice\.com(\/[^"]+)"/)?.[1];
    expect(image, room).toBeTruthy();
    expect((await request.get(image)).status(), `${room} ${image}`).toBe(200);
  }
});

test('a share page forwards to its room, keeping shared settings and the language', async ({ page }) => {
  await page.goto('/room/dice/#room=dice&set=1');
  await expectRoom(page, 'dice');
  await expect(page).toHaveURL(/\/#room=dice&set=1$/);
  await expect(page.locator('#dice-set')).toHaveValue('1');

  await page.goto('/room/plane/');
  await expectRoom(page, 'plane');
  await expect(page).toHaveURL(/\/#room=plane$/);

  await page.goto('/room/fingerprint/?lang=he');
  await expectRoom(page, 'fingerprint');
  await expect(page).toHaveURL(/\/\?lang=he#room=fingerprint$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'he');
});

test('search engines get robots.txt and a sitemap of the published rooms', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.headers()['content-type']).toContain('text/plain');
  expect(await robots.text()).toContain('Sitemap: https://wonderlattice.com/sitemap.xml');

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.headers()['content-type']).toContain('application/xml');
  const xml = await sitemap.text();
  expect(xml).toMatch(
    /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/,
  );
  const listed = [...xml.matchAll(/<loc>https:\/\/wonderlattice\.com(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  // The home page, then every room on the map, and no room that is still waiting for translations.
  expect(listed).toEqual([
    '/',
    ...PUBLISHED.map((id) => `/room/${id}/`),
    ...PUBLISHED.filter((id) => REFERENCE.includes(id)).map((id) => `/es/room/${id}/`),
  ]);
  for (const path of listed) expect((await request.get(path)).status(), path).toBe(200);
});

test('each language has its own home page for search engines', async ({ request, page }) => {
  const site = 'https://wonderlattice.com/';
  const canonical = page.locator('link[rel="canonical"]');
  const expectCanonical = async (path, address) => {
    await page.goto(path);
    await expect(canonical, path).toHaveCount(1);
    await expect(canonical, path).toHaveAttribute('href', address);
  };
  // One file answers for every language: it lists them all, and leaves the canonical address to the page's script.
  const html = await (await request.get('/')).text();
  expect(html).not.toContain('rel="canonical"');
  const listed = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [
    m[1],
    m[2],
  ]);

  await expectCanonical('/', site);
  const codes = await page.evaluate(() => Object.keys(globalThis.Wonderlattice.languageFiles));
  expect(codes).toContain('es');
  expect(listed).toEqual([['en', site], ...codes.map((code) => [code, `${site}?lang=${code}`]), ['x-default', site]]);
  for (const code of codes) await expectCanonical(`/?lang=${code}`, `${site}?lang=${code}`);
  for (const path of ['/?lang=en', '/?lang=xx']) await expectCanonical(path, site);
  // A room's reference page keeps the address it was built with.
  await expectCanonical('/es/room/traffic/', `${site}es/room/traffic/`);
  // A remembered language changes the words, not the address.
  await page.evaluate(() => localStorage.setItem('wonderlattice.lang', 'he'));
  await expectCanonical('/', site);
  await expect(page.locator('html')).toHaveAttribute('lang', 'he');
});

for (const id of REFERENCE)
  test(`the reference page of ${id} has readable sources before scripting and opens in place`, async ({
    request,
    page,
  }) => {
    for (const lang of ['en', 'es']) {
      const path = (lang === 'es' ? '/es' : '') + '/room/' + id + '/';
      const html = await (await request.get(path)).text();
      expect(html).toContain('hreflang="es"');
      expect(html).toContain('<details><summary>');
      expect(html).not.toContain('http-equiv="refresh"');
      await page.goto(path);
      await expectRoom(page, id);
      await expect(page.locator('#reference')).toBeVisible();
      const related = page.locator('#reference > p a');
      const destinations = await page.evaluate((id) => globalThis.Wonderlattice.related(id).map((link) => link.to), id);
      expect(destinations.length).toBeGreaterThanOrEqual(2);
      await expect(related).toHaveCount(destinations.length);
      for (const [i, to] of destinations.entries()) {
        const place = lang === 'es' && REFERENCE.includes(to) ? '/es/room/' : '/room/';
        await expect(related.nth(i)).toHaveAttribute('href', `${place}${to}/?lang=${lang}`);
        await expect(related.nth(i)).toHaveText(
          await page.evaluate((id) => globalThis.Wonderlattice.room(id).name, to),
        );
      }
      await expect(page.locator('#reference details a').first()).toHaveAttribute('href', /^https:/);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('#scene-status')).not.toBeEmpty();
    }
  });

test('leaving a reference page and coming back, and opening it in another language', async ({ page }) => {
  await page.goto('/es/room/galton/');
  await expectRoom(page, 'galton');
  await page.locator('#room-home').click();
  await expectRoom(page, 'home');
  await page.goBack();
  await expectRoom(page, 'galton');
  await page.goto('/room/traffic/?lang=he#room=traffic&demand=2000&shortcut=true');
  await expect(page.locator('html')).toHaveAttribute('lang', 'he');
  await expect(page.locator('#c-demand')).toHaveValue('2000');
  await expect(page.locator('#reference')).toBeHidden();
});

test('a language-free link uses the recipient’s choice and Back and Forward follow nested pages', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('wonderlattice.lang', 'he'));
  await page.goto('/room/traffic/#room=traffic&demand=2500');
  await expect(page.locator('html')).toHaveAttribute('lang', 'he');
  await expect(page.locator('#reference')).toBeHidden();
  await expect(page.locator('#c-demand')).toHaveValue('2500');
  await page.locator('#room-home').click();
  await expectRoom(page, 'home');
  await page.goBack();
  await expectRoom(page, 'traffic');
  await page.goForward();
  await expectRoom(page, 'home');
  await page.goto('/es/room/traffic/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.locator('#room-next').click();
  await expectRoom(page, 'flock');
  await page.goBack();
  await expectRoom(page, 'traffic');
  await expect(page.locator('#reference')).toBeVisible();
  await page.goForward();
  await expectRoom(page, 'flock');
  await expect(page.locator('#reference')).toBeHidden();
});

test('an interrupted initial download offers the map and retries successfully', async ({ page }) => {
  page.expectErrors(/^Failed to load resource/);
  await page.route('**/traffic/model.js*', (route) => route.abort(), { times: 1 });
  await page.goto('/es/room/traffic/');
  await expect(page.locator('#toast')).not.toBeEmpty();
  await expect(page.locator('#home')).toBeVisible();
  await expect(page.locator('#reference')).toBeHidden();
  await page.locator('#card-traffic').click();
  await expectRoom(page, 'traffic');
  await expect(page.locator('#reference')).toBeVisible();
});
