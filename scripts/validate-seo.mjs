import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml');
const ROBOTS_PATH = path.join(DIST_DIR, 'robots.txt');

function assert(condition, message) {
  if (!condition) {
    throw new Error(`[validate-seo] FAIL: ${message}`);
  }
}

function run() {
  assert(fs.existsSync(SITEMAP_PATH), 'dist/sitemap.xml is missing.');
  assert(fs.existsSync(ROBOTS_PATH), 'dist/robots.txt is missing.');

  const sitemap = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const robots = fs.readFileSync(ROBOTS_PATH, 'utf8');

  assert(!sitemap.includes('localhost'), 'dist/sitemap.xml contains localhost.');
  assert(!sitemap.includes('/admin'), 'dist/sitemap.xml must not include /admin.');
  assert(
    robots.includes('Sitemap: https://sunmargindia.com/sitemap.xml'),
    'dist/robots.txt missing canonical Sitemap URL.'
  );

  const locs = [...sitemap.matchAll(/<loc>https:\/\/sunmargindia\.com([^<]*)<\/loc>/g)].map(
    (m) => m[1] || '/'
  );
  assert(locs.length >= 60, `Expected >= 60 canonical URLs in sitemap, found ${locs.length}.`);

  const titles = new Set();
  let jsonLdCount = 0;

  for (const route of locs) {
    const clean = route === '/' ? '' : route.replace(/^\/|\/$/g, '');
    const htmlPath = clean ? path.join(DIST_DIR, clean, 'index.html') : path.join(DIST_DIR, 'index.html');
    assert(fs.existsSync(htmlPath), `Prerendered HTML missing for route: ${route}`);

    const html = fs.readFileSync(htmlPath, 'utf8');
    assert(!html.includes('http://localhost'), `localhost found in HTML for ${route}`);

    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    assert(titleMatch && titleMatch[1].trim().length > 5, `Missing <title> for ${route}`);
    titles.add(titleMatch[1].trim());

    assert(/<meta[^>]+name="description"[^>]+content="[^"]{20,}"/i.test(html), `Missing/short meta description for ${route}`);
    assert(/<link[^>]+rel="canonical"[^>]+href="https:\/\/sunmargindia\.com[^"]*"/i.test(html), `Missing canonical link for ${route}`);
    assert(/<h1[^>]*>[\s\S]+?<\/h1>/i.test(html), `Missing <h1> content in prerendered HTML for ${route}`);

    const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    for (const s of schemas) {
      JSON.parse(s[1]);
      jsonLdCount += 1;
    }
  }

  // Verify 404.html has noindex
  const html404 = fs.readFileSync(path.join(DIST_DIR, '404.html'), 'utf8');
  assert(html404.includes('noindex, nofollow'), 'dist/404.html must include noindex, nofollow.');

  console.log(
    `[validate-seo] PASS: Verified ${locs.length} prerendered routes, ${titles.size} unique titles, ${jsonLdCount} valid JSON-LD blocks, sitemap.xml, robots.txt, and 404.html.`
  );
}

run();
