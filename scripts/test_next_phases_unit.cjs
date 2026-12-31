/** Next-phases unit tests: image helper, price filter, analytics, config flags. */
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
const cache = new Map();
function loadModule(filePath) {
  const normalized = path.resolve(filePath);
  if (cache.has(normalized)) return cache.get(normalized);
  const code = fs.readFileSync(normalized, 'utf8');
  const transformed = esbuild.transformSync(code, {
    loader: normalized.endsWith('.tsx') ? 'tsx' : 'ts',
    format: 'cjs', target: 'node18', jsx: 'transform',
  });
  const mod = { exports: {} };
  const req = (r) => {
    if (r.startsWith('.')) {
      const resolved = path.resolve(path.dirname(normalized), r);
      for (const ext of ['', '.ts', '.tsx', '.js', '.json']) {
        const c = resolved + ext;
        if (fs.existsSync(c) && !fs.statSync(c).isDirectory()) {
          return c.endsWith('.json') ? JSON.parse(fs.readFileSync(c, 'utf8')) : loadModule(c);
        }
      }
    }
    return require(r);
  };
  new Function('module', 'exports', 'require', transformed.code)(mod, mod.exports, req);
  cache.set(normalized, mod.exports);
  return mod.exports;
}
let passed = 0, total = 0;
function assert(cond, msg) {
  total++;
  if (cond) { passed++; console.log(`  [PASS] ${msg}`); }
  else { console.error(`  [FAIL] ${msg}`); process.exitCode = 1; }
}
const { isShopifyCdnUrl, shopifyImageAtWidth, shopifySrcSet } = loadModule('src/utils/images.ts');
const shopify = 'https://cdn.shopify.com/s/files/1/1463/0170/products/X_01.jpg?v=123';
assert(isShopifyCdnUrl(shopify) === true, 'shopify CDN detected');
assert(isShopifyCdnUrl('/assets/local.jpg') === false, 'local URL not shopify');
assert(shopifyImageAtWidth(shopify, 640).includes('width=640') && shopifyImageAtWidth(shopify, 640).includes('v=123'), 'width param added, v preserved');
assert(shopifyImageAtWidth('/assets/local.jpg', 640) === '/assets/local.jpg', 'local URL unchanged');
assert(shopifyImageAtWidth(shopify, 0) === shopify, 'invalid width unchanged');
const ss = shopifySrcSet(shopify, [800, 320, 320]);
assert(ss && ss.includes('320w') && ss.includes('800w') && ss.indexOf('320w') < ss.indexOf('800w'), 'srcset deduped and sorted');
assert(shopifySrcSet('/assets/local.jpg') === undefined, 'no srcset for local URL');
const fu = loadModule('src/utils/filterUtils.ts');
const { PRODUCTS } = loadModule('src/data/mockData.ts');
const cfg = loadModule('src/config.ts');
assert(cfg.SHOW_RATINGS === false && cfg.SHOW_STOCK_STATES === false, 'dummy ratings/stock flags default off');
const cheap = PRODUCTS.filter(p => fu.productMatchesFilters(p, { ...fu.DEFAULT_FILTER_STATE, priceRanges: ['under-5000'] }));
assert(cheap.length > 0 && cheap.every(p => (p.minPrice || p.price) < 5000), 'price filter under-5000 only matches entry price < 5000');
const parsed = fu.parseUrlFilters('?price=5000-10000,under-5000&price=bogus');
assert(JSON.stringify(parsed.priceRanges) === JSON.stringify(['under-5000', '5000-10000']), 'price URL parse validates + canonical order');
const ser = fu.serializeUrlFilters({ ...fu.DEFAULT_FILTER_STATE, priceRanges: ['over-40000'] }, '?utm=x');
assert(ser.includes('price=over-40000') && ser.includes('utm=x'), 'price URL serialize preserves unrelated params');
const counts = fu.computeFacetCounts(PRODUCTS, { ...fu.DEFAULT_FILTER_STATE, priceRanges: ['under-5000'] });
const totalPriceCounts = Object.values(counts.priceRanges).reduce((a, b) => a + b, 0);
assert(totalPriceCounts === PRODUCTS.length, 'disjunctive price counts sum to catalogue size');
assert(fu.getActiveFilterCount({ ...fu.DEFAULT_FILTER_STATE, priceRanges: ['under-5000'] }) === 1, 'price counts as active filter');
const { trackEvent } = loadModule('src/utils/analytics.ts');
global.window = { dataLayer: [] };
trackEvent('add_suite_to_bag', { layers: 3, value: 123 });
assert(global.window.dataLayer[0].event === 'add_suite_to_bag' && global.window.dataLayer[0].value === 123, 'analytics pushes to dataLayer');
delete global.window;
let threw = false;
try { trackEvent('view_cart', {}); } catch { threw = true; }
assert(!threw, 'analytics no-op without window/dataLayer');

const pu = loadModule('src/utils/productUrl.ts');
const sample = PRODUCTS[0];
assert(pu.findProductBySlug(PRODUCTS, sample.id) === sample, 'exact product slug resolves');
assert(pu.findProductBySlug(PRODUCTS, 'linen') === undefined, 'truncated slug does not substring-match');
assert(pu.findProductBySlug(PRODUCTS, sample.id.slice(0, -2)) === undefined, 'near-miss slug does not match');
assert(pu.findProductBySlug(PRODUCTS, '') === undefined && pu.findProductBySlug(PRODUCTS, null) === undefined, 'empty slug resolves nothing');
const vq = pu.withVariantParam('?view=catalog&category=Quilt+Covers&utm=x', 'Warm White');
const vp = new URLSearchParams(vq);
assert(vp.get('variant') === 'Warm White' && vp.get('view') === 'catalog' && vp.get('utm') === 'x', 'variant sync preserves other params');
assert(new URLSearchParams(pu.withVariantParam('?variant=Old&product=a', 'New')).get('variant') === 'New', 'variant sync replaces existing variant');

console.log(`\nNext-phases unit: ${passed}/${total} passed`);
if (passed !== total) process.exit(1);
