const fs = require('fs');
const path = require('path');

// Base URL of your production site
const BASE_URL = 'https://your-domain.com'; // User can replace this later

// We can extract routes from seoConfig
const seoConfigPath = path.join(__dirname, '../src/config/seo.ts');
const seoConfigContent = fs.readFileSync(seoConfigPath, 'utf-8');

const routes = [];
const regex = /'(\/[^']*)':/g;
let match;

while ((match = regex.exec(seoConfigContent)) !== null) {
  routes.push(match[1]);
}

const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${BASE_URL}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

const robotsContent = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;

const publicDir = path.join(__dirname, '../public');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent);
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsContent);

console.log('sitemap.xml and robots.txt generated successfully!');