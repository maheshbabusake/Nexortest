// js/latest-blogs.js
(async function () {
  const GRID_ID        = 'latest-blogs';
  const MAX_ITEMS      = 3;

  // Try both absolute/relative in case your site is in a subfolder
  const BLOG_INDEX_CANDIDATES = [
    '/testing-industry-blog.html',
    'testing-industry-blog.html'
  ];

  // Your blog page uses .blogs-list blocks inside columns
  const SELECTOR_POST  = '.blogs-list';
  const SEL_TITLE      = '.blog-title';
  const SEL_LINK       = '.blogs-overview a[href]';
  const SEL_IMAGE      = 'img';
  const SEL_EXCERPT    = '.blogs-overview p';
  const SEL_DATE       = '.date';

  const esc = (s='') => s.replace(/[&<>"']/g, m => (
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]
  ));

  const normPath = (href='') => {
    if (!href) return '#';
    href = href.replace(/\.html\.html$/i, '.html'); // fix double .html
    try { return new URL(href, location.origin).pathname; } catch { return href; }
  };

  const pickText = (el, sel) => (el.querySelector(sel)?.textContent || '').trim();
  const pickAttr = (el, sel, attr) => (el.querySelector(sel)?.getAttribute(attr) || '').trim();

  // Your dates look like "July 25,2025" (missing space).
  // Normalize to "July 25, 2025" so Date() parses reliably.
  function parseDate(el) {
    let raw = pickText(el, SEL_DATE);
    if (!raw) return new Date(0);
    raw = raw.replace(/,(\d{4})$/, ', $1'); // insert missing space after comma
    const d = new Date(raw);
    return isNaN(d) ? new Date(0) : d;
  }

  function getImage(el) {
    let src = pickAttr(el, SEL_IMAGE, 'src');
    if (!src) return 'images/placeholder.jpg';
    src = src.replace(/ /g, '%20'); // encode spaces
    try { return new URL(src, location.origin).pathname; } catch { return src; }
  }

  function cardTemplate({title,url,image,excerpt}) {
    return `
      <article class="hb-card">
        <a class="hb-media" href="${esc(url)}">
          <img src="${esc(image)}" alt="${esc(title)}">
        </a>
        <div class="hb-body">
          <h3 class="hb-card-title">${esc(title)}</h3>
          <p class="hb-card-desc">${esc(excerpt)}</p>
          <a class="hb-arrow" href="${esc(url)}">Continue Reading →</a>
        </div>
      </article>
    `;
  }

  async function fetchDoc(url) {
    const res = await fetch(url + (url.includes('?') ? '&' : '?') + '_=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    return new DOMParser().parseFromString(html, 'text/html');
  }

  try {
    const grid = document.getElementById(GRID_ID);
    if (!grid) return console.error(`#${GRID_ID} not found`);

    // Find a blog index that loads
    let doc = null;
    for (const u of BLOG_INDEX_CANDIDATES) {
      try { doc = await fetchDoc(u); break; }
      catch (e) { console.warn('Failed to fetch', u, e.message); }
    }
    if (!doc) return console.error('Could not fetch testing-industry-blog.html. Check the path.');

    // Select posts
    const cards = Array.from(doc.querySelectorAll(SELECTOR_POST));
    if (!cards.length) return console.error('No posts found with selector', SELECTOR_POST);

    // Normalize
    const posts = cards.map(el => {
      const href    = pickAttr(el, SEL_LINK, 'href');
      const url     = normPath(href);
      const title   = pickText(el, SEL_TITLE) || pickText(el, SEL_LINK) || 'Untitled';
      const image   = getImage(el);
      const excerpt = pickText(el, SEL_EXCERPT);
      const date    = parseDate(el);
      return { title, url, image, excerpt, date };
    });

    // Sort newest first and render top N
    posts.sort((a,b) => b.date - a.date);
    grid.innerHTML = posts.slice(0, MAX_ITEMS).map(cardTemplate).join('');
  } catch (err) {
    console.error('Latest blogs loader error:', err);
  }
})();


