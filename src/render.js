// Turns src/shop-details.js into static HTML at build time, so the page reads without JavaScript.
import { config as c } from './shop-details.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
const val = (v) => (v && v.placeholder
  ? `<span class="ph" title="Placeholder, set in src/shop-details.js">${esc(v.placeholder)}</span>`
  : esc(v));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function render(manifest) {
  const pic = (id, alt, sizes, attrs = 'loading="lazy" decoding="async"') => {
    const m = manifest[id];
    const set = (ext) => m.widths.map((w) => `/img/${id}-${w}.${ext} ${w}w`).join(', ');
    const mid = m.widths.find((w) => w >= 1200) ?? m.widths.at(-1);
    return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/img/${id}-${mid}.webp" alt="${esc(alt)}" width="${m.width}" height="${m.height}" ${attrs}></picture>`;
  };

  const words = `
    <div class="words" aria-hidden="true"><div class="track" data-from="0" data-to="-50">
      <span class="slot"><span class="word">${esc(c.brand)}</span></span><span class="slot"><span class="word">${esc(c.heroNext)}</span></span>
    </div></div>`;

  const groups = c.categories.map((cat) => `
    <div class="group" id="${slug(cat)}">
      <h3>${esc(cat)}</h3>
      <ul>${c.products.filter((p) => p.category === cat).map((p) => `<li><span class="name">${esc(p.name)}</span><span class="price">${val(p.price)}</span></li>`).join('')}</ul>
    </div>`).join('');

  // Rows of three at one shared height: each photo's width follows its own shape.
  const ratio = (s) => manifest[s.photo].width / manifest[s.photo].height;
  const rows = [];
  for (let i = 0; i < c.collection.length; i += 3) rows.push(c.collection.slice(i, i + 3));
  const shots = rows.map((row) => {
    const sum = row.reduce((n, s) => n + ratio(s), 0);
    return `<div class="row">${row.map((s) => {
      const p = c.products.find((x) => x.name === s.product);
      const sizes = `(max-width: 700px) 100vw, ${Math.ceil((98 * ratio(s)) / sum)}vw`;
      return `<figure class="shot" style="--r:${ratio(s).toFixed(4)}">${pic(s.photo, s.alt, sizes)}<figcaption><span>${esc(p.name)}</span><span>${val(p.price)}</span></figcaption></figure>`;
    }).join('')}</div>`;
  }).join('');

  const phone = c.store.phone.placeholder ? val(c.store.phone) : `<a href="tel:${c.store.phone.replace(/[^+\d]/g, '')}">${esc(c.store.phone)}</a>`;

  return `
<a class="skip" href="#collection">Skip to the collection</a>
<header class="hero" id="top">
  <div class="stage">
    ${words}
    <h1 class="sr">${esc(c.brand)} clothing store</h1>
    <div class="model">${pic('hero', 'Model walking in a belted trench coat and heels', '(max-aspect-ratio: 4/5) 85vw, 45vh', 'fetchpriority="high"')}</div>
    <nav aria-label="Page">
      <a href="#collection">Collection</a>
      <a href="#prices">Prices</a>
      <a href="#visit">Visit</a>
    </nav>
    <p class="hero-line">${esc(c.heroLine)}</p>
  </div>
</header>
<main>
  <nav class="strip" aria-label="Categories">${c.categories.map((cat) => `<a href="#${slug(cat)}">${esc(cat)}</a>`).join('')}</nav>

  <section class="statement">
    <div class="statement-copy">
      <h2>${esc(c.statement.title)}</h2>
      <p>${esc(c.statement.text)}</p>
      <a class="action" href="#prices">See the price list</a>
    </div>
    <div class="statement-photo">${pic(c.statement.photo, c.statement.alt, '(max-width: 800px) 100vw, 40vw')}</div>
  </section>

  <section class="collection" id="collection">
    <h2>The collection</h2>
    <div class="shots">${shots}</div>
  </section>

  <section class="prices" id="prices">
    <h2>Price list</h2>
    <p class="note">${esc(c.listNote)}</p>
    ${groups}
  </section>
</main>
<footer class="visit" id="visit">
  <h2>Come in and try it on</h2>
  <dl>
    <div><dt>Address</dt><dd>${val(c.store.address)}<br>${val(c.store.city)}</dd></div>
    <div><dt>Hours</dt><dd>${val(c.store.hours)}</dd></div>
    <div><dt>Phone</dt><dd>${phone}</dd></div>
  </dl>
  <a class="action" href="#top">Back to the top</a>
  <p class="sign" aria-hidden="true"><span class="word">${esc(c.brand)}</span></p>
</footer>`;
}
