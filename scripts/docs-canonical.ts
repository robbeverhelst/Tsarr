// Gives every TypeDoc page a canonical link (TypeDoc writes one on the index only).
// GitHub Pages serves each page at both `/x` and `/x.html`, so without it Google
// files them as "Duplicate without user-selected canonical". The canonical is the
// `.html` URL, the same one TypeDoc's sitemap lists.
import { Glob } from 'bun';

const BASE = 'https://tsarr.robbeverhelst.com/';
const OUT = 'dist/docs';

let added = 0;
for await (const file of new Glob('**/*.html').scan(OUT)) {
  const path = `${OUT}/${file}`;
  const html = await Bun.file(path).text();
  if (html.includes('rel="canonical"')) continue;
  const href = file === 'index.html' ? BASE : BASE + file;
  const next = html.replace('</head>', `<link rel="canonical" href="${href}"/></head>`);
  if (next === html) continue;
  await Bun.write(path, next);
  added++;
}
console.log(`canonical added to ${added} pages`);
