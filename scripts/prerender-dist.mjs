import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const DIST_DIR = path.resolve('dist');
const SITEMAP_PATH = path.resolve('public/sitemap.xml');

function extractRoutesFromSitemap() {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const matches = [...xml.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)];
  const routes = matches.map((m) => m[1] || '/');
  return [...new Set(routes)];
}

function injectIntoTemplate(template, { appHtml, helmet }) {
  let html = template;

  // Replace default <title> and fallback <meta name="description"> to avoid duplicates
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '');
  html = html.replace(/<meta\s+name="description"[^>]*>/i, '');

  const headInjections = [
    helmet?.title?.toString() || '',
    helmet?.meta?.toString() || '',
    helmet?.link?.toString() || '',
    helmet?.script?.toString() || '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${headInjections}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return html;
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run `npm run build` before prerendering.');
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  const routes = extractRoutesFromSitemap();

  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const { renderRoute } = await vite.ssrLoadModule('/src/entry-prerender.jsx');

    for (const route of routes) {
      const { appHtml, helmet } = renderRoute(route);
      const renderedHtml = injectIntoTemplate(template, { appHtml, helmet });

      const cleanRoute = route === '/' ? '' : route.replace(/^\/|\/$/g, '');
      const outFile = cleanRoute
        ? path.join(DIST_DIR, cleanRoute, 'index.html')
        : path.join(DIST_DIR, 'index.html');

      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, renderedHtml, 'utf8');
    }

    // Generate static 404.html for Apache/cPanel ErrorDocument fallback
    const { appHtml: notFoundHtml, helmet: notFoundHelmet } = renderRoute('/404-not-found');
    const rendered404 = injectIntoTemplate(template, {
      appHtml: notFoundHtml,
      helmet: notFoundHelmet,
    });
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), rendered404, 'utf8');

    console.log(`[prerender] Successfully generated static HTML for ${routes.length} routes + 404.html.`);
  } finally {
    await vite.close();
  }
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
