const fs = require('fs');
const path = require('path');
const { domain, getCanonicalRoutes, escapeHtml } = require('./routes.cjs');

const today = new Date().toISOString().split('T')[0];
const canonicalRoutes = getCanonicalRoutes();

// Build Sitemap XML with Google Image Sitemap namespace for Google Images discovery
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${canonicalRoutes
  .map((u) => {
    const loc = u.path === '/' ? `${domain}/` : `${domain}${u.path}`;
    const imgLoc = u.image && !u.image.toLowerCase().endsWith('.svg') ? u.image : `${domain}/images/og-image.jpg`;
    const imgTitle = escapeHtml(u.imageTitle || u.title);
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    <image:image>
      <image:loc>${escapeHtml(imgLoc)}</image:loc>
      <image:title>${imgTitle}</image:title>
    </image:image>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

const sitemapPath = path.join(__dirname, '../public/sitemap.xml');
fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
console.log(`Successfully generated public/sitemap.xml with ${canonicalRoutes.length} canonical URLs and image tags.`);

// Build robots.txt
const robotsTxt = `User-agent: *
Allow: /

# Explicit Search & AI Crawler Directives
User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${domain}/sitemap.xml
`;

const robotsPath = path.join(__dirname, '../public/robots.txt');
fs.writeFileSync(robotsPath, robotsTxt, 'utf8');
console.log(`Successfully generated public/robots.txt pointing to ${domain}/sitemap.xml.`);
