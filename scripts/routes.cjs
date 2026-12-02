const fs = require('fs');
const path = require('path');
const seoConfig = require('../src/infrastructure/data/seoConfig.json');

const domain = seoConfig.domain || 'https://www.ambicaengineers.in';

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Helper to sanitize title so its escaped form is <= 60 chars
function sanitizeTitle(title) {
  if (!title) return 'Ambica Engineers | Hydraulic Components & Spares';
  let t = title.trim();
  if (escapeHtml(t).length <= 60) return t;
  while (escapeHtml(t).length > 60) {
    t = t.slice(0, t.length - 1).trim();
  }
  return t;
}

// Helper to sanitize description so its escaped form is <= 155 chars
function sanitizeDescription(desc) {
  if (!desc) return 'Ambica Engineers: Supplier of hydraulic pumps, valves, motors, European cushion pads, and wood panel machinery since 1982.';
  let d = desc.trim();
  if (escapeHtml(d).length <= 155) return d;
  while (escapeHtml(d).length > 155) {
    const lastSpace = d.lastIndexOf(' ');
    d = (lastSpace > 100 ? d.slice(0, lastSpace) : d.slice(0, d.length - 1)).trim();
  }
  return d;
}

// 1. Static Pages
const staticRoutes = [
  {
    path: '/',
    title: sanitizeTitle(seoConfig.staticPages['/'].title),
    description: sanitizeDescription(seoConfig.staticPages['/'].description),
    image: `${domain}/images/og-image.jpg`,
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about-us',
    title: sanitizeTitle(seoConfig.staticPages['/about-us'].title),
    description: sanitizeDescription(seoConfig.staticPages['/about-us'].description),
    image: `${domain}/images/about/team-facility.webp`,
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/products',
    title: sanitizeTitle(seoConfig.staticPages['/products'].title),
    description: sanitizeDescription(seoConfig.staticPages['/products'].description),
    image: `${domain}/images/og-image.jpg`,
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/brands',
    title: sanitizeTitle(seoConfig.staticPages['/brands'].title),
    description: sanitizeDescription(seoConfig.staticPages['/brands'].description),
    image: `${domain}/images/og-image.jpg`,
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/solutions/wood-panel',
    title: sanitizeTitle(seoConfig.staticPages['/solutions/wood-panel'].title),
    description: sanitizeDescription(seoConfig.staticPages['/solutions/wood-panel'].description),
    image: `${domain}/images/products/cushion-pad-silicon-copper.webp`,
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/events',
    title: sanitizeTitle(seoConfig.staticPages['/events'].title),
    description: sanitizeDescription(seoConfig.staticPages['/events'].description),
    image: `${domain}/images/events/indiawood_2026_01.webp`,
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/blogs',
    title: sanitizeTitle(seoConfig.staticPages['/blogs'].title),
    description: sanitizeDescription(seoConfig.staticPages['/blogs'].description),
    image: `${domain}/images/og-image.jpg`,
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/contact',
    title: sanitizeTitle(seoConfig.staticPages['/contact'].title),
    description: sanitizeDescription(seoConfig.staticPages['/contact'].description),
    image: `${domain}/images/og-image.jpg`,
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/privacy-policy',
    title: sanitizeTitle(seoConfig.staticPages['/privacy-policy'].title),
    description: sanitizeDescription(seoConfig.staticPages['/privacy-policy'].description),
    image: `${domain}/images/og-image.jpg`,
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    path: '/404',
    title: 'Page Not Found (404) | Ambica Engineers',
    description: 'The page you requested does not exist or has been moved. Explore our hydraulic components catalog or contact Ambica Engineers.',
    image: `${domain}/images/og-image.jpg`,
    priority: '0.1',
    changefreq: 'yearly',
    is404: true,
  },
];

// 1b. Dedicated Indexable Category Landing Pages
const categoryRoutes = (seoConfig.categories || []).map((cat) => ({
  path: cat.path,
  title: sanitizeTitle(cat.title),
  description: sanitizeDescription(cat.description),
  image: cat.image.startsWith('http') ? cat.image : `${domain}${cat.image}`,
  priority: cat.priority || '0.9',
  changefreq: cat.changefreq || 'weekly',
}));

// 2. Brand Pages
const brandSeoMap = {
  rexroth: {
    title: 'Bosch Rexroth Hydraulics | Ambica Engineers',
    description: 'Genuine Bosch Rexroth axial piston pumps, bent-axis motors, and proportional valves. Certified sourcing partner in India with immediate dispatch.',
  },
  polyhydron: {
    title: 'Polyhydron Pumps & Valves | Ambica Engineers',
    description: 'Direct stockist for Polyhydron radial piston pumps, check valves, and cartridge logic systems. High-pressure hydraulic spares in India.',
  },
  nachi: {
    title: 'Nachi Hydraulic Pumps & Valves | Ambica Engineers',
    description: 'Nachi Fujikoshi precision variable displacement piston pumps, wet-type solenoid valves, and modular valves in India with complete technical support.',
  },
  huade: {
    title: 'Huade Hydraulic Pumps & Valves | Ambica Engineers',
    description: 'Authorized importer and stockist for Huade hydraulic pumps and directional control valves manufactured under licensed German precision technology.',
  },
  voith: {
    title: 'Voith High-Pressure Pumps | Ambica Engineers',
    description: 'Voith Turbo internal gear high-pressure hydraulic pumps with ultra-low noise emissions and superior volumetric efficiency for industrial presses.',
  },
  veljan: {
    title: 'Veljan Vane Pumps & Spares | Ambica Engineers',
    description: 'Direct stockist for Veljan and Sarva high-performance industrial vane pumps and replacement cartridges with rapid factory dispatch across India.',
  },
};

const brandsDataFile = path.join(__dirname, '../src/infrastructure/data/brands.data.ts');
const brandsContent = fs.readFileSync(brandsDataFile, 'utf8');
const brandIdRegex = /id:\s*['"]([^'"]+)['"]/g;
const brandIds = [];
let bMatch;
while ((bMatch = brandIdRegex.exec(brandsContent)) !== null) {
  if (!brandIds.includes(bMatch[1])) {
    brandIds.push(bMatch[1]);
  }
}

const brandRoutes = brandIds.map((id) => {
  const meta = brandSeoMap[id] || {
    title: `${id.toUpperCase()} Hydraulics | Ambica Engineers`,
    description: `Genuine ${id} components, hydraulic systems, and spare parts in India.`,
  };
  return {
    path: `/brands/${id}`,
    title: sanitizeTitle(meta.title),
    description: sanitizeDescription(meta.description),
    image: `${domain}/images/og-image.jpg`,
    priority: '0.8',
    changefreq: 'monthly',
  };
});

// 3. Product Pages
const productsDataFile = path.join(__dirname, '../src/infrastructure/data/products.data.ts');
const productsContent = fs.readFileSync(productsDataFile, 'utf8');

// Parse products accurately
const productBlocks = productsContent.split(/id:\s*['"]prod-/);
const productRoutes = [];

productBlocks.slice(1).forEach((block) => {
  const slugMatch = block.match(/slug:\s*['"]([^'"]+)['"]/);
  const nameMatch = block.match(/name:\s*['"]([^'"]+)['"]/);
  const brandMatch = block.match(/brand:\s*['"]([^'"]+)['"]/);
  const seriesMatch = block.match(/series:\s*['"]([^'"]+)['"]/);
  const shortDescMatch = block.match(/shortDescription:\s*['"]([^'"]+)['"]/);
  const imageMatch = block.match(/imageUrl:\s*['"]([^'"]+)['"]/);

  if (slugMatch) {
    const slug = slugMatch[1];
    const name = nameMatch ? nameMatch[1] : slug;
    const brand = brandMatch ? brandMatch[1].toUpperCase() : 'HYDRAULIC';
    const series = seriesMatch ? seriesMatch[1] : '';
    const shortDesc = shortDescMatch ? shortDescMatch[1] : '';
    const rawImg = imageMatch ? (imageMatch[1].startsWith('http') ? imageMatch[1] : `${domain}${imageMatch[1]}`) : `${domain}/images/og-image.jpg`;
    const img = rawImg.toLowerCase().endsWith('.svg') ? `${domain}/images/og-image.jpg` : rawImg;

    const seoOverride = seoConfig.products && seoConfig.products[slug];

    // Title <= 60 chars (checking escaped length)
    let title;
    if (seoOverride && seoOverride.title) {
      title = sanitizeTitle(seoOverride.title);
    } else {
      title = `${name} | Ambica Engineers`;
      if (escapeHtml(title).length > 60) {
        const compactTitle = `${brand} ${series || name} | Ambica Engineers`;
        title = escapeHtml(compactTitle).length <= 60 ? compactTitle : title;
      }
      title = sanitizeTitle(title);
    }

    // Description <= 155 chars
    let desc;
    if (seoOverride && seoOverride.description) {
      desc = sanitizeDescription(seoOverride.description);
    } else {
      desc = shortDesc
        ? `${shortDesc} In stock at Ambica Engineers with immediate dispatch.`
        : `${name} (${series}) from ${brand}. Genuine industrial supply with technical support across India.`;
      desc = sanitizeDescription(desc);
    }

    productRoutes.push({
      path: `/products/${slug}`,
      title: title,
      description: desc,
      image: img,
      imageTitle: name,
      priority: '0.8',
      changefreq: 'weekly',
    });
  }
});

// 4. Technical Blog Articles
const featuredBlogsFile = path.join(__dirname, '../src/infrastructure/data/featuredBlogsMeta.ts');
const blogsDataFile = path.join(__dirname, '../src/infrastructure/data/blogs.data.ts');
const blogsContent =
  (fs.existsSync(featuredBlogsFile) ? fs.readFileSync(featuredBlogsFile, 'utf8') + '\n' : '') +
  fs.readFileSync(blogsDataFile, 'utf8');

const blogBlocks = blogsContent.split(/id:\s*['"]blog-/);
const blogRoutes = [];

blogBlocks.slice(1).forEach((block) => {
  const slugMatch = block.match(/slug:\s*['"]([^'"]+)['"]/);
  const titleMatch = block.match(/metaTitle:\s*['"]([^'"]+)['"]/);
  const descMatch = block.match(/metaDescription:\s*['"]([^'"]+)['"]/);
  const imgMatch = block.match(/featuredImage:\s*['"]([^'"]+)['"]/);

  if (slugMatch) {
    const slug = slugMatch[1];
    const title = titleMatch ? titleMatch[1] : 'Technical Guide | Ambica Engineers';
    const desc = descMatch ? descMatch[1] : '';
    const rawImg = imgMatch ? (imgMatch[1].startsWith('http') ? imgMatch[1] : `${domain}${imgMatch[1]}`) : `${domain}/images/og-image.jpg`;

    blogRoutes.push({
      path: `/blogs/${slug}`,
      title: sanitizeTitle(title),
      description: sanitizeDescription(desc),
      image: rawImg,
      priority: '0.8',
      changefreq: 'weekly',
    });
  }
});

const allRoutes = [...staticRoutes, ...categoryRoutes, ...brandRoutes, ...productRoutes, ...blogRoutes];

function getCanonicalRoutes() {
  return allRoutes.filter((r) => !r.is404);
}

module.exports = {
  domain,
  allRoutes,
  getCanonicalRoutes,
  staticRoutes,
  categoryRoutes,
  brandRoutes,
  productRoutes,
  blogRoutes,
  sanitizeTitle,
  sanitizeDescription,
  escapeHtml,
};
