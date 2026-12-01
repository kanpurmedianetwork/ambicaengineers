const { domain, getCanonicalRoutes } = require('./routes.cjs');

const INDEXNOW_KEY = 'b8e4f9a2c1d74e3b89a5c6d2f1e0a3b7';
const KEY_LOCATION = `${domain}/${INDEXNOW_KEY}.txt`;

async function pingIndexNow() {
  const urlList = getCanonicalRoutes().map((r) => (r.path === '/' ? `${domain}/` : `${domain}${r.path}`));
  const payload = {
    host: 'www.ambicaengineers.in',
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow (Bing / Yandex / DuckDuckGo)...`);

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    console.log(`IndexNow response status: ${res.status} ${res.statusText}`);
    if (!res.ok) {
      const txt = await res.text();
      console.error('IndexNow error body:', txt);
    } else {
      console.log('✓ Successfully notified search engines via IndexNow.');
    }
  } catch (err) {
    console.error('Failed to ping IndexNow:', err.message);
  }
}

pingIndexNow();
