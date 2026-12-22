// এখানে আপনার Google Apps Script Web App URL (https://script.google.com/macros/s/.../exec) বসান
const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzgQLpjEMgREYyCzBK60e37LUokNNDS5cdwBqLBoaLV3YqvrNcWW3ACYwgMhqsckxU/exec";

const PRODUCTS = [
  // Cupcakes (Minimum Order: 6 Pcs)
  {
    id: 'cupcake-vanilla',
    name: 'Vanilla Cupcake (Plain)',
    category: 'cupcakes',
    price: 30,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Classic soft vanilla cupcake. ৳30/pc (Minimum order: 6 pcs = ৳180).',
    accent: '#fdf2e9'
  },
  {
    id: 'cupcake-vanilla-frosting',
    name: 'Vanilla Cupcake (With Frosting)',
    category: 'cupcakes',
    price: 70,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Soft vanilla cupcake topped with smooth frosting. ৳70/pc (Min. 6 pcs = ৳420).',
    accent: '#fae5d3'
  },
  {
    id: 'cupcake-choco',
    name: 'Chocolate Cupcake (Plain)',
    category: 'cupcakes',
    price: 40,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Rich moist chocolate cupcake. ৳40/pc (Minimum order: 6 pcs = ৳240).',
    accent: '#e6d5ce'
  },
  {
    id: 'cupcake-choco-frosting',
    name: 'Chocolate Cupcake (With Frosting)',
    category: 'cupcakes',
    price: 75,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Rich chocolate cupcake topped with creamy frosting. ৳75/pc (Min. 6 pcs = ৳450).',
    accent: '#d9c1b7'
  },
  {
    id: 'cupcake-butterscotch',
    name: 'Butterscotch Cupcake (Plain)',
    category: 'cupcakes',
    price: 40,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Warm caramel-butterscotch cupcake. ৳40/pc (Minimum order: 6 pcs = ৳240).',
    accent: '#f5e6cc'
  },
  {
    id: 'cupcake-butterscotch-frosting',
    name: 'Butterscotch Cupcake (With Frosting)',
    category: 'cupcakes',
    price: 75,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Butterscotch cupcake finished with whipped frosting. ৳75/pc (Min. 6 pcs = ৳450).',
    accent: '#f0dab3'
  },

  // Baked Treats & Desserts
  {
    id: 'brownie-min6',
    name: 'Brownie',
    category: 'brownies',
    price: 80,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Fudgy small-batch chocolate brownie. ৳80/pc (Minimum order: 6 pcs = ৳480).',
    accent: '#d8b4a0'
  },
  {
    id: 'fruit-tart-min6',
    name: 'Fruit Tart',
    category: 'tarts',
    price: 120,
    minQty: 6,
    unit: 'pc',
    tag: 'Min. 6 Pcs',
    desc: 'Crisp tart shell with cream and fresh fruit. ৳120/pc (Minimum order: 6 pcs = ৳720).',
    accent: '#f7c5cc'
  },
  {
    id: 'banana-bread-plain',
    name: 'Choco Chip Banana Bread (Plain Flavour)',
    category: 'bread',
    price: 480,
    minQty: 1,
    unit: 'Full Box',
    tag: 'Full Box',
    desc: 'Moist banana bread studded with choco chips in plain flavour.',
    accent: '#ead7b7'
  },
  {
    id: 'banana-bread-choco',
    name: 'Choco Chip Banana Bread (Chocolate Flavour)',
    category: 'bread',
    price: 500,
    minQty: 1,
    unit: 'Full Box',
    tag: 'Full Box',
    desc: 'Rich chocolate-flavoured banana bread loaded with choco chips.',
    accent: '#dec5b8'
  },

  // Whole Cakes (1 Kg)
  {
    id: 'cake-chocolate',
    name: 'Chocolate Flavour Cake (1 Kg)',
    category: 'cakes',
    price: 1800,
    minQty: 1,
    unit: '1 Kg',
    tag: '1 Kg Cake',
    desc: 'Whole 1 Kg chocolate cake. Edible print cake also available (extra charge added).',
    accent: '#e4cfc5'
  },
  {
    id: 'cake-vanilla',
    name: 'Vanilla Semi-Moist Cake (1 Kg)',
    category: 'cakes',
    price: 1600,
    minQty: 1,
    unit: '1 Kg',
    tag: '1 Kg Cake',
    desc: 'Whole 1 Kg vanilla semi-moist cake. Edible print available (extra charge added).',
    accent: '#f5efe6'
  },
  {
    id: 'cake-butterscotch',
    name: 'Butterscotch Flavour Cake (1 Kg)',
    category: 'cakes',
    price: 1700,
    minQty: 1,
    unit: '1 Kg',
    tag: '1 Kg Cake',
    desc: 'Whole 1 Kg butterscotch cake. Edible print available (extra charge added).',
    accent: '#f2e0c4'
  },
  {
    id: 'cake-roshmalai',
    name: 'Roshmalai Cake (1 Kg)',
    category: 'cakes',
    price: 1800,
    minQty: 1,
    unit: '1 Kg',
    tag: '1 Kg Cake',
    desc: 'Whole 1 Kg Roshmalai fusion cake. Edible print available (extra charge added).',
    accent: '#f3d5de'
  }
];

const DELIVERY_FEE = 120;
const state = {
  category: 'all',
  query: '',
  cart: JSON.parse(localStorage.getItem('cocoa_cloud_cart') || '[]')
};

const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartDeliveryEl = document.getElementById('cartDelivery');
const cartTotalEl = document.getElementById('cartTotal');
const openCheckoutBtn = document.getElementById('openCheckoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutForm = document.getElementById('checkoutForm');
const orderSuccess = document.getElementById('orderSuccess');

function makeSvgDataUrl(title, bg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#fff3f8"/>
      </linearGradient>
    </defs>
    <rect width="600" height="380" fill="url(#g)"/>
    <circle cx="515" cy="70" r="115" fill="#d86d9b" fill-opacity="0.18"/>
    <circle cx="95" cy="330" r="120" fill="#593425" fill-opacity="0.12"/>
    <rect x="36" y="138" width="210" height="44" rx="22" fill="#381e14"/>
    <text x="56" y="167" font-family="sans-serif" font-weight="700" font-size="20" fill="#fff7f3">${title}</text>
    <text x="38" y="226" font-family="Georgia, serif" font-size="30" fill="#241611">Cocoa Cloud</text>
    <text x="38" y="258" font-family="sans-serif" font-size="15" fill="#625048">Small-Batch Bakehouse • Fresh Daily</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function formatBDT(amount) {
  return '৳' + amount.toLocaleString('en-US');
}

function saveCart() {
  localStorage.setItem('cocoa_cloud_cart', JSON.stringify(state.cart));
}

function renderProducts() {
  const q = state.query.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchCat = state.category === 'all' || p.category === state.category;
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (!filtered.length) {
    productGrid.innerHTML = '<p>No treats match that filter right now.</p>';
    return;
  }

  productGrid.innerHTML = filtered.map(p => {
    const priceLabel = p.minQty > 1 ? `${formatBDT(p.price)} / ${p.unit}` : `${formatBDT(p.price)}`;
    const btnLabel = p.minQty > 1 ? `Add ${p.minQty} Pcs` : 'Add to Cart';
    return `
      <article class="product-card">
        <img src="${makeSvgDataUrl(p.tag, p.accent)}" alt="${p.name}" />
        <div class="product-body">
          <div class="product-meta">
            <span>${p.category}</span>
            <span>${p.tag}</span>
          </div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-foot">
            <span class="price">${priceLabel}</span>
            <div class="add-actions">
              <button type="button" class="btn primary" data-add="${p.id}">${btnLabel}</button>
              ${p.minQty > 1 ? `<button type="button" class="btn extra-one" data-add-one="${p.id}" title="Add 1 extra piece">+1</button>` : ''}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function addToCart(id, step = null) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const minQty = product.minQty || 1;
  const addAmount = step ?? minQty;

  const existing = state.cart.find(item => item.id === id);
  if (existing) {
    existing.qty += addAmount;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: Math.max(minQty, addAmount),
      minQty
    });
  }
  saveCart();
  renderCart();
}

function updateQty(id, delta) {
  state.cart = state.cart
    .map(item => {
      if (item.id !== id) return item;
      const nextQty = item.qty + delta;
      if (nextQty < (item.minQty || 1)) return { ...item, qty: 0 };
      return { ...item, qty: nextQty };
    })
    .filter(item => item.qty > 0);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  cartCountEl.textContent = count;
  cartSubtotalEl.textContent = formatBDT(subtotal);
  cartDeliveryEl.textContent = formatBDT(delivery);
  cartTotalEl.textContent = formatBDT(total);
  document.getElementById('checkoutTotal').textContent = formatBDT(total);
  openCheckoutBtn.disabled = state.cart.length === 0;

  if (!state.cart.length) {
    cartItemsEl.innerHTML = '<p style="color:#625048;">Your box is empty. Add a pastry to start.</p>';
    return;
  }

  cartItemsEl.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div style="font-size:0.84rem;color:#625048;">
          ${formatBDT(item.price)} each ${item.minQty > 1 ? `(Min. ${item.minQty})` : ''}
        </div>
      </div>
      <div class="qty-controls">
        <button type="button" data-qty="${item.id}" data-delta="-1">−</button>
        <span>${item.qty}</span>
        <button type="button" data-qty="${item.id}" data-delta="1">+</button>
      </div>
    </div>
  `).join('');
}

function setDrawer(open) {
  cartDrawer.classList.toggle('open', open);
  cartBackdrop.classList.toggle('open', open);
}

productGrid.addEventListener('click', e => {
  const addOneBtn = e.target.closest('[data-add-one]');
  if (addOneBtn) {
    addToCart(addOneBtn.dataset.addOne, 1);
    setDrawer(true);
    return;
  }

  const btn = e.target.closest('[data-add]');
  if (btn) {
    addToCart(btn.dataset.add);
    setDrawer(true);
    return;
  }

  const card = e.target.closest('.product-card');
  if (!card) return;

  const alreadyFocused = card.classList.contains('is-focused');
  document.querySelectorAll('.product-card').forEach(c => c.classList.remove('is-focused'));

  if (!alreadyFocused) {
    card.classList.add('is-focused');
    productGrid.classList.add('has-focus');
  } else {
    productGrid.classList.remove('has-focus');
  }
});

cartItemsEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-qty]');
  if (btn) updateQty(btn.dataset.qty, Number(btn.dataset.delta));
});

document.getElementById('categoryFilters').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.category = btn.dataset.category;
  renderProducts();
});

document.getElementById('searchInput').addEventListener('input', e => {
  state.query = e.target.value;
  renderProducts();
});

document.getElementById('openCartBtn').addEventListener('click', () => setDrawer(true));
document.getElementById('closeCartBtn').addEventListener('click', () => setDrawer(false));
cartBackdrop.addEventListener('click', () => setDrawer(false));

// Browse 1 Kg Cakes -> Scroll to shop & activate "Whole Cakes" filter
const browseCakesBtn = document.getElementById('browseCakesBtn');
if (browseCakesBtn) {
  browseCakesBtn.addEventListener('click', () => {
    state.category = 'cakes';
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.category === 'cakes');
    });
    renderProducts();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  });
}

// Signature Bake Card -> Add Chocolate Cake (1 Kg) directly
const heroAddCakeBtn = document.getElementById('heroAddCakeBtn');
if (heroAddCakeBtn) {
  heroAddCakeBtn.addEventListener('click', () => {
    addToCart('cake-chocolate', 1);
    setDrawer(true);
  });
}

openCheckoutBtn.addEventListener('click', () => {
  setDrawer(false);
  checkoutForm.hidden = false;
  orderSuccess.hidden = true;
  checkoutModal.classList.add('open');
});

document.getElementById('closeCheckoutBtn').addEventListener('click', () => {
  checkoutModal.classList.remove('open');
});

// Checkout Form Submit -> Google Sheets + Gmail Alert
checkoutForm.addEventListener('submit', async e => {
  e.preventDefault();

  const submitBtn = document.getElementById('placeOrderBtn') || checkoutForm.querySelector('button[type="submit"]');
  const phoneInput = document.getElementById('phoneInput');
  const phoneError = document.getElementById('phoneError');

  const data = new FormData(checkoutForm);
  const customerName = String(data.get('customerName') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const address = String(data.get('address') || '').trim();
  const payment = String(data.get('payment') || '');

  if (!/^01[3-9][0-9]{8}$/.test(phone)) {
    if (phoneError) {
      phoneError.textContent = 'Enter a valid 11-digit BD mobile number (01XXXXXXXXX).';
      phoneError.hidden = false;
    }
    phoneInput?.focus();
    return;
  }
  if (phoneError) phoneError.hidden = true;

  if (!state.cart.length) return;

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = subtotal > 0 ? DELIVERY_FEE : 0;
  const orderTotal = subtotal + deliveryFee;
  const itemsText = state.cart
    .map(i => `${i.name} x${i.qty} (${formatBDT(i.price * i.qty)})`)
    .join(' | ');

  const payload = {
    customerName,
    phone,
    address,
    payment,
    items: itemsText,
    subtotal,
    deliveryFee,
    orderTotal
  };

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Placing Order...';
  }

  try {
    if (!GOOGLE_SHEET_WEB_APP_URL.startsWith('https://script.google.com/')) {
      throw new Error('Missing Web App URL');
    }

    await fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });

    document.getElementById('orderSummaryText').textContent =
      `Thank you, ${customerName}! Your order (${formatBDT(orderTotal)}, ${payment}) has been sent to our kitchen for delivery to ${address}.`;
    checkoutForm.hidden = true;
    orderSuccess.hidden = false;
    checkoutForm.reset();
    state.cart = [];
    saveCart();
    renderCart();
  } catch (err) {
    alert('Could not send order right now. Please check the Web App URL and try again.');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Place Order';
    }
  }
});

document.getElementById('doneOrderBtn').addEventListener('click', () => {
  checkoutModal.classList.remove('open');
});

// Logo Preview Modal
const logoModal = document.getElementById('logoModal');
const closeLogoBtn = document.getElementById('closeLogoBtn');

document.querySelectorAll('.brand-logo, .hero-logo-preview').forEach(img => {
  img.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    logoModal.classList.add('open');
  });
});

closeLogoBtn.addEventListener('click', () => {
  logoModal.classList.remove('open');
});

logoModal.addEventListener('click', e => {
  if (e.target === logoModal) {
    logoModal.classList.remove('open');
  }
});

// Click outside any product card to clear focus
document.addEventListener('click', e => {
  if (!e.target.closest('.product-card')) {
    productGrid.classList.remove('has-focus');
    document.querySelectorAll('.product-card.is-focused').forEach(c => c.classList.remove('is-focused'));
  }
});

// Press Escape to close modal or clear focus
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    logoModal.classList.remove('open');
    checkoutModal.classList.remove('open');
    setDrawer(false);
    productGrid.classList.remove('has-focus');
    document.querySelectorAll('.product-card.is-focused').forEach(c => c.classList.remove('is-focused'));
  }
});

// Smooth pointer & touch parallax for background colors (always active)
const rootStyle = document.documentElement.style;
let targetPx = 0;
let targetPy = 0;
let currentPx = 0;
let currentPy = 0;
let rafId = null;

function updateBgTargets(clientX, clientY) {
  const w = window.innerWidth || 1;
  const h = window.innerHeight || 1;
  const mx = (clientX / w) * 100;
  const my = (clientY / h) * 100;

  targetPx = (clientX / w - 0.5) * 2;
  targetPy = (clientY / h - 0.5) * 2;

  rootStyle.setProperty('--mx', `${mx.toFixed(1)}%`);
  rootStyle.setProperty('--my', `${my.toFixed(1)}%`);

  if (!rafId) {
    rafId = requestAnimationFrame(animateBgSlide);
  }
}

function animateBgSlide() {
  currentPx += (targetPx - currentPx) * 0.12;
  currentPy += (targetPy - currentPy) * 0.12;

  rootStyle.setProperty('--px', currentPx.toFixed(3));
  rootStyle.setProperty('--py', currentPy.toFixed(3));

  if (Math.abs(targetPx - currentPx) > 0.002 || Math.abs(targetPy - currentPy) > 0.002) {
    rafId = requestAnimationFrame(animateBgSlide);
  } else {
    rafId = null;
  }
}

window.addEventListener('pointermove', e => {
  updateBgTargets(e.clientX, e.clientY);
}, { passive: true });

window.addEventListener('touchmove', e => {
  const touch = e.touches[0];
  if (touch) updateBgTargets(touch.clientX, touch.clientY);
}, { passive: true });

renderProducts();
renderCart();
