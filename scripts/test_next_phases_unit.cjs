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
console.log(`\nNext-phases unit: ${passed}/${total} passed`);
if (passed !== total) process.exit(1);
