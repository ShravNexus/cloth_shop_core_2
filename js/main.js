/* ==========================================================
   AAROHI v2 — layout, wishlist, search, renderers, GSAP
   ========================================================== */
(() => {
  'use strict';

  const body = document.body;
  const PAGE = body.dataset.page || 'home';
  const FILE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isMobile = () => window.matchMedia('(max-width: 991.98px)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const STORE_PHONE = ''; // Set the Dubai business number in international format, starting with +971.
  const whatsappUrl = message => `https://wa.me/${STORE_PHONE.replace(/\D/g, '')}${message ? '?text=' + encodeURIComponent(message) : ''}`;
  const catTitle = k => CATEGORY_META[k]?.title || k;

  /* ---------------- Brand ---------------- */
  const MARK = `<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="currentColor"><ellipse cx="24" cy="11" rx="5.2" ry="9"/><ellipse cx="24" cy="37" rx="5.2" ry="9"/><ellipse cx="11" cy="24" rx="9" ry="5.2"/><ellipse cx="37" cy="24" rx="9" ry="5.2"/><ellipse cx="14.8" cy="14.8" rx="4.4" ry="8" transform="rotate(-45 14.8 14.8)" opacity=".6"/><ellipse cx="33.2" cy="33.2" rx="4.4" ry="8" transform="rotate(-45 33.2 33.2)" opacity=".6"/><ellipse cx="33.2" cy="14.8" rx="4.4" ry="8" transform="rotate(45 33.2 14.8)" opacity=".6"/><ellipse cx="14.8" cy="33.2" rx="4.4" ry="8" transform="rotate(45 14.8 33.2)" opacity=".6"/></g><circle cx="24" cy="24" r="4.2" fill="#fff"/></svg>`;
  const logo = (cls = '') => `<a href="index.html" class="logo ${cls}" aria-label="Aarohi home">${MARK}<span class="logo-txt"><b>Aarohi</b><small>Grace · Tradition · You</small></span></a>`;
  const socials = () => ['instagram', 'facebook', 'pinterest', 'youtube'].map(s => `<a href="#" aria-label="${s}"><i class="bi bi-${s}"></i></a>`).join('');
  const isActive = h => h.split(/[?#]/)[0] === FILE;

  /* ---------------- Navigation data ---------------- */
  const NAV_L = [['Men’s Wear', 'mens.html'], ['Kurtis', 'kurtis.html'], ['Lehengas', 'lehengas.html'], ['Suits', 'suits.html'], ['Anarkalis', 'anarkalis.html'], ['Co-ords', 'coord-sets.html']];
  const NAV_R = [['Collections', 'collections.html'], ['Bridal', 'bridal.html'], ['Offers', 'offers.html']];
  const COLLS = [['Festive Edit', 'festive', 16651974], ['Pastel Dreams', 'pastel', 20690511], ['Everyday Ease', 'everyday', 18380706], ['Wedding Guest', 'guest', 14284130], ['Accessories', 'accessories', 27164016]];
  const CEREMONIES = [['Haldi', 16651974], ['Mehendi', 13162252], ['Sangeet', 17185630], ['Wedding', 13022535]];

  function mega(t, h) {
    const key = h.replace('.html', '');
    const meta = CATEGORY_META[key];
    if (meta) {
      const top = PRODUCTS.filter(p => p.cat === key).sort((a, b) => b.reviews - a.reviews).slice(0, 3);
      return `<div class="mega"><div class="container-xxl mega-in">
        <div class="mega-links"><h6>Shop ${meta.title}</h6><a href="${h}">View All</a><a href="${h}?filter=new">New In</a><a href="${h}?filter=best">Bestsellers</a><a href="${h}?filter=offer">On Offer</a><a href="${h}?filter=festive">Festive</a><a href="${h}?filter=under3k">Under ${formatPrice(PRICE_LIMITS.category)}</a></div>
        <div class="mega-links"><h6>Collections</h6>${COLLS.map(([n, id]) => `<a href="collections.html#${id}">${n}</a>`).join('')}<a href="bridal.html">The Bridal Edit</a></div>
        <div><h6>Most Loved</h6><div class="mega-prods">${top.map(p => `<a href="product.html?id=${p.id}" class="mega-prod"><img src="${p.img}" alt="${p.name}" loading="lazy"><b>${p.name}</b><small>${formatPrice(p.price)}</small></a>`).join('')}</div></div>
        <a href="${h}" class="mega-feat"><img src="${meta.banner}" alt="${meta.title}" loading="lazy"><div><span>${meta.tagline}</span><h4>${meta.title}</h4><em>Discover now <i class="bi bi-arrow-right"></i></em></div></a>
      </div></div>`;
    }
    if (key === 'collections') return `<div class="mega"><div class="container-xxl mega-tiles">${COLLS.map(([n, id, img]) => `<a href="collections.html#${id}" class="mtile"><img src="assets/img/${img}.jpg" alt="${n}" loading="lazy"><span>${n}<i class="bi bi-arrow-up-right"></i></span></a>`).join('')}</div></div>`;
    if (key === 'bridal') return `<div class="mega"><div class="container-xxl mega-tiles four">
        <div class="mega-links"><h6>The Bridal Edit</h6><a href="bridal.html">Explore Bridal</a><a href="lehengas.html?filter=bridal">Bridal Lehengas</a><a href="bridal.html#ceremony">Shop by Ceremony</a><a href="accessories.html">Potlis &amp; Juttis</a><a href="bridal.html#services">Bridal Services</a><a href="contact.html#enquiry">Book Consultation</a></div>
        ${CEREMONIES.map(([n, img]) => `<a href="bridal.html#ceremony" class="mtile"><img src="assets/img/${img}.jpg" alt="${n}" loading="lazy"><span>${n}<i class="bi bi-arrow-up-right"></i></span></a>`).join('')}
      </div></div>`;
    return '';
  }
  const navLi = ([t, h]) => {
    if (h === 'offers.html') return `<li><a href="${h}" class="sale-link ${isActive(h) ? 'active' : ''}">Offers<em>30%</em></a></li>`;
    const m = h === 'mens.html' ? '' : mega(t, h);
    return `<li><a href="${h}" class="${isActive(h) ? 'active' : ''}">${t}${m ? '<i class="bi bi-plus"></i>' : ''}</a>${m}</li>`;
  };

  /* ---------------- Wishlist ---------------- */
  const WL_KEY = 'aarohi_wishlist';
  const Wishlist = {
    get: () => { try { return JSON.parse(localStorage.getItem(WL_KEY)) || []; } catch { return []; } },
    has(id) { return this.get().includes(id); },
    toggle(id) {
      const list = this.get(); const i = list.indexOf(id);
      i > -1 ? list.splice(i, 1) : list.push(id);
      localStorage.setItem(WL_KEY, JSON.stringify(list));
      updateWishCount(); return i === -1;
    }
  };
  const updateWishCount = () => {
    const n = Wishlist.get().length;
    $$('.wish-count').forEach(el => { el.textContent = n; el.classList.toggle('d-none', n === 0); });
  };

  /* ---------------- Header / app chrome ---------------- */
  function renderHeader() {
    const isHome = PAGE === 'home';
    const ann = ['<i class="bi bi-stars"></i> Festive Sale · Flat <b>15% off</b> with code <b>WELCOME15</b>', '<i class="bi bi-scissors"></i> Free custom stitching on every style', `<i class="bi bi-truck"></i> Free UAE shipping above <b>${formatPrice(PRICE_LIMITS.freeShipping)}</b>`, '<i class="bi bi-arrow-repeat"></i> Easy 7-day exchange', '<i class="bi bi-geo-alt"></i> Book a styling visit in Dubai, UAE'];
    const annHtml = [...ann, ...ann].map(a => `<span>${a}</span>`).join('');

    body.insertAdjacentHTML('afterbegin', `
    <div class="announce"><div class="an-track">${annHtml}</div></div>
    <header class="hdr" id="hdr">
      <div class="container-xxl hdr-in">
        <ul class="hnav l">${NAV_L.map(navLi).join('')}</ul>
        ${logo()}
        <div class="hdr-right">
          <ul class="hnav r">${NAV_R.map(navLi).join('')}</ul>
          <div class="hdr-icons">
            <button class="hi-btn" data-open-search aria-label="Search"><i class="bi bi-search"></i></button>
            <a href="wishlist.html" class="hi-btn" aria-label="Wishlist"><i class="bi bi-heart"></i><b class="wish-count d-none">0</b></a>
            <a href="contact.html#enquiry" class="btn-a btn-ink hi-book" aria-label="Book appointment"><i class="bi bi-calendar2-heart"></i><span>Book Visit</span></a>
          </div>
        </div>
      </div>
    </header>

    <header class="mbar" id="mbar">
      <div class="mb-row">
        ${isHome
          ? `<button class="mb-btn" data-bs-toggle="offcanvas" data-bs-target="#mdrawer" aria-label="Menu"><i class="bi bi-list"></i></button><div class="mb-center">${logo()}</div>`
          : `<button class="mb-btn" id="backBtn" aria-label="Back"><i class="bi bi-chevron-left"></i></button><div class="mb-title"><b>${body.dataset.title || ''}</b><small id="mbSub">${body.dataset.sub || 'Aarohi'}</small></div>`}
        <button class="mb-btn" data-open-search aria-label="Search"><i class="bi bi-search"></i></button>
        ${isHome ? `<a class="mb-btn" href="wishlist.html" aria-label="Wishlist"><i class="bi bi-heart"></i><b class="wish-count d-none">0</b></a>` : `<a class="mb-btn" href="contact.html#enquiry" data-whatsapp aria-label="Contact us"><i class="bi bi-chat-dots"></i></a>`}
      </div>
    </header>

    <div class="search-ov" id="searchOv" aria-hidden="true">
      <div class="so-in">
        <div class="so-top"><i class="bi bi-search"></i><input type="search" id="soInput" placeholder="Search kurtis, lehengas, colours…" aria-label="Search"><button class="so-close" id="soClose" aria-label="Close search"><i class="bi bi-x-lg"></i></button></div>
        <div id="soIdle">
          <div class="so-label">Trending searches</div>
          <div class="pill-row">${['Men’s Wear', 'Chikankari', 'Lehenga', 'Palazzo', 'Anarkali', 'Bridal', 'Pastel', 'Organza', 'Juttis'].map(s => `<button class="pill" data-q="${s}">${s}</button>`).join('')}</div>
          <div class="so-label">Browse categories</div>
          <div class="so-cats">${CATEGORIES.filter(c => c.key !== 'bridal').map(c => `<a href="${c.link}"><img src="${c.img}" alt="${c.name}" loading="lazy">${c.name}</a>`).join('')}</div>
        </div>
        <div class="so-results" id="soResults"></div>
      </div>
    </div>

    <div class="offcanvas offcanvas-start mdrawer" tabindex="-1" id="mdrawer" aria-label="Menu">
      <div class="md-head">${logo()}<button class="md-close" data-bs-dismiss="offcanvas" aria-label="Close"><i class="bi bi-x-lg"></i></button></div>
      <div class="md-body">
        <a href="offers.html" class="md-promo"><img src="assets/img/20777205.jpg" alt=""><div><b>Festive Sale is live</b><span>Up to 30% off · Code WELCOME15</span></div></a>
        <div class="md-label">Shop by category</div>
        <div class="md-grid">${CATEGORIES.map(c => `<a href="${c.link}"><img src="${c.img}" alt="${c.name}" loading="lazy"><span>${c.name}</span></a>`).join('')}<a href="collections.html"><img src="assets/img/20690513.jpg" alt="" loading="lazy"><span>Collections</span></a><a href="offers.html"><img src="assets/img/20777201.jpg" alt="" loading="lazy"><span>Offers</span></a></div>
        <div class="md-label">Aarohi</div>
        <div class="md-links">
          ${[['bi-heart', 'My Wishlist', 'wishlist.html'], ['bi-flower1', 'Our Story', 'about.html'], ['bi-geo-alt', 'Stores &amp; Contact', 'contact.html'], ['bi-calendar2-heart', 'Book a Styling Session', 'contact.html#enquiry'], ['bi-question-circle', 'Help &amp; FAQs', 'faq.html']]
            .map(([i, t, h]) => `<a href="${h}" class="${isActive(h) && !h.includes('#') ? 'active' : ''}"><i class="bi ${i}"></i>${t}${h === 'wishlist.html' ? '<b class="wish-count d-none">0</b>' : '<i class="bi bi-chevron-right"></i>'}</a>`).join('')}
        </div>
        <div class="md-social">${socials()}<a href="contact.html#enquiry" data-whatsapp aria-label="Contact us"><i class="bi bi-chat-dots"></i></a></div>
      </div>
    </div>

    <div class="offcanvas offcanvas-bottom bsheet" tabindex="-1" id="catSheet" aria-label="Categories">
      <div class="bs-handle"></div>
      <div class="bs-head"><h5>Shop</h5><button class="md-close" data-bs-dismiss="offcanvas" aria-label="Close"><i class="bi bi-x-lg"></i></button></div>
      <div class="bs-body">
        ${[...CATEGORIES.map(c => ({ ...c, n: c.key === 'bridal' ? 'Ceremony-ready looks' : PRODUCTS.filter(p => p.cat === c.key).length + ' styles' })), { name: 'Collections', img: 'assets/img/20690513.jpg', link: 'collections.html', n: 'Curated edits' }, { name: 'Offers', img: 'assets/img/20777205.jpg', link: 'offers.html', n: 'Up to 30% off' }]
          .map(c => `<a href="${c.link}" class="cs-row"><img src="${c.img}" alt="" loading="lazy"><div><b>${c.name}</b><small>${c.n}</small></div><i class="bi bi-arrow-right"></i></a>`).join('')}
      </div>
    </div>`);

    const shopPages = [...CATEGORIES.map(c => c.link), 'collections.html', 'product.html'];
    const tab = (h, i, t, extra = '') => { const a = isActive(h); return `<a href="${h}" class="tb-item ${a ? 'active' : ''}"><i class="bi ${i}${a ? '-fill' : ''}"></i>${extra}<span>${t}</span></a>`; };
    body.insertAdjacentHTML('beforeend', `
      <nav class="tabbar" id="tabbar" aria-label="App navigation">
        ${tab('index.html', 'bi-house', 'Home')}
        ${tab('collections.html', 'bi-grid', 'Explore')}
        <button class="tb-fab" data-bs-toggle="offcanvas" data-bs-target="#catSheet" aria-label="Shop categories"><i class="bi bi-bag-heart${shopPages.includes(FILE) ? '-fill' : ''}"></i></button>
        ${tab('wishlist.html', 'bi-heart', 'Wishlist', '<b class="wish-count d-none">0</b>')}
        <button class="tb-item" data-bs-toggle="offcanvas" data-bs-target="#mdrawer"><i class="bi bi-person"></i><span>Menu</span></button>
      </nav>
      <a class="wa-float" href="contact.html#enquiry" data-whatsapp aria-label="Contact us"><i class="bi bi-chat-dots"></i></a>
      <div class="toast-x" id="toastX"></div>
      <button class="to-top" id="toTop" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`);
  }

  /* ---------------- Footer ---------------- */
  function renderFooter() {
    const col = (t, links) => `<div class="ft-col"><h6>${t}<i class="bi bi-plus-lg"></i></h6><ul>${links.map(([n, h, tag]) => `<li><a href="${h}">${n}${tag ? `<em>${tag}</em>` : ''}</a></li>`).join('')}</ul></div>`;
    body.insertAdjacentHTML('beforeend', `
    <footer class="ft" id="ft">
      <div class="container-xxl">
        <div class="ft-cta" data-anim="fade-up">
          <div><span class="kicker">Personal Styling</span><h3>Let's style your <em>next</em> beautiful occasion.</h3></div>
          <div class="ft-cta-btns"><a href="contact.html#enquiry" class="btn-a btn-ink">Book a Styling Session <i class="bi bi-arrow-right"></i></a>${STORE_PHONE ? '<a href="contact.html#enquiry" data-whatsapp class="btn-a btn-line"><i class="bi bi-chat-dots"></i> Chat with us</a>' : ''}</div>
        </div>
        <div class="ft-grid">
          <div class="ft-brand">
            ${logo()}
            <p>Timeless kurtis, suits and lehengas, designed to make you feel beautiful, confident and you.</p>
            <form class="ft-nl" onsubmit="event.preventDefault(); window.AAR.toast('<i class=&quot;bi bi-envelope-heart&quot;></i> Welcome to the Aarohi circle!'); this.reset();">
              <input type="email" required placeholder="Your email for new drops" aria-label="Email"><button type="submit" aria-label="Subscribe"><i class="bi bi-arrow-right"></i></button>
            </form>
            <div class="ft-nl-note">Get 15% off your first order · No spam, ever.</div>
          </div>
          ${col('Shop', [['Men’s Wear', 'mens.html'], ['Kurtis', 'kurtis.html'], ['Lehengas', 'lehengas.html'], ['Suits', 'suits.html'], ['Anarkalis', 'anarkalis.html'], ['Co-ord Sets', 'coord-sets.html'], ['Accessories', 'accessories.html'], ['Offers', 'offers.html', 'Sale']])}
          ${col('Discover', [['The Bridal Edit', 'bridal.html'], ['Festive Edit', 'collections.html#festive'], ['Pastel Dreams', 'collections.html#pastel'], ['Everyday Ease', 'collections.html#everyday'], ['Wedding Guest', 'collections.html#guest'], ['Our Story', 'about.html']])}
          ${col('Help', [['Book Appointment', 'contact.html#enquiry'], ['Store Locator', 'contact.html#stores'], ['Size Guide', 'faq.html#size'], ['Shipping &amp; Exchange', 'faq.html#exchange'], ['Fabric Care', 'faq.html#care'], ['FAQs', 'faq.html']])}
          <div class="ft-visit">
            <img src="assets/img/36200256.jpg" alt="" loading="lazy">
            <b>Visit Aarohi</b>
            <p>Dubai, United Arab Emirates<br>Open daily · 11 AM – 9 PM (Dubai time)</p>
            <a href="contact.html#stores">Location details <i class="bi bi-arrow-up-right"></i></a>
          </div>
        </div>
      </div>
      <div class="ft-mark" aria-hidden="true">Aarohi</div>
      <div class="ft-bottom">
        <div class="container-xxl">
          <span>© ${new Date().getFullYear()} Aarohi Ethnic Wear · Dubai, UAE</span>
          <nav aria-label="Legal"><a href="faq.html">Privacy</a><a href="faq.html">Terms</a><a href="faq.html#exchange">Exchange Policy</a>${STORE_PHONE ? `<a href="tel:${STORE_PHONE}">${STORE_PHONE}</a>` : '<a href="contact.html">Contact</a>'}</nav>
          <div class="ft-social">${socials()}</div>
        </div>
      </div>
    </footer>`);
    $$('.ft-col h6').forEach(h => h.addEventListener('click', () => { if (isMobile()) h.parentElement.classList.toggle('open'); }));
  }

  /* ---------------- Product card ---------------- */
  const off = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  function card(p) {
    const liked = Wishlist.has(p.id);
    const tag = p.old ? `<span class="pc-tag sale">-${off(p)}%</span>` : p.tags.includes('new') ? '<span class="pc-tag new">New</span>' : p.tags.includes('best') ? '<span class="pc-tag">Bestseller</span>' : '';
    return `
    <article class="pc" data-anim-card>
      <div class="pc-media">
        <img src="${p.img}" alt="" loading="lazy">
        ${tag}
      </div>
      <div class="pc-body">
        <div class="pc-meta"><span>${catTitle(p.cat)}</span>${p.reviews ? `<span class="pc-rate" aria-label="Rated ${p.rating.toFixed(1)} out of 5"><i class="bi bi-star-fill" aria-hidden="true"></i>${p.rating.toFixed(1)}</span>` : ''}</div>
        <a href="product.html?id=${p.id}" class="pc-name">${p.name}</a>
        <div class="pc-foot">
          <div class="pc-price"><strong>${formatPrice(p.price)}</strong>${p.old ? `<del>${formatPrice(p.old)}</del>` : ''}</div>
          <span class="pc-dots" aria-hidden="true">${(p.colors || []).slice(0, 3).map(c => `<span style="background:${c}"></span>`).join('')}</span>
        </div>
      </div>
      <button type="button" class="pc-like ${liked ? 'liked' : ''}" data-like="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${liked}"><i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}" aria-hidden="true"></i></button>
    </article>`;
  }

  /* ---------------- Global handlers ---------------- */
  document.addEventListener('click', e => {
    const like = e.target.closest('[data-like]');
    if (like) {
      e.preventDefault();
      const id = like.dataset.like, added = Wishlist.toggle(id);
      $$(`[data-like="${id}"]`).forEach(b => {
        b.classList.toggle('liked', added);
        if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', added);
        const ic = b.querySelector('i'); if (ic) ic.className = `bi ${added ? 'bi-heart-fill' : 'bi-heart'}`;
        const l = b.querySelector('.lbl'); if (l) l.textContent = added ? 'Saved' : 'Wishlist';
      });
      if (window.gsap) gsap.fromTo(like, { scale: .7 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
      if (navigator.vibrate && isMobile()) navigator.vibrate(12);
      toast(added ? '<i class="bi bi-heart-fill"></i> Saved to your wishlist' : 'Removed from wishlist');
      if (PAGE === 'wishlist' && !added) renderWishlist();
      return;
    }
    const sl = e.target.closest('[data-slide]');
    if (sl) {
      const t = $(sl.dataset.slide); if (!t) return;
      const item = t.firstElementChild; const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
      const step = item ? item.getBoundingClientRect().width + gap : 300;
      t.scrollBy({ left: step * (+sl.dataset.dir || 1) * 2, behavior: 'smooth' });
      return;
    }
    const cp = e.target.closest('[data-copy]');
    if (cp) { e.preventDefault(); navigator.clipboard?.writeText(cp.dataset.copy).catch(() => { }); toast(`<i class="bi bi-check2-circle"></i> Code ${cp.dataset.copy} copied!`); }
  });

  let toastT;
  function toast(msg) {
    const t = $('#toastX'); if (!t) return;
    t.innerHTML = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2300);
  }

  /* ---------------- Search ---------------- */
  function initSearch() {
    const ov = $('#searchOv'), inp = $('#soInput'), res = $('#soResults'), idle = $('#soIdle');
    const normalize = text => text.toLowerCase().replace(/['’]/g, '');
    const open = () => { ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false'); body.style.overflow = 'hidden'; setTimeout(() => inp.focus(), 200); };
    const close = () => { ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true'); body.style.overflow = ''; };
    const run = () => {
      const q = normalize(inp.value.trim());
      idle.style.display = q ? 'none' : '';
      if (!q) { res.innerHTML = ''; return; }
      const list = PRODUCTS.filter(p => normalize([p.name, p.cat, catTitle(p.cat), p.tags.join(' '), p.fabric, p.work, p.occasion].join(' ')).includes(q)).slice(0, 8);
      res.innerHTML = list.length ? list.map(card).join('') : `<div class="so-empty"><i class="bi bi-flower1"></i>No styles found for “${inp.value}”. Try “silk” or “pastel”.</div>`;
    };
    $$('[data-open-search]').forEach(b => b.addEventListener('click', open));
    $('#soClose').addEventListener('click', close);
    inp.addEventListener('input', run);
    $$('#soIdle [data-q]').forEach(c => c.addEventListener('click', () => { inp.value = c.dataset.q; run(); }));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
    });
  }

  /* ---------------- Header behaviour ---------------- */
  function initHeader() {
    const hdr = $('#hdr'), mbar = $('#mbar'), tb = $('#tabbar'), top = $('#toTop');
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      hdr.classList.toggle('scrolled', y > 40);
      mbar.classList.toggle('scrolled', y > 8);
      top.classList.toggle('show', y > 800);
      if (tb) tb.classList.toggle('hide', y > last && y > 300);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    $('#backBtn')?.addEventListener('click', () => {
      if (document.referrer.startsWith(location.origin) && history.length > 1) history.back(); else location.href = 'index.html';
    });
  }

  /* ---------------- Countdown ---------------- */
  function initCountdowns() {
    const els = $$('[data-countdown]'); if (!els.length) return;
    const now = new Date(), end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const tick = () => {
      let s = Math.max(0, Math.floor((end - new Date()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
      const html = [[d, 'Days'], [h, 'Hours'], [m, 'Mins'], [s, 'Secs']].map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
      els.forEach(el => el.innerHTML = html);
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------------- HOME ---------------- */
  function renderHome() {
    // category panels
    const cp = $('#catPanels');
    if (cp) {
      const list = [...Object.entries(CATEGORY_META).map(([k, m]) => ({ k, ...m, link: `${k}.html`, img: CATEGORIES.find(c => c.key === k)?.img || m.banner, n: PRODUCTS.filter(p => p.cat === k).length + ' styles' })),
        { k: 'bridal', title: 'Bridal', tagline: 'Heirloom lehengas for the big day', link: 'bridal.html', img: 'assets/img/13022535.jpg', n: 'Ceremony edit' }];
      cp.innerHTML = list.map(c => `<a href="${c.link}" class="ccard" data-anim-card>
        <span class="cc-img"><img src="${c.img}" alt="${c.title}" loading="lazy"></span>
        <span class="cc-body"><span class="cc-txt"><b>${c.title}</b><small>${c.n}</small></span><i class="bi bi-arrow-right" aria-hidden="true"></i></span>
      </a>`).join('');
    }

    // Featured collection filters
    const eg = $('#editGrid');
    if (eg) {
      const filters = $$('#editTabs button');
      const draw = (tag, anim) => {
        const products = PRODUCTS.filter(p => tag === 'mens' ? p.cat === 'mens' : p.tags.includes(tag));
        const featured = tag === 'new' ? [...products.slice(0, 4), products.find(p => p.cat === 'mens')] : products.slice(0, 5);
        eg.innerHTML = featured.filter(Boolean).map(card).join('');
        filters.forEach(button => {
          const active = button.dataset.tag === tag;
          button.classList.toggle('active', active);
          button.setAttribute('aria-pressed', active);
        });
        if (anim && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo($$('.pc', eg), { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .35, ease: 'power2.out' });
        }
      };
      filters.forEach(button => button.addEventListener('click', () => draw(button.dataset.tag, true)));
      draw('new', false);
    }

    // lookbook
    const lb = $('#lbItems');
    if (lb) {
      const LOOKS = [
        ['The Peach Garden', 'Chikankari kurti set', 20690524, 'floral-embroidered-kurti'],
        ['Indigo Reverie', 'Block-print suit with dupatta', 20690518, 'indigo-print-coord'],
        ['Blush Sangeet', 'Organza lehenga', 17185630, null],
        ['Teal Afternoon', 'Printed lawn suit', 20690522, null],
        ['Orchid Swing', 'Embroidered anarkali', 20777205, null],
        ['Ivory Grace', 'Pastel co-ord with shawl', 25184994, null]
      ];
      const pick = (img, id) => getProduct(id) || PRODUCTS.find(p => p.img.includes(img)) || PRODUCTS[0];
      lb.innerHTML = LOOKS.map(([t, s, img, id], i) => { const p = pick(img, id); return `
        <div class="lb-item">
          <a href="product.html?id=${p.id}" class="lb-img"><span class="lb-no">0${i + 1}</span><img src="assets/img/${img}.jpg" alt="${t}" loading="lazy"></a>
          <div class="lb-cap"><div><h4>${t}</h4><small>${s} · from ${formatPrice(p.price)}</small></div><a href="product.html?id=${p.id}" class="icon-btn dark" aria-label="Shop ${t}"><i class="bi bi-arrow-up-right"></i></a></div>
        </div>`; }).join('');
    }

    // occasions
    const ol = $('#occList');
    if (ol) {
      const items = $$('.occ-item', ol), imgs = $$('#occMedia img'), cap = $('#occCap');
      const set = i => {
        items.forEach((x, k) => x.classList.toggle('on', k === i)); imgs.forEach((x, k) => x.classList.toggle('on', k === i));
        const it = items[i]; cap.querySelector('b').textContent = it.dataset.cap; cap.querySelector('span').textContent = it.querySelector('p').textContent; cap.querySelector('a').href = it.dataset.href;
      };
      items.forEach((it, i) => { it.addEventListener('mouseenter', () => !isMobile() && set(i)); it.addEventListener('click', e => { if (isMobile() && !it.classList.contains('on')) { e.preventDefault(); set(i); } else location.href = it.dataset.href; }); });
      set(0);
    }

    // loved carousel
    const lv = $('#loved');
    if (lv) {
      lv.innerHTML = PRODUCTS.filter(p => p.tags.includes('best')).sort((a, b) => b.reviews - a.reviews).slice(0, 10).map(card).join('');
      progressFor(lv, $('#lovedBar'));
    }

    // testimonials
    initQuotes();
  }

  function progressFor(track, bar) {
    if (!bar) return;
    const upd = () => { const max = track.scrollWidth - track.clientWidth; const w = Math.max(12, track.clientWidth / track.scrollWidth * 100); bar.style.width = w + '%'; bar.style.left = (max > 0 ? track.scrollLeft / max : 0) * (100 - w) + '%'; };
    track.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }

  function initQuotes() {
    const box = $('#tq'); if (!box) return;
    const media = $('.tq-media', box), txt = $('.tq-text', box), who = $('#tqWho'), cnt = $('#tqCount');
    media.innerHTML = TESTIMONIALS.map((r, i) => `<img src="${r.img}" alt="${r.name}" class="${i === 0 ? 'on' : ''}" loading="lazy">`).join('');
    let i = 0, timer;
    const show = n => {
      i = (n + TESTIMONIALS.length) % TESTIMONIALS.length; const r = TESTIMONIALS[i];
      $$('img', media).forEach((im, k) => im.classList.toggle('on', k === i));
      const apply = () => { txt.textContent = `“${r.text}”`; who.innerHTML = `<span class="stars">★★★★★</span><b>${r.name}</b><span><i class="bi bi-patch-check-fill" style="color:#1fa855"></i> Verified customer</span>`; cnt.textContent = `0${i + 1} / 0${TESTIMONIALS.length}`; };
      if (window.gsap) gsap.timeline().to([txt, who], { opacity: 0, y: -10, duration: .25 }).add(apply).to([txt, who], { opacity: 1, y: 0, duration: .45 }); else apply();
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
    $('#tqPrev').addEventListener('click', () => { show(i - 1); auto(); });
    $('#tqNext').addEventListener('click', () => { show(i + 1); auto(); });
    show(0); auto();
  }

  /* ---------------- CATEGORY ---------------- */
  function renderCategory() {
    const key = body.dataset.cat, meta = CATEGORY_META[key];
    const grid = $('#productGrid'), all = PRODUCTS.filter(p => p.cat === key);
    const SORTS = [['featured', 'Featured'], ['low', 'Price: Low to High'], ['high', 'Price: High to Low'], ['rating', 'Top Rated']];
    const match = (p, f) => f === 'all' || (f === 'under3k' ? p.price < PRICE_LIMITS.category : p.tags.includes(f));
    const FILTERS = [['all', 'All Styles'], ['new', 'New In'], ['best', 'Bestsellers'], ['offer', 'On Offer'], ['festive', 'Festive'], ['pastel', 'Pastels'], ['under3k', `Under ${formatPrice(PRICE_LIMITS.category)}`]]
      .filter(([filter]) => key !== 'mens' || all.some(product => match(product, filter)));
    const sorts = SORTS.filter(([sort]) => sort !== 'rating' || all.some(product => product.reviews));
    $('#filterList').innerHTML = FILTERS.map(([f, t]) => `<button data-filter="${f}"><span>${t}</span><em>${all.filter(p => match(p, f)).length}</em></button>`).join('');
    $('#filterChips').innerHTML = FILTERS.map(([f, t]) => `<button class="pill" data-filter="${f}">${t}</button>`).join('');
    $('#sortList').innerHTML = sorts.map(([s, t]) => `<button data-sort="${s}"><span>${t}</span></button>`).join('');
    $('#sortOpts').innerHTML = sorts.map(([s, t]) => `<button data-sort="${s}">${t}<i class="bi bi-check2"></i></button>`).join('');

    let filter = new URLSearchParams(location.search).get('filter'), sort = 'featured', first = true;
    if (!FILTERS.some(([f]) => f === filter)) filter = 'all';
    const draw = () => {
      let list = all.filter(p => match(p, filter));
      if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
      if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
      if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
      grid.innerHTML = list.length ? list.map(card).join('') : `<div class="empty-state"><i class="bi bi-flower1"></i><h4>Nothing here yet</h4><p>Try another filter to discover more styles.</p></div>`;
      const n = `${list.length} ${list.length === 1 ? 'style' : 'styles'}`;
      $('#resultCount').innerHTML = `${n} <span>in ${meta.title}</span>`;
      $('#mbSub') && ($('#mbSub').textContent = n);
      $$('[data-filter]').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
      $$('[data-sort]').forEach(b => b.classList.toggle('active', b.dataset.sort === sort));
      $('#sortBadge') && ($('#sortBadge').textContent = sorts.find(s => s[0] === sort)[1].replace('Price: ', ''));
      if (!first && window.gsap) gsap.fromTo($$('.pc', grid), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .6, ease: 'power3.out' });
      first = false;
    };
    document.addEventListener('click', e => {
      const f = e.target.closest('[data-filter]'); if (f) { filter = f.dataset.filter; draw(); f.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: 'smooth' }); if (!isMobile()) window.scrollTo({ top: $('.shop').offsetTop - 100, behavior: 'smooth' }); }
      const s = e.target.closest('[data-sort]'); if (s) { sort = s.dataset.sort; draw(); bootstrap.Offcanvas.getInstance($('#sortSheet'))?.hide(); }
      const v = e.target.closest('[data-cols]'); if (v) { $$('[data-cols]').forEach(x => x.classList.toggle('active', x === v)); grid.classList.toggle('cols-3', v.dataset.cols === '3'); }
    });
    $('#phCount') && ($('#phCount').textContent = all.length);
    $('#moreCats').innerHTML = Object.entries(CATEGORY_META).filter(([k]) => k !== key).map(([k, m]) => `<a href="${k}.html" class="mc" data-anim-card><img src="${m.banner}" alt="${m.title}" loading="lazy"><span>${m.title}<i class="bi bi-arrow-up-right"></i></span></a>`).join('');
    draw();
  }

  /* ---------------- COLLECTIONS ---------------- */
  function renderCollections() {
    $$('[data-collection]').forEach(row => {
      row.innerHTML = PRODUCTS.filter(p => p.tags.includes(row.dataset.collection)).map(card).join('');
      const bar = row.parentElement.querySelector('.prog span'); progressFor(row, bar);
    });
    const tabs = $$('.ctabs a');
    const obs = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      tabs.forEach(t => t.classList.toggle('active', t.getAttribute('href') === '#' + en.target.id));
      const a = $('.ctabs a.active'); if (a) a.parentElement.scrollTo({ left: a.offsetLeft - 40, behavior: 'smooth' });
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('.coll').forEach(s => obs.observe(s));
  }

  /* ---------------- BRIDAL ---------------- */
  function renderBridal() {
    const grid = $('#bridalGrid'); if (!grid) return;
    const all = PRODUCTS.filter(p => p.tags.includes('bridal') || p.tags.includes('guest'));
    const draw = (b, anim) => {
      const { bridalLow, bridalHigh } = PRICE_LIMITS;
      const list = all.filter(p => b === 'all' || (b === 'u10' ? p.price < bridalLow : b === '10-30' ? p.price >= bridalLow && p.price <= bridalHigh : p.price > bridalHigh));
      grid.innerHTML = list.length ? list.map(card).join('') : `<div class="empty-state"><i class="bi bi-flower1"></i><h4>No styles in this range</h4></div>`;
      if (anim && window.gsap) gsap.fromTo($$('.pc', grid), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .6, ease: 'power3.out' });
    };
    $$('#budget .pill').forEach(c => c.addEventListener('click', () => { $$('#budget .pill').forEach(x => x.classList.toggle('active', x === c)); draw(c.dataset.budget, true); }));
    draw('all');
    const ol = $('#occList');
    if (ol) {
      const items = $$('.occ-item', ol), imgs = $$('#occMedia img'), cap = $('#occCap');
      const set = i => { items.forEach((x, k) => x.classList.toggle('on', k === i)); imgs.forEach((x, k) => x.classList.toggle('on', k === i)); cap.querySelector('b').textContent = items[i].dataset.cap; cap.querySelector('span').textContent = items[i].querySelector('p').textContent; cap.querySelector('a').href = items[i].dataset.href; };
      items.forEach((it, i) => { it.addEventListener('mouseenter', () => !isMobile() && set(i)); it.addEventListener('click', () => { if (isMobile() && !it.classList.contains('on')) set(i); else location.href = it.dataset.href; }); });
      set(0);
    }
  }

  function renderOffers() {
    const g = $('#offerGrid'); if (g) g.innerHTML = PRODUCTS.filter(p => p.old).map(card).join('');
  }

  function renderWishlist() {
    const grid = $('#wishGrid'), empty = $('#wishEmpty');
    const list = Wishlist.get().map(getProduct).filter(Boolean);
    grid.innerHTML = list.map(card).join('');
    empty.classList.toggle('d-none', list.length > 0);
    grid.classList.toggle('d-none', !list.length);
    $('#wishTotal').textContent = `${list.length} saved ${list.length === 1 ? 'piece' : 'pieces'}`;
    $('#mbSub') && ($('#mbSub').textContent = `${list.length} saved`);
    const rec = $('#wishRecommend'); if (rec) { rec.innerHTML = PRODUCTS.filter(p => p.tags.includes('best') && !Wishlist.has(p.id)).slice(0, 8).map(card).join(''); progressFor(rec, $('#wishBar')); }
  }

  /* ---------------- PRODUCT ---------------- */
  function renderProduct() {
    const p = getProduct(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
    const meta = CATEGORY_META[p.cat];
    document.title = `${p.name} | Aarohi`;
    $('.mb-title b') && ($('.mb-title b').textContent = meta.title);
    $('#mbSub') && ($('#mbSub').textContent = formatPrice(p.price));
    let recent = []; try { recent = JSON.parse(localStorage.getItem('aarohi_recent')) || []; } catch { }
    recent = [p.id, ...recent.filter(x => x !== p.id)].slice(0, 10); localStorage.setItem('aarohi_recent', JSON.stringify(recent));

    const liked = Wishlist.has(p.id), gal = p.gallery?.length ? p.gallery : [p.img], isAcc = p.cat === 'accessories';
    const message = `Hello Aarohi, I'm interested in "${p.name}" (${formatPrice(p.price)}). Please share more details.`;
    const enquiryUrl = STORE_PHONE ? whatsappUrl(message) : `contact.html?message=${encodeURIComponent(message)}#enquiry`;
    const enquiryIcon = STORE_PHONE ? 'bi-whatsapp' : 'bi-chat-dots';
    const enquiryTarget = STORE_PHONE ? ' target="_blank" rel="noopener"' : '';
    const code = 'AAR-' + p.id.replace(/-/g, '').slice(0, 6).toUpperCase();
    const accItem = (id, t, c, open) => `<div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button ${open ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#a-${id}">${t}</button></h2><div id="a-${id}" class="accordion-collapse collapse ${open ? 'show' : ''}" data-bs-parent="#pdAcc"><div class="accordion-body">${c}</div></div></div>`;

    $('#productRoot').innerHTML = `
      <nav class="crumbs" aria-label="breadcrumb"><a href="index.html"><i class="bi bi-house-door" aria-hidden="true"></i> Home</a><i class="bi bi-chevron-right" aria-hidden="true"></i><a href="${p.cat}.html">${meta.title}</a><i class="bi bi-chevron-right" aria-hidden="true"></i><span aria-current="page">${p.name}</span></nav>
      <div class="pd">
        <div class="pd-gwrap">
          <div class="pd-gal" id="pdGal">${gal.map((g, i) => `<figure>${i === 0 && p.old ? `<span class="pc-tag sale">-${off(p)}%</span>` : ''}<img src="${g}" alt="${p.name} view ${i + 1}"></figure>`).join('')}</div>
          <span class="pd-count" id="pdCount">1 / ${gal.length}</span>
          <div class="pd-dots" id="pdDots">${gal.map((_, i) => `<span class="${i ? '' : 'active'}"></span>`).join('')}</div>
        </div>
        <div class="pd-info">
          <span class="pd-cat">${meta.title} · ${p.fabric}</span>
          <h1 class="pd-title">${p.name}</h1>
          ${p.reviews ? `<div class="pd-rate"><span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))}</span><b>${p.rating.toFixed(1)}</b><a href="#reviews">${p.reviews} reviews</a></div>` : ''}
          <div class="pd-price"><b>${formatPrice(p.price)}</b>${p.old ? `<del>${formatPrice(p.old)}</del><span class="save">Save ${off(p)}%</span>` : ''}</div>
          <p class="pd-tax">Inclusive of all taxes · Free UAE shipping above ${formatPrice(PRICE_LIMITS.freeShipping)}</p>
          <p class="pd-desc">${p.desc}</p>
          <div class="pd-opt"><h6>Colour</h6><div class="swatches">${(p.colors || []).map((c, i) => `<button class="swatch ${i ? '' : 'active'}" style="--sw:${c}" aria-label="Colour ${i + 1}"></button>`).join('')}</div></div>
          ${isAcc ? '' : `<div class="pd-opt"><h6>Size <a href="faq.html#${p.cat === 'mens' ? 'mens-size' : 'size'}">Size guide</a></h6><div class="sizes">${['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s, i) => `<button class="${i === 2 ? 'active' : ''}">${s}</button>`).join('')}<button class="custom"><i class="bi bi-scissors"></i> Custom</button></div></div>`}
          <div class="pd-actions">
            <a class="btn-a btn-ink" href="${enquiryUrl}"${enquiryTarget}><i class="bi ${enquiryIcon}"></i> Enquire Now</a>
            <button class="like-lg ${liked ? 'liked' : ''}" data-like="${p.id}"><i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i><span class="lbl">${liked ? 'Saved' : 'Wishlist'}</span></button>
            <button class="icon-btn" id="shareBtn" aria-label="Share"><i class="bi bi-share"></i></button>
            <a class="btn-a btn-line pd-book" href="contact.html#enquiry"><i class="bi bi-calendar2-heart"></i> Book a Store Visit to Try It On</a>
          </div>
          <div class="pd-perks"><div><i class="bi bi-gem"></i>Premium Fabric</div><div><i class="bi bi-scissors"></i>Free Custom Fit</div><div><i class="bi bi-arrow-repeat"></i>7-Day Exchange</div><div><i class="bi bi-truck"></i>Free Shipping</div></div>
          <div class="accordion acc" id="pdAcc">
            ${accItem('spec', 'Product Details', `<table class="spec"><tr><td>Fabric</td><td>${p.fabric}</td></tr><tr><td>Work</td><td>${p.work}</td></tr><tr><td>Set includes</td><td>${p.includes}</td></tr><tr><td>Fit</td><td>${p.fit}</td></tr><tr><td>Occasion</td><td>${p.occasion}</td></tr><tr><td>Product code</td><td>${code}</td></tr></table>`, true)}
            ${accItem('care', 'Wash &amp; Care', 'Dry clean recommended for embroidered and silk pieces. Cotton styles can be hand-washed separately in cold water with mild detergent. Dry in shade and iron on reverse.')}
            ${accItem('ship', 'Shipping &amp; Exchange', 'Dispatched within 2–4 days (custom-stitched pieces in 7–10 days). Easy exchange within 7 days of delivery for unworn pieces with tags intact.')}
          </div>
        </div>
      </div>`;

    $('#reviews').hidden = !p.reviews;
    if (p.reviews) $('#pdReviews').innerHTML = `
      <div class="rv-score" data-anim="fade-up"><b>${p.rating.toFixed(1)}</b><div class="stars">★★★★★</div><span>${p.reviews} verified reviews</span>
        <div class="rv-bars">${[[5, 78], [4, 16], [3, 4], [2, 1], [1, 1]].map(([s, w]) => `<div>${s}★<i style="--w:${w}%"></i>${w}%</div>`).join('')}</div></div>
      <div class="rv-list">${TESTIMONIALS.slice(0, 3).map(r => `<div class="rv-item" data-anim-card><img src="${r.img}" alt="${r.name}" loading="lazy"><div><span class="stars">★★★★★</span><p>${r.text}</p><b>${r.name}</b><small><i class="bi bi-patch-check-fill"></i> Verified</small></div></div>`).join('')}</div>`;
    const rel = $('#related'); rel.innerHTML = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 8).map(card).join(''); progressFor(rel, $('#relBar'));
    const rv = recent.filter(x => x !== p.id).map(getProduct).filter(Boolean);
    if (rv.length) $('#recent').innerHTML = rv.slice(0, 4).map(card).join(''); else $('#recentWrap')?.remove();

    body.insertAdjacentHTML('beforeend', `<div class="pd-sticky"><button class="sq ${liked ? 'liked' : ''}" data-like="${p.id}" aria-label="Wishlist"><i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i></button><a class="sq" href="contact.html#enquiry" aria-label="Book visit"><i class="bi bi-calendar2-heart"></i></a><a class="btn-a btn-ink" href="${enquiryUrl}"${enquiryTarget}><i class="bi ${enquiryIcon}"></i> Enquire Now</a></div>`);

    const galEl = $('#pdGal'), dots = $$('#pdDots span');
    galEl.addEventListener('scroll', () => { const i = Math.round(galEl.scrollLeft / galEl.clientWidth); dots.forEach((d, k) => d.classList.toggle('active', k === i)); $('#pdCount').textContent = `${i + 1} / ${gal.length}`; }, { passive: true });
    $$('figure', galEl).forEach(f => {
      const img = $('img', f);
      f.addEventListener('mousemove', e => { if (isMobile()) return; const r = f.getBoundingClientRect(); img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; img.style.transform = 'scale(1.7)'; });
      f.addEventListener('mouseleave', () => img.style.transform = '');
    });
    $$('.swatches, .sizes').forEach(row => row.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', row).forEach(x => x.classList.toggle('active', x === b)); }));
    $('#shareBtn').addEventListener('click', async () => { try { if (navigator.share) await navigator.share({ title: p.name, url: location.href }); else { await navigator.clipboard.writeText(location.href); toast('<i class="bi bi-link-45deg"></i> Link copied'); } } catch { } });
  }

  function renderAbout() { initQuotes(); }

  function initContactLinks() {
    if (!STORE_PHONE) return;

    $$('[data-whatsapp]').forEach(link => {
      link.href = whatsappUrl(link.dataset.whatsapp);
      link.target = '_blank';
      link.rel = 'noopener';
      $('.bi-chat-dots', link)?.classList.replace('bi-chat-dots', 'bi-whatsapp');
    });

    const phone = $('#storePhone');
    if (phone) {
      phone.href = `tel:${STORE_PHONE}`;
      $('.bi', phone).classList.replace('bi-geo-alt', 'bi-telephone');
      $('b', phone).textContent = 'Call us';
      $('span', phone).textContent = STORE_PHONE;
    }
  }

  function initForms() {
    const message = new URLSearchParams(location.search).get('message');
    const messageField = $('#fMsg');
    if (messageField && message) messageField.value = message;

    $$('form[data-enquiry]').forEach(f => f.addEventListener('submit', e => {
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add('was-validated'); return; }
      f.classList.remove('was-validated'); f.reset();
      toast('<i class="bi bi-check-circle-fill"></i> Thank you! Our stylist will call you shortly.');
    }));
    const fn = $$('.faq-nav a');
    if (fn.length) {
      const obs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) fn.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
      $$('.faq-group').forEach(g => obs.observe(g));
    }
  }

  /* ---------------- Animations ---------------- */
  function initAnimations() {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // hero
    if ($('.hero')) {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-bg', { scale: 1.12, duration: 1.8, ease: 'power2.out' })
        .from('.hero-copy > *', { y: 30, opacity: 0, duration: 1, stagger: .11 }, .25);
      gsap.to('.hero-bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
    // page heads
    if ($('.phead, .bhero')) {
      gsap.from('.ph-anim', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', delay: .1 });
      gsap.from('.ph-media > *', { scale: .85, opacity: 0, duration: 1.2, stagger: .12, ease: 'power3.out', delay: .2 });
      if ($('.bhero > img')) gsap.to('.bhero > img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.bhero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    $$('[data-anim="fade-up"]').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    $$('[data-anim="zoom"]').forEach(el => gsap.from(el, { scale: .93, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    $$('.h-title').forEach(el => { if (el.closest('.phead, .bhero, .fresh-edit')) return; gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }); });
    ScrollTrigger.batch('[data-anim-card]:not(.edit-grid *)', { start: 'top 94%', once: true, onEnter: els => gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .9, ease: 'power3.out', overwrite: true }) });
    ScrollTrigger.batch('.occ-item, .promise > div, .gram a, .svc > div, .cq, .journey > div:not(.jline)', { start: 'top 92%', once: true, onEnter: els => gsap.from(els, { y: 40, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out' }) });
    $$('[data-parallax] img').forEach(img => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.closest('[data-parallax]'), start: 'top bottom', end: 'bottom top', scrub: true } }));
    $$('[data-count]').forEach(el => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.count, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-AE') + (el.dataset.suffix || '') }); });

    // journey line
    if ($('.jline')) gsap.to('.jline', { scaleX: 1, scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.journey', start: 'top 75%', end: 'bottom 60%', scrub: true } });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 992px)', () => {
      // craft sticky steps
      const steps = $$('.cstep'), imgs = $$('.craft-sticky img'), cc = $('.craft-sticky .cs-count');
      const setStep = i => { steps.forEach((x, k) => x.classList.toggle('on', k === i)); imgs.forEach((x, k) => x.classList.toggle('on', k === i)); if (cc) cc.textContent = `0${i + 1} / 0${steps.length}`; };
      steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'bottom 60%', onToggle: self => self.isActive && setStep(i), onLeaveBack: () => i === 0 && setStep(0) }));
      // footer mark
      gsap.from('.ft-mark', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.ft-mark', start: 'top 100%', once: true } });
    });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  function initPreloader() {
    const pl = $('#preloader'); if (!pl) return;
    if (sessionStorage.getItem('aar_seen') || location.search.includes('nopl')) { pl.remove(); return; }
    sessionStorage.setItem('aar_seen', '1');
    const done = () => { if (!body.contains(pl)) return; window.gsap ? gsap.to(pl, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'power4.inOut', onComplete: () => pl.remove() }) : pl.remove(); };
    if (document.readyState === 'complete') setTimeout(done, 400); else window.addEventListener('load', () => setTimeout(done, 300));
    setTimeout(done, 3200);
  }

  function initTransitions() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
      const href = a.getAttribute('href');
      if (!href || /^(#|http|mailto|tel)/.test(href) || a.target === '_blank' || e.ctrlKey || e.metaKey) return;
      const [path] = href.split('#'); if (!path || path === FILE) return;
      e.preventDefault(); body.classList.add('leaving'); setTimeout(() => location.href = href, 200);
    });
    window.addEventListener('pageshow', () => body.classList.remove('leaving'));
  }

  /* ---------------- Init ---------------- */
  renderHeader();
  renderFooter();
  ({ home: renderHome, category: renderCategory, collections: renderCollections, bridal: renderBridal, offers: renderOffers, wishlist: renderWishlist, product: renderProduct, about: renderAbout }[PAGE] || (() => { }))();
  initContactLinks();
  updateWishCount();
  initSearch();
  initHeader();
  initCountdowns();
  initForms();
  initPreloader();
  initTransitions();
  initAnimations();
  window.AAR = { toast, Wishlist, card };
})();
