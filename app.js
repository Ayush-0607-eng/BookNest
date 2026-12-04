import { BOOKS, CATEGORIES, COLLECTIONS_META, SPOTLIGHT_BOOK } from './data.js';

const STORAGE_KEYS = {
  cart: 'booknest_cart_v1',
  wishlist: 'booknest_wishlist_v1',
  theme: 'booknest_theme_v1',
  promo: 'booknest_promo_v1'
};

const PAGE_SIZE = 12;

const state = {
  collection: 'all',
  category: 'all',
  search: '',
  sort: 'featured',
  visibleCount: PAGE_SIZE,
  cart: loadJSON(STORAGE_KEYS.cart, []),
  wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
  promoCode: localStorage.getItem(STORAGE_KEYS.promo) || '',
  theme: localStorage.getItem(STORAGE_KEYS.theme) || 'ivory',
  modalBookId: null,
  modalEditionIdx: 0
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
  localStorage.setItem(STORAGE_KEYS.promo, state.promoCode);
  localStorage.setItem(STORAGE_KEYS.theme, state.theme);
}

function getMotifSVG(motif, strokeColor) {
  const motifs = {
    arch: `<path d="M50 260 V135 C50 75 150 75 150 135 V260" stroke="${strokeColor}" stroke-width="1.5" fill="none"/><path d="M75 260 V145 C75 105 125 105 125 145 V260" stroke="${strokeColor}" stroke-width="1" fill="none"/>`,
    celestial: `<circle cx="100" cy="140" r="56" stroke="${strokeColor}" stroke-width="1.2" fill="none"/><circle cx="100" cy="140" r="32" stroke="${strokeColor}" stroke-width="1" stroke-dasharray="4 4" fill="none"/><path d="M100 60 V220 M20 140 H180" stroke="${strokeColor}" stroke-width="0.8"/>`,
    orbit: `<ellipse cx="100" cy="145" rx="68" ry="26" transform="rotate(-24 100 145)" stroke="${strokeColor}" stroke-width="1.2" fill="none"/><ellipse cx="100" cy="145" rx="68" ry="26" transform="rotate(24 100 145)" stroke="${strokeColor}" stroke-width="1.2" fill="none"/><circle cx="100" cy="145" r="14" stroke="${strokeColor}" stroke-width="1.5" fill="none"/>`,
    horizon: `<circle cx="100" cy="150" r="46" stroke="${strokeColor}" stroke-width="1.4" fill="none"/><path d="M16 175 H184 M28 195 H172 M46 215 H154" stroke="${strokeColor}" stroke-width="1.1"/>`,
    botanical: `<path d="M100 245 V75" stroke="${strokeColor}" stroke-width="1.3"/><path d="M100 190 C65 180 55 150 75 135 C95 150 100 175 100 190Z" stroke="${strokeColor}" stroke-width="1.1" fill="none"/><path d="M100 155 C135 145 145 115 125 100 C105 115 100 140 100 155Z" stroke="${strokeColor}" stroke-width="1.1" fill="none"/>`,
    waves: `<path d="M10 130 Q55 105 100 130 T190 130" stroke="${strokeColor}" stroke-width="1.3" fill="none"/><path d="M10 155 Q55 130 100 155 T190 155" stroke="${strokeColor}" stroke-width="1.3" fill="none"/><path d="M10 180 Q55 155 100 180 T190 180" stroke="${strokeColor}" stroke-width="1.3" fill="none"/>`,
    grid: `<rect x="35" y="65" width="130" height="170" stroke="${strokeColor}" stroke-width="1.2" fill="none"/><path d="M35 120 H165 M35 175 H165 M100 65 V235" stroke="${strokeColor}" stroke-width="1"/>`,
    compass: `<circle cx="100" cy="145" r="54" stroke="${strokeColor}" stroke-width="1.2" fill="none"/><polygon points="100,78 112,145 100,212 88,145" stroke="${strokeColor}" stroke-width="1.2" fill="none"/><polygon points="33,145 100,133 167,145 100,157" stroke="${strokeColor}" stroke-width="1.2" fill="none"/>`
  };
  return `<svg class="cover-motif-svg" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${motifs[motif] || motifs.arch}</svg>`;
}

function renderBookCoverHTML(book) {
  const { bg, accent, text, spine } = book.palette;
  return `
    <div class="book-cover-3d" style="background: linear-gradient(155deg, ${bg} 0%, ${spine} 100%); color: ${text};">
      ${getMotifSVG(book.coverMotif, accent)}
      <div class="cover-top" style="color: ${accent};">
        <span>BookNest</span>
        <span>${book.year}</span>
      </div>
      <div class="cover-title-block">
        <div class="cover-title">${book.title}</div>
        <div class="cover-author">${book.author}</div>
      </div>
      <div class="cover-footer-rule" style="background: ${accent};"></div>
    </div>
  `;
}

const els = {
  siteHeader: document.getElementById('siteHeader'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  searchFocusBtn: document.getElementById('searchFocusBtn'),
  heroBooksStage: document.getElementById('heroBooksStage'),
  heroTrendingTitle: document.getElementById('heroTrendingTitle'),
  heroTrendingMeta: document.getElementById('heroTrendingMeta'),
  collectionTabs: document.getElementById('collectionTabs'),
  categoryPills: document.getElementById('categoryPills'),
  searchInput: document.getElementById('searchInput'),
  sortSelect: document.getElementById('sortSelect'),
  resultsCount: document.getElementById('resultsCount'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  bookGrid: document.getElementById('bookGrid'),
  loadMoreWrap: document.getElementById('loadMoreWrap'),
  loadMoreBtn: document.getElementById('loadMoreBtn'),
  loadMoreCount: document.getElementById('loadMoreCount'),
  emptyCatalog: document.getElementById('emptyCatalog'),
  spotlightContainer: document.getElementById('spotlightContainer'),
  bookModalBackdrop: document.getElementById('bookModalBackdrop'),
  bookModalBody: document.getElementById('bookModalBody'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  cartOpenBtn: document.getElementById('cartOpenBtn'),
  cartCloseBtn: document.getElementById('cartCloseBtn'),
  cartBackdrop: document.getElementById('cartBackdrop'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartCount: document.getElementById('cartCount'),
  cartDrawerSub: document.getElementById('cartDrawerSub'),
  cartItemsContainer: document.getElementById('cartItemsContainer'),
  cartFooter: document.getElementById('cartFooter'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartDiscount: document.getElementById('cartDiscount'),
  discountRow: document.getElementById('discountRow'),
  appliedPromoLabel: document.getElementById('appliedPromoLabel'),
  cartTotal: document.getElementById('cartTotal'),
  shippingText: document.getElementById('shippingText'),
  shippingBarFill: document.getElementById('shippingBarFill'),
  promoForm: document.getElementById('promoForm'),
  promoInput: document.getElementById('promoInput'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  wishlistOpenBtn: document.getElementById('wishlistOpenBtn'),
  wishlistCloseBtn: document.getElementById('wishlistCloseBtn'),
  wishlistBackdrop: document.getElementById('wishlistBackdrop'),
  wishlistDrawer: document.getElementById('wishlistDrawer'),
  wishlistCount: document.getElementById('wishlistCount'),
  wishlistDrawerSub: document.getElementById('wishlistDrawerSub'),
  wishlistItemsContainer: document.getElementById('wishlistItemsContainer'),
  newsletterForm: document.getElementById('newsletterForm'),
  newsletterEmail: document.getElementById('newsletterEmail'),
  newsletterMessage: document.getElementById('newsletterMessage'),
  toastContainer: document.getElementById('toastContainer')
};

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  saveState();
}

els.themeToggleBtn.addEventListener('click', () => {
  const next = state.theme === 'ivory' ? 'midnight' : 'ivory';
  applyTheme(next);
  showToast(next === 'midnight' ? 'Switched to Midnight Library' : 'Switched to Ivory Editorial');
});

window.addEventListener('scroll', () => {
  els.siteHeader.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

function renderHeroStage() {
  const featured = [BOOKS[1], BOOKS[0], BOOKS[2]];
  els.heroBooksStage.innerHTML = featured
    .map(
      (book) => `
      <div class="hero-stage-book" data-id="${book.id}" title="Inspect ${book.title}">
        ${renderBookCoverHTML(book)}
      </div>`
    )
    .join('');

  els.heroBooksStage.querySelectorAll('.hero-stage-book').forEach((node) => {
    const book = BOOKS.find((b) => b.id === node.dataset.id);
    node.addEventListener('mouseenter', () => {
      els.heroTrendingTitle.textContent = book.title;
      els.heroTrendingMeta.textContent = `${book.editions[0].type} · ★ ${book.rating}`;
    });
    node.addEventListener('click', () => openBookModal(book.id));
  });
}

function renderSpotlight() {
  const book = BOOKS.find((b) => b.id === SPOTLIGHT_BOOK.id) || BOOKS[0];
  els.spotlightContainer.innerHTML = `
    <div class="spotlight-cover-wrap" data-id="${book.id}" style="cursor:pointer;">
      ${renderBookCoverHTML(book)}
    </div>
    <div>
      <span class="section-kicker">${SPOTLIGHT_BOOK.eyebrow}</span>
      <blockquote class="spotlight-quote">${SPOTLIGHT_BOOK.quote}</blockquote>
      <div class="spotlight-critic">${SPOTLIGHT_BOOK.critic}</div>
      <h2 class="spotlight-title">${book.title}</h2>
      <p class="spotlight-author">By ${book.author} · ${book.pages} pages · ${book.editions[0].type}</p>
      <p class="spotlight-synopsis">${book.synopsis}</p>
      <div class="spotlight-actions">
        <button class="btn btn-gold" id="spotlightAddBtn">Add to Bag — $${book.price.toFixed(2)}</button>
        <button class="btn btn-outline-light" id="spotlightPeekBtn">Inspect Edition</button>
      </div>
    </div>
  `;

  els.spotlightContainer.querySelector('.spotlight-cover-wrap').addEventListener('click', () => openBookModal(book.id));
  document.getElementById('spotlightAddBtn').addEventListener('click', () => addToCart(book.id, 0));
  document.getElementById('spotlightPeekBtn').addEventListener('click', () => openBookModal(book.id));
}

function renderFilterControls() {
  els.collectionTabs.innerHTML = COLLECTIONS_META.map(
    (col) => `
      <button class="tab-btn ${state.collection === col.id ? 'active' : ''}" data-collection="${col.id}" role="tab" aria-selected="${state.collection === col.id}">
        ${col.label}
      </button>`
  ).join('');

  els.categoryPills.innerHTML = CATEGORIES.map(
    (cat) => `
      <button class="pill-btn ${state.category === cat.id ? 'active' : ''}" data-category="${cat.id}">
        ${cat.label}
      </button>`
  ).join('');

  els.collectionTabs.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.collection = btn.dataset.collection;
      state.visibleCount = PAGE_SIZE;
      renderFilterControls();
      renderCatalog();
    });
  });

  els.categoryPills.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.category;
      state.visibleCount = PAGE_SIZE;
      renderFilterControls();
      renderCatalog();
    });
  });
}

function getFilteredBooks() {
  const query = state.search.trim().toLowerCase();
  let list = BOOKS.filter((book) => {
    const matchCollection = state.collection === 'all' || book.collection.includes(state.collection);
    const matchCategory = state.category === 'all' || book.category === state.category;
    const matchSearch =
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.synopsis.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query);
    return matchCollection && matchCategory && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === 'rating') {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderCatalog() {
  const books = getFilteredBooks();
  const hasFilters = state.collection !== 'all' || state.category !== 'all' || state.search.trim() !== '';
  const visibleBooks = books.slice(0, state.visibleCount);

  els.resultsCount.textContent =
    books.length === visibleBooks.length
      ? `Showing ${books.length} ${books.length === 1 ? 'volume' : 'volumes'}`
      : `Showing ${visibleBooks.length} of ${books.length} volumes`;
  els.resetFiltersBtn.hidden = !hasFilters;

  if (books.length === 0) {
    els.bookGrid.innerHTML = '';
    els.loadMoreWrap.hidden = true;
    els.emptyCatalog.hidden = false;
    return;
  }

  const remaining = books.length - visibleBooks.length;
  els.loadMoreWrap.hidden = remaining <= 0;
  if (remaining > 0) {
    els.loadMoreCount.textContent = `(${remaining} remaining)`;
  }

  els.emptyCatalog.hidden = true;
  els.bookGrid.innerHTML = visibleBooks
    .map((book) => {
      const isSaved = state.wishlist.includes(book.id);
      const catLabel = CATEGORIES.find((c) => c.id === book.category)?.label || book.category;
      return `
        <article class="book-card" data-id="${book.id}">
          <div class="book-card-stage">
            ${book.badge ? `<span class="book-badge">${book.badge}</span>` : ''}
            <button class="wishlist-card-btn ${isSaved ? 'saved' : ''}" data-action="wishlist" aria-label="Save ${book.title}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </button>
            <div style="width: 145px; cursor: pointer;" data-action="inspect">
              ${renderBookCoverHTML(book)}
            </div>
          </div>

          <div class="book-meta-top">
            <span>${catLabel}</span>
            <span class="book-rating">★ ${book.rating.toFixed(1)}</span>
          </div>

          <h3 class="book-card-title" data-action="inspect">${book.title}</h3>
          <p class="book-card-author">${book.author}</p>

          <div class="book-card-footer">
            <div class="book-price">
              <span class="price-current">$${book.price.toFixed(2)}</span>
              ${book.originalPrice ? `<span class="price-old">$${book.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            <div class="card-actions">
              <button class="quick-view-btn" data-action="inspect">Details</button>
              <button class="add-bag-btn" data-action="add">+ Bag</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

els.bookGrid.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;
  const card = actionEl.closest('.book-card');
  if (!card) return;
  const bookId = card.dataset.id;
  const action = actionEl.dataset.action;

  if (action === 'inspect') openBookModal(bookId);
  if (action === 'add') addToCart(bookId, 0);
  if (action === 'wishlist') toggleWishlist(bookId);
});

els.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  state.visibleCount = PAGE_SIZE;
  renderCatalog();
});

els.sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  state.visibleCount = PAGE_SIZE;
  renderCatalog();
});

els.loadMoreBtn.addEventListener('click', () => {
  state.visibleCount += PAGE_SIZE;
  renderCatalog();
});

function resetFilters() {
  state.collection = 'all';
  state.category = 'all';
  state.search = '';
  state.sort = 'featured';
  state.visibleCount = PAGE_SIZE;
  els.searchInput.value = '';
  els.sortSelect.value = 'featured';
  renderFilterControls();
  renderCatalog();
}

els.resetFiltersBtn.addEventListener('click', resetFilters);
els.emptyResetBtn.addEventListener('click', resetFilters);
els.searchFocusBtn.addEventListener('click', () => {
  document.getElementById('curations').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => els.searchInput.focus(), 420);
});

function openBookModal(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;
  state.modalBookId = bookId;
  state.modalEditionIdx = 0;
  renderModalContent(book);
  els.bookModalBackdrop.classList.add('open');
  els.bookModalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeBookModal() {
  els.bookModalBackdrop.classList.remove('open');
  els.bookModalBackdrop.setAttribute('aria-hidden', 'true');
  state.modalBookId = null;
}

function renderModalContent(book) {
  const edition = book.editions[state.modalEditionIdx] || book.editions[0];
  const price = Math.max(10, book.price + edition.delta);

  els.bookModalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-cover-box">
        ${renderBookCoverHTML(book)}
      </div>
      <div>
        <span class="section-kicker">${book.badge || 'Curated Volume'}</span>
        <h2 class="modal-title" id="modalTitle">${book.title}</h2>
        <p class="modal-author">By ${book.author}</p>

        <div class="modal-specs">
          <span>★ ${book.rating} (${book.reviews} reviews)</span>
          <span>${book.pages} Pages</span>
          <span>Published ${book.year}</span>
          <span>ISBN ${book.isbn}</span>
        </div>

        <p class="modal-synopsis">${book.synopsis}</p>

        <span class="edition-label">Select Binding &amp; Edition</span>
        <div class="edition-pills">
          ${book.editions
            .map(
              (ed, idx) => `
              <button class="edition-btn ${idx === state.modalEditionIdx ? 'active' : ''}" data-ed-idx="${idx}">
                ${ed.type}
              </button>`
            )
            .join('')}
        </div>

        <div class="modal-buy-row">
          <div class="modal-price">$${price.toFixed(2)}</div>
          <button class="btn btn-primary" id="modalAddBtn">Add Edition to Bag</button>
        </div>
      </div>
    </div>
  `;

  els.bookModalBody.querySelectorAll('.edition-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modalEditionIdx = Number(btn.dataset.edIdx);
      renderModalContent(book);
    });
  });

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    addToCart(book.id, state.modalEditionIdx);
    closeBookModal();
  });
}

els.modalCloseBtn.addEventListener('click', closeBookModal);
els.bookModalBackdrop.addEventListener('click', (e) => {
  if (e.target === els.bookModalBackdrop) closeBookModal();
});

function addToCart(bookId, editionIdx = 0) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;
  const edition = book.editions[editionIdx] || book.editions[0];
  const unitPrice = Math.max(10, book.price + edition.delta);

  const existing = state.cart.find((item) => item.id === bookId && item.edition === edition.type);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: bookId, edition: edition.type, qty: 1, unitPrice });
  }

  saveState();
  renderCart();
  showToast(`Added “${book.title}” (${edition.type}) to bag`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveState();
  renderCart();
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  saveState();
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartCount.textContent = totalCount;
  els.cartDrawerSub.textContent = `${totalCount} ${totalCount === 1 ? 'volume' : 'volumes'} selected`;

  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const freeShippingThreshold = 75;
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  els.shippingBarFill.style.width = `${progress}%`;

  if (subtotal >= freeShippingThreshold) {
    els.shippingText.textContent = 'Complimentary archival express shipping unlocked ✦';
  } else {
    const remaining = (freeShippingThreshold - subtotal).toFixed(2);
    els.shippingText.textContent = `Add $${remaining} more for complimentary express shipping`;
  }

  if (state.cart.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <p>Your reading bag is currently quiet.</p>
        <p style="font-size:0.84rem; margin-top:0.4rem;">Explore our curated volumes to begin your collection.</p>
      </div>
    `;
    els.cartFooter.hidden = true;
    return;
  }

  els.cartFooter.hidden = false;
  els.cartItemsContainer.innerHTML = state.cart
    .map((item, idx) => {
      const book = BOOKS.find((b) => b.id === item.id);
      if (!book) return '';
      return `
        <div class="drawer-item">
          <div class="drawer-item-cover">
            ${renderBookCoverHTML(book)}
          </div>
          <div class="drawer-item-info">
            <div class="drawer-item-title">${book.title}</div>
            <div class="drawer-item-edition">${item.edition} · $${item.unitPrice.toFixed(2)}</div>
            <div class="drawer-item-controls">
              <div class="qty-stepper">
                <button data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <button class="remove-link" data-cart-rm="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  els.cartItemsContainer.querySelectorAll('[data-cart-dec]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.cartDec), -1))
  );
  els.cartItemsContainer.querySelectorAll('[data-cart-inc]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.cartInc), 1))
  );
  els.cartItemsContainer.querySelectorAll('[data-cart-rm]').forEach((btn) =>
    btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.cartRm)))
  );

  const hasPromo = state.promoCode === 'BOOKNEST15';
  const discount = hasPromo ? subtotal * 0.15 : 0;
  const total = Math.max(0, subtotal - discount);

  els.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  els.discountRow.hidden = !hasPromo;
  els.appliedPromoLabel.textContent = state.promoCode;
  els.cartDiscount.textContent = `-$${discount.toFixed(2)}`;
  els.cartTotal.textContent = `$${total.toFixed(2)}`;
}

els.promoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = els.promoInput.value.trim().toUpperCase();
  if (code === 'BOOKNEST15') {
    state.promoCode = code;
    saveState();
    renderCart();
    showToast('Promo code BOOKNEST15 applied (15% off)');
  } else {
    showToast('Invalid promo code. Try BOOKNEST15');
  }
});

els.checkoutBtn.addEventListener('click', () => {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  state.cart = [];
  saveState();
  renderCart();
  closeDrawer('cart');
  showToast(`Order confirmed for ${count} ${count === 1 ? 'volume' : 'volumes'}. Prepared in archival wrap!`);
});

function toggleWishlist(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  const idx = state.wishlist.indexOf(bookId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed “${book?.title}” from saved`);
  } else {
    state.wishlist.push(bookId);
    showToast(`Saved “${book?.title}” to your reading list`);
  }
  saveState();
  renderCatalog();
  renderWishlist();
}

function renderWishlist() {
  const count = state.wishlist.length;
  els.wishlistCount.textContent = count;
  els.wishlistCount.setAttribute('data-empty', count === 0 ? 'true' : 'false');
  els.wishlistDrawerSub.textContent = `${count} saved ${count === 1 ? 'volume' : 'volumes'}`;

  if (count === 0) {
    els.wishlistItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <p>No saved volumes yet.</p>
        <p style="font-size:0.84rem; margin-top:0.4rem;">Tap the heart on any edition to curate your personal list.</p>
      </div>
    `;
    return;
  }

  els.wishlistItemsContainer.innerHTML = state.wishlist
    .map((id) => {
      const book = BOOKS.find((b) => b.id === id);
      if (!book) return '';
      return `
        <div class="drawer-item">
          <div class="drawer-item-cover">${renderBookCoverHTML(book)}</div>
          <div class="drawer-item-info">
            <div class="drawer-item-title">${book.title}</div>
            <div class="drawer-item-edition">${book.author} · $${book.price.toFixed(2)}</div>
            <div class="drawer-item-controls">
              <button class="add-bag-btn" data-wl-add="${book.id}">Move to Bag</button>
              <button class="remove-link" data-wl-rm="${book.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  els.wishlistItemsContainer.querySelectorAll('[data-wl-add]').forEach((btn) =>
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.wlAdd, 0);
      closeDrawer('wishlist');
      openDrawer('cart');
    })
  );
  els.wishlistItemsContainer.querySelectorAll('[data-wl-rm]').forEach((btn) =>
    btn.addEventListener('click', () => toggleWishlist(btn.dataset.wlRm))
  );
}

function openDrawer(type) {
  if (type === 'cart') {
    els.cartBackdrop.classList.add('open');
    els.cartDrawer.classList.add('open');
  } else {
    els.wishlistBackdrop.classList.add('open');
    els.wishlistDrawer.classList.add('open');
  }
}

function closeDrawer(type) {
  if (type === 'cart') {
    els.cartBackdrop.classList.remove('open');
    els.cartDrawer.classList.remove('open');
  } else {
    els.wishlistBackdrop.classList.remove('open');
    els.wishlistDrawer.classList.remove('open');
  }
}

els.cartOpenBtn.addEventListener('click', () => openDrawer('cart'));
els.cartCloseBtn.addEventListener('click', () => closeDrawer('cart'));
els.cartBackdrop.addEventListener('click', () => closeDrawer('cart'));

els.wishlistOpenBtn.addEventListener('click', () => openDrawer('wishlist'));
els.wishlistCloseBtn.addEventListener('click', () => closeDrawer('wishlist'));
els.wishlistBackdrop.addEventListener('click', () => closeDrawer('wishlist'));

els.newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = els.newsletterEmail.value.trim();
  if (!email || !email.includes('@')) {
    els.newsletterMessage.textContent = 'Please enter a valid email address.';
    return;
  }
  els.newsletterMessage.textContent = `Welcome to The Sunday Dispatch, ${email}.`;
  els.newsletterEmail.value = '';
  showToast('Subscribed to The Sunday Dispatch');
});

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBookModal();
    closeDrawer('cart');
    closeDrawer('wishlist');
  }
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    els.searchInput.focus();
  }
});

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add('is-visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

applyTheme(state.theme);
renderHeroStage();
renderSpotlight();
renderFilterControls();
renderCatalog();
renderCart();
renderWishlist();
initScrollReveal();
