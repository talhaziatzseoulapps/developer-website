import { cp, rm, writeFile } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });
const origin = process.env.SITE_URL || process.env.CF_PAGES_URL || process.env.URL;
if (origin) {
  const base = new URL(origin).origin;
  const routes = ['', 'privacy-policy/', 'terms-of-service/', 'eula/', 'support/'];
  const urls = routes.map(route => `<url><loc>${base}/${route}</loc></url>`).join('');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
}
console.log('Built static website in dist/');
