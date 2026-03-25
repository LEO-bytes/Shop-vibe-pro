/* ═══════════════════════════════════════════════════════════
   ShopVibe – Full App Logic
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── DATA ──────────────────────────────────────────────── */

const PRODUCTS = [
  { id:1, name:'Premium Wireless ANC Headphones', emoji:'🎧', category:'electronics', price:89000, oldPrice:150000, rating:4.8, reviews:2341, seller:'TechHub NG', discount:41, badge:'HOT' },
  { id:2, name:'Smart LED Fitness Watch', emoji:'⌚', category:'electronics', price:45000, oldPrice:72000, rating:4.6, reviews:1823, seller:'GadgetPro', discount:38, badge:'SALE' },
  { id:3, name:'Designer Leather Crossbody Bag', emoji:'👜', category:'fashion', price:32000, oldPrice:55000, rating:4.7, reviews:892, seller:'LuxeStyle', discount:42, badge:'NEW' },
  { id:4, name:'4K Action Camera Pro', emoji:'📷', category:'electronics', price:95000, oldPrice:140000, rating:4.9, reviews:4102, seller:'TechHub NG', discount:32, badge:'TOP' },
  { id:5, name:'Organic Vitamin C Serum', emoji:'🧴', category:'beauty', price:8500, oldPrice:15000, rating:4.5, reviews:3204, seller:'GlowUp', discount:43, badge:'SALE' },
  { id:6, name:'Ergonomic Gaming Chair', emoji:'🪑', category:'home', price:120000, oldPrice:180000, rating:4.7, reviews:654, seller:'HomeComfort', discount:33, badge:'DEAL' },
  { id:7, name:'Nike Air Max 270 React', emoji:'👟', category:'fashion', price:58000, oldPrice:85000, rating:4.8, reviews:5012, seller:'SneakerZone', discount:32, badge:'HOT' },
  { id:8, name:'Portable Bluetooth Speaker', emoji:'🔊', category:'electronics', price:25000, oldPrice:40000, rating:4.6, reviews:1567, seller:'SoundWave', discount:38, badge:'SALE' },
  { id:9, name:'Premium Lip Kit Collection', emoji:'💄', category:'beauty', price:12000, oldPrice:22000, rating:4.4, reviews:2890, seller:'GlowUp', discount:45, badge:'NEW' },
  { id:10, name:'Professional Football', emoji:'⚽', category:'sports', price:18000, oldPrice:28000, rating:4.5, reviews:763, seller:'SportKing', discount:36, badge:'DEAL' },
  { id:11, name:'Smart Home Security Camera', emoji:'📹', category:'electronics', price:35000, oldPrice:55000, rating:4.7, reviews:1102, seller:'SecureTech', discount:36, badge:'HOT' },
  { id:12, name:'Silk Floral Maxi Dress', emoji:'👗', category:'fashion', price:22000, oldPrice:38000, rating:4.6, reviews:2034, seller:'FashionPulse', discount:42, badge:'NEW' },
  { id:13, name:'Artisan Cold Brew Coffee Kit', emoji:'☕', category:'food', price:9500, oldPrice:15000, rating:4.8, reviews:891, seller:'BrewMaster', discount:37, badge:'HOT' },
  { id:14, name:'Yoga Mat Premium Non-Slip', emoji:'🧘', category:'sports', price:14000, oldPrice:22000, rating:4.7, reviews:1432, seller:'FitLife', discount:36, badge:'SALE' },
  { id:15, name:'Smart Portable Blender', emoji:'🥤', category:'home', price:28000, oldPrice:45000, rating:4.5, reviews:987, seller:'KitchenPro', discount:38, badge:'NEW' },
  { id:16, name:'LED Ring Light 18" Pro', emoji:'💡', category:'electronics', price:22000, oldPrice:35000, rating:4.6, reviews:1876, seller:'CreatorHub', discount:37, badge:'SALE' },
];

const SELLERS = [
  { id:1, name:'TechHub NG', avatar:'TH', color:'#2979ff', type:'sellers', online:true, handle:'@techhub_ng', rating:4.9, products:342 },
  { id:2, name:'GlowUp Beauty', avatar:'GB', color:'#ff4081', type:'sellers', online:true, handle:'@glowup', rating:4.8, products:156 },
  { id:3, name:'SneakerZone', avatar:'SZ', color:'#00e676', type:'sellers', online:false, handle:'@sneakerzone', rating:4.7, products:89 },
  { id:4, name:'FashionPulse', avatar:'FP', color:'#aa00ff', type:'sellers', online:true, handle:'@fashionpulse', rating:4.9, products:278 },
  { id:5, name:'ShopVibe Support', avatar:'SV', color:'#ff4d00', type:'support', online:true, handle:'@support', rating:5.0, products:0 },
  { id:6, name:'SportKing', avatar:'SK', color:'#ffbe0b', type:'sellers', online:false, handle:'@sportking', rating:4.6, products:192 },
];

const CHAT_MESSAGES = {
  1: [
    { from:'seller', text:'Hello! 👋 Welcome to TechHub NG. How can I help you today?', time:'10:30 AM', read:true },
    { from:'me', text:'Hi! I saw your ANC headphones listing. Are they original?', time:'10:31 AM', read:true },
    { from:'seller', text:'Yes! 100% original Sony WH-1000XM5. We have stock right now 🎧', time:'10:31 AM', read:true },
    { from:'seller', text:'We also offer free delivery within Lagos.', time:'10:32 AM', read:true, product: PRODUCTS[0] },
    { from:'me', text:'That\'s great! Can you do any discount on bulk purchase?', time:'10:34 AM', read:true },
    { from:'seller', text:'Yes! Buy 3+ pieces and get an extra 5% off. Would you like to place an order?', time:'10:35 AM', read:false },
  ],
  2: [
    { from:'seller', text:'Welcome to GlowUp Beauty! ✨ Check out our new arrivals!', time:'09:15 AM', read:true },
    { from:'me', text:'I want to know about your vitamin C serum ingredients', time:'09:20 AM', read:true },
    { from:'seller', text:'It contains 20% Vitamin C + Hyaluronic Acid + Niacinamide. All organic 🌿', time:'09:21 AM', read:false },
  ],
  3: [
    { from:'seller', text:'SneakerZone here. All kicks are 100% authentic!', time:'Yesterday', read:true },
    { from:'me', text:'Do you have Nike Air Max 270 in size 43?', time:'Yesterday', read:true },
    { from:'seller', text:'Let me check our inventory...', time:'Yesterday', read:true },
    { from:'seller', text:'Yes we do! Just 2 pairs left in your size 🔥', time:'Yesterday', read:true },
  ],
  4: [
    { from:'seller', text:'FashionPulse new collections are in! DM for exclusive deals 💜', time:'2 days ago', read:true },
  ],
  5: [
    { from:'seller', text:'Hi! I\'m from ShopVibe Support. How can I assist you today? 😊', time:'3 days ago', read:true },
    { from:'me', text:'My order #SV-001 hasn\'t arrived yet, it\'s been 5 days', time:'3 days ago', read:true },
    { from:'seller', text:'I apologize for the inconvenience! Let me check your order status right away.', time:'3 days ago', read:true },
    { from:'seller', text:'Your order is currently out for delivery. Expected today by 6PM 📦', time:'3 days ago', read:true },
    { from:'me', text:'Thank you for checking!', time:'3 days ago', read:true },
  ],
};

const ORDERS = [
  {
    id:'SV-8823', date:'Feb 15, 2026', status:'shipped',
    items:[{ ...PRODUCTS[0], qty:1 }, { ...PRODUCTS[4], qty:2 }],
    total:106000, delivery:'₦0', trackStep:2,
  },
  {
    id:'SV-8750', date:'Feb 10, 2026', status:'delivered',
    items:[{ ...PRODUCTS[6], qty:1 }],
    total:58000, delivery:'₦0', trackStep:4,
  },
  {
    id:'SV-8612', date:'Feb 5, 2026', status:'delivered',
    items:[{ ...PRODUCTS[1], qty:1 }, { ...PRODUCTS[7], qty:1 }],
    total:70000, delivery:'₦0', trackStep:4,
  },
  {
    id:'SV-8500', date:'Jan 28, 2026', status:'pending',
    items:[{ ...PRODUCTS[5], qty:1 }],
    total:120000, delivery:'₦3500', trackStep:0,
  },
  {
    id:'SV-8312', date:'Jan 15, 2026', status:'cancelled',
    items:[{ ...PRODUCTS[3], qty:1 }],
    total:95000, delivery:'₦0', trackStep:-1,
  },
];

const REELS = [
  { id:1, emoji:'🎧', creator:'TechHub NG', handle:'@techhub', avatar:'TH', color:'#2979ff', desc:'Check out the Sony WH-1000XM5 – these headphones are INSANE 🔥 Unboxing + first listen! #techreview #headphones', tags:['#TechReview','#HeadphonesUnboxing','#Sony'], likes:42300, comments:1820, shares:5600, products:[PRODUCTS[0]] },
  { id:2, emoji:'👟', creator:'SneakerZone', handle:'@sneakerzone', avatar:'SZ', color:'#00e676', desc:'Nike Air Max 270 React styling guide – here\'s how to rock these in 5 different fits 👟✨ #sneakerhead #outfitinspo', tags:['#Sneakerhead','#NikeAirMax','#OOTD'], likes:89200, comments:3401, shares:12400, products:[PRODUCTS[6]] },
  { id:3, emoji:'💄', creator:'GlowUp Beauty', handle:'@glowup', avatar:'GB', color:'#ff4081', desc:'Full glam using ONLY our Organic Lip Kit ✨💄 Get the look + shop the look below! #makeupgoals #lipkit', tags:['#MakeupTutorial','#LipKit','#GlowUp'], likes:156000, comments:7820, shares:28300, products:[PRODUCTS[4], PRODUCTS[8]] },
  { id:4, emoji:'⌚', creator:'GadgetPro', handle:'@gadgetpro', avatar:'GP', color:'#ffbe0b', desc:'Best fitness watch under ₦50k? This Smart LED Watch tracks EVERYTHING 💪 24/7 health monitoring, 14-day battery! #fittech #smartwatch', tags:['#FitTech','#SmartWatch','#HealthTracking'], likes:34100, comments:2103, shares:6700, products:[PRODUCTS[1]] },
  { id:5, emoji:'👗', creator:'FashionPulse', handle:'@fashionpulse', avatar:'FP', color:'#aa00ff', desc:'This Silk Floral Maxi Dress is giving everything 💜👗 Holiday vibes activated! DM to order. #fashionista #ootd', tags:['#FashionFriday','#MaxiDress','#OOTDStyle'], likes:71400, comments:4230, shares:9800, products:[PRODUCTS[11]] },
];

const NOTIFICATIONS = [
  { id:1, icon:'📦', title:'Order Shipped!', body:'Your order #SV-8823 is on its way.', time:'2 min ago', unread:true },
  { id:2, icon:'🔥', title:'Flash Sale LIVE!', body:'Up to 70% off on Electronics. Ends in 2hrs!', time:'15 min ago', unread:true },
  { id:3, icon:'💬', title:'New Message', body:'TechHub NG: "Yes! Buy 3+ pieces and get..."', time:'35 min ago', unread:true },
  { id:4, icon:'❤️', title:'Product Liked', body:'42 people liked your wishlist item.', time:'1 hr ago', unread:false },
  { id:5, icon:'🎉', title:'Points Earned!', body:'You earned 850 ShopVibe points today!', time:'2 hrs ago', unread:false },
];

/* ─── STATE ─────────────────────────────────────────────── */
let cart = [];
let wishlist = [];
let currentSection = 'home';
let currentChat = null;
let activeSlide = 0;
let isDark = true;
let notifOpen = false;
let slideInterval;
let countdownSeconds = 9900;
let chatTabFilter = 'all';
let notifEnabled = true;
let reelLikes = {};
let reelFollowing = {};

/* ─── 3D BACKGROUND CANVAS ──────────────────────────────── */
function initBgCanvas() {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.4 + 0.1;
      this.hue = Math.random() < 0.5 ? 18 : 210;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if(this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
      ctx.fillStyle = `hsla(${this.hue},80%,60%,${this.alpha})`;
      ctx.fill();
    }
  }
  
  for(let i=0; i<80; i++) particles.push(new Particle());
  
  function drawConnections() {
    for(let i=0; i<particles.length; i++) {
      for(let j=i+1; j<particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - dist/100) * 0.06;
          ctx.strokeStyle = `rgba(255,77,0,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
}

/* ─── NAVIGATION ─────────────────────────────────────────── */
function navigate(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  
  const targetSection = document.getElementById(`section-${section}`);
  if(targetSection) {
    targetSection.classList.add('active');
    currentSection = section;
  }
  
  const navBtn = document.querySelector(`[data-section="${section}"]`);
  if(navBtn) navBtn.classList.add('active');
  
  // Lazy init
  if(section === 'shop') renderShopGrid();
  if(section === 'chat') renderChatList();
  if(section === 'reels') renderReels();
  if(section === 'orders') renderOrders('all');
  
  // Close mobile sidebar
  if(window.innerWidth < 600) {
    document.getElementById('sidebar').classList.remove('mobile-open');
  }
  
  // Hide notif panel
  hideNotifPanel();
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  if(window.innerWidth < 600) {
    sb.classList.toggle('mobile-open');
  } else {
    sb.classList.toggle('collapsed');
  }
}

/* ─── HERO SLIDER ────────────────────────────────────────── */
function startSlider() {
  slideInterval = setInterval(() => {
    goSlide((activeSlide + 1) % 3);
  }, 4500);
}

function goSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  slides[activeSlide].classList.remove('active');
  dots[activeSlide].classList.remove('active');
  activeSlide = n;
  slides[activeSlide].classList.add('active');
  dots[activeSlide].classList.add('active');
}

/* ─── COUNTDOWN ──────────────────────────────────────────── */
function startCountdown() {
  function update() {
    const h = Math.floor(countdownSeconds / 3600);
    const m = Math.floor((countdownSeconds % 3600) / 60);
    const s = countdownSeconds % 60;
    const pad = n => String(n).padStart(2,'0');
    document.getElementById('cdH').textContent = pad(h);
    document.getElementById('cdM').textContent = pad(m);
    document.getElementById('cdS').textContent = pad(s);
    if(countdownSeconds > 0) {
      countdownSeconds--;
      setTimeout(update, 1000);
    }
  }
  update();
}

/* ─── PRODUCTS ───────────────────────────────────────────── */
function renderProducts(products, containerId) {
  const grid = document.getElementById(containerId);
  if(!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="product-card" onclick="openProduct(${p.id})">
      <div class="product-img">
        ${p.emoji}
        <span class="product-badge">${p.badge}</span>
        <button class="product-wishlist ${wishlist.includes(p.id)?'liked':''}"
          onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)">
          ${wishlist.includes(p.id)?'❤️':'🤍'}
        </button>
      </div>
      <div class="product-info">
        <div class="product-seller">🏪 ${p.seller}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          ★★★★★ <span>(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price-row">
          <div>
            <div class="product-price">₦${p.price.toLocaleString()}</div>
            <div class="product-price-old">₦${p.oldPrice.toLocaleString()}</div>
          </div>
          <button class="product-add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderFeatured() {
  renderProducts(PRODUCTS.slice(0,8), 'featuredGrid');
}

function renderShopGrid(filter='all', sort='default') {
  let products = filter === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.category === filter);
  if(sort === 'price-asc') products.sort((a,b) => a.price - b.price);
  if(sort === 'price-desc') products.sort((a,b) => b.price - a.price);
  if(sort === 'rating') products.sort((a,b) => b.rating - a.rating);
  if(sort === 'new') products.reverse();
  renderProducts(products, 'shopGrid');
}

function filterCat(cat) {
  document.querySelectorAll('#section-home .cat-chip').forEach(c => c.classList.remove('active'));
  event.target.classList.add('active');
  if(cat === 'all') renderFeatured();
  else renderProducts(PRODUCTS.filter(p => p.category === cat), 'featuredGrid');
}

function filterShop(cat) {
  document.querySelectorAll('#section-shop .cat-chip').forEach(c => c.classList.remove('active'));
  event.target.classList.add('active');
  renderShopGrid(cat);
}

function sortProducts(val) { renderShopGrid('all', val); }

function toggleGrid() {
  const grid = document.getElementById('shopGrid');
  if(grid.style.gridTemplateColumns.includes('160')) {
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
  } else {
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(160px, 1fr))';
  }
}

function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  const modal = document.getElementById('productModal');
  const body = document.getElementById('productModalBody');
  const discount = Math.round((1 - p.price/p.oldPrice)*100);
  const seller = SELLERS.find(s => s.name.startsWith(p.seller.split(' ')[0])) || SELLERS[0];
  
  body.innerHTML = `
    <div class="pm-img">${p.emoji}</div>
    <h2 class="pm-name">${p.name}</h2>
    <div class="pm-price-row">
      <div class="pm-price">₦${p.price.toLocaleString()}</div>
      <div class="pm-price-old">₦${p.oldPrice.toLocaleString()}</div>
      <div class="product-badge" style="position:static;border-radius:6px">${discount}% OFF</div>
    </div>
    <div class="pm-rating">
      <span class="stars">★★★★★</span>
      <strong>${p.rating}</strong>
      <span style="color:var(--text3)">(${p.reviews.toLocaleString()} reviews)</span>
    </div>
    <p class="pm-desc">High quality ${p.name} from a verified seller. Free delivery available on orders over ₦10,000. Includes 30-day return policy.</p>
    <div class="pm-seller-row" onclick="openChatWith(${seller.id}); closeModal('productModal')">
      <div class="user-avatar-sm" style="background:${seller.color}">${seller.avatar}</div>
      <div>
        <div style="font-size:13px;font-weight:600">${p.seller}</div>
        <div style="font-size:12px;color:var(--text3)">⭐ ${p.rating} · ${seller.products || 342} products</div>
      </div>
      <div style="margin-left:auto;font-size:12px;color:var(--green)">● Online</div>
    </div>
    <div class="pm-actions">
      <button class="pm-chat-btn" onclick="openChatWith(${seller.id}); closeModal('productModal')">💬 Chat Seller</button>
      <button class="pm-add-btn" onclick="addToCart(${p.id}); closeModal('productModal')">🛒 Add to Cart</button>
    </div>
  `;
  modal.classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function toggleWishlist(id, btn) {
  if(wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    btn.textContent = '🤍';
    btn.classList.remove('liked');
    showToast('💔', 'Removed', 'Removed from wishlist');
  } else {
    wishlist.push(id);
    btn.textContent = '❤️';
    btn.classList.add('liked');
    showToast('❤️', 'Saved!', 'Added to your wishlist');
  }
}

/* ─── CART ──────────────────────────────────────────────── */
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if(!product) return;
  const existing = cart.find(i => i.id === id);
  if(existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty:1 });
  }
  updateCartBadges();
  renderCartItems();
  showToast('🛒', 'Added to Cart!', `${product.name.slice(0,30)}...`);
  
  // Animate button
  const btn = event.target;
  btn.style.transform = 'scale(0.8) rotate(360deg)';
  setTimeout(() => { btn.style.transform = ''; }, 400);
}

function updateCartBadges() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartTopBadge').textContent = count;
}

function renderCartItems() {
  const el = document.getElementById('cartItems');
  if(!el) return;
  
  if(cart.length === 0) {
    el.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <button class="btn-primary" onclick="navigate('shop')">Start Shopping</button>
      </div>`;
    updateCartSummary();
    return;
  }
  
  el.innerHTML = cart.map(item => `
    <div class="cart-item" id="cartItem-${item.id}">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-seller">🏪 ${item.seller}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <div>
        <div class="cart-item-price">₦${(item.price * item.qty).toLocaleString()}</div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
      </div>
    </div>
  `).join('');
  
  updateCartSummary();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) removeFromCart(id);
  else { updateCartBadges(); renderCartItems(); }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartBadges();
  renderCartItems();
}

let promoApplied = false;
function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if(code === 'SHOPVIBE10') {
    promoApplied = true;
    showToast('🎉', 'Promo Applied!', '10% discount added');
    updateCartSummary();
  } else if(code === 'FIRSTORDER') {
    promoApplied = true;
    showToast('🎉', 'Promo Applied!', '15% discount added');
    updateCartSummary();
  } else {
    showToast('❌', 'Invalid Code', 'Try SHOPVIBE10 or FIRSTORDER');
  }
}

function updateCartSummary() {
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal > 10000 ? 0 : 3500;
  const disc = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + delivery - disc;
  
  document.getElementById('subtotal').textContent = `₦${subtotal.toLocaleString()}`;
  document.getElementById('delivery').textContent = delivery === 0 ? 'FREE' : `₦${delivery.toLocaleString()}`;
  document.getElementById('discount').textContent = `-₦${disc.toLocaleString()}`;
  document.getElementById('total').textContent = `₦${total.toLocaleString()}`;
}

function checkout() {
  if(cart.length === 0) {
    showToast('⚠️', 'Cart Empty', 'Add items before checking out');
    return;
  }
  // Add a fake order
  const newOrder = {
    id: `SV-${8900 + Math.floor(Math.random()*100)}`,
    date: new Date().toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'}),
    status:'pending',
    items: [...cart],
    total: cart.reduce((s,i) => s+i.price*i.qty, 0),
    delivery:'₦0', trackStep:0,
  };
  ORDERS.unshift(newOrder);
  cart = [];
  promoApplied = false;
  updateCartBadges();
  renderCartItems();
  document.getElementById('successModal').classList.remove('hidden');
}

/* ─── CHAT ──────────────────────────────────────────────── */
function renderChatList(filter='all', search='') {
  const list = document.getElementById('chatList');
  let sellers = SELLERS.filter(s => {
    if(filter === 'all') return true;
    return s.type === filter;
  }).filter(s => {
    if(!search) return true;
    return s.name.toLowerCase().includes(search.toLowerCase());
  });
  
  list.innerHTML = sellers.map(s => {
    const msgs = CHAT_MESSAGES[s.id] || [];
    const last = msgs[msgs.length-1];
    const unread = msgs.filter(m => !m.read && m.from === 'seller').length;
    return `
      <div class="chat-list-item ${currentChat === s.id ? 'active' : ''}" onclick="openChatWith(${s.id})">
        <div class="chat-list-avatar" style="background:${s.color}">
          ${s.avatar}
          ${s.online ? '<div class="chat-online-dot"></div>' : ''}
        </div>
        <div class="chat-list-info">
          <div class="chat-list-name">${s.name}</div>
          <div class="chat-list-preview">${last ? last.text.slice(0,35)+'…' : 'Start a conversation'}</div>
        </div>
        <div class="chat-list-meta">
          <div class="chat-list-time">${last ? last.time : ''}</div>
          ${unread > 0 ? `<div class="chat-list-unread">${unread}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function openChatWith(sellerId) {
  navigate('chat');
  currentChat = sellerId;
  const seller = SELLERS.find(s => s.id === sellerId);
  if(!seller) return;
  
  // Mark as read
  if(CHAT_MESSAGES[sellerId]) {
    CHAT_MESSAGES[sellerId].forEach(m => m.read = true);
  }
  
  renderChatList(chatTabFilter);
  updateChatBadge();
  
  // Show active chat
  document.getElementById('chatEmptyState').classList.add('hidden');
  const chatActive = document.getElementById('chatActive');
  chatActive.classList.remove('hidden');
  
  // Header
  document.getElementById('chatWinHeader').innerHTML = `
    <div class="chat-list-avatar" style="background:${seller.color}">
      ${seller.avatar}
      ${seller.online ? '<div class="chat-online-dot"></div>' : ''}
    </div>
    <div style="flex:1">
      <div style="font-weight:600;font-size:15px">${seller.name}</div>
      <div style="font-size:12px;color:${seller.online?'var(--green)':'var(--text3)'}">
        ${seller.online ? '● Online' : '○ Offline'}
      </div>
    </div>
    <button class="icon-btn" onclick="toggleChatInfo()" style="width:36px;height:36px;font-size:14px">ℹ️</button>
    <button class="icon-btn" style="width:36px;height:36px;font-size:14px" onclick="callSeller()">📞</button>
  `;
  
  renderMessages(sellerId);
  renderChatInfo(seller);
  
  // Simulate typing after 2s
  if(seller.online) simulateTyping(sellerId);
}

function renderMessages(sellerId) {
  const container = document.getElementById('chatMessages');
  const msgs = CHAT_MESSAGES[sellerId] || [];
  
  container.innerHTML = msgs.map(m => {
    const isMe = m.from === 'me';
    return `
      <div class="msg-bubble ${isMe ? 'sent' : 'received'}">
        ${m.text}
        ${m.product ? `
          <div class="msg-product-card" onclick="openProduct(${m.product.id})">
            <div class="msg-product-img">${m.product.emoji}</div>
            <div class="msg-product-info">
              <div class="name">${m.product.name.slice(0,25)}…</div>
              <div class="price">₦${m.product.price.toLocaleString()}</div>
            </div>
            <div style="margin-left:auto;font-size:12px;color:var(--accent)">View →</div>
          </div>
        ` : ''}
        <div class="msg-time">${m.time} ${isMe ? (m.read ? '✓✓' : '✓') : ''}</div>
      </div>
    `;
  }).join('');
  
  container.scrollTop = container.scrollHeight;
}

let typingTimeout;
function simulateTyping(sellerId) {
  const container = document.getElementById('chatMessages');
  if(!container) return;
  
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => {
    const typing = document.createElement('div');
    typing.id = 'typingIndicator';
    typing.className = 'msg-bubble received';
    typing.innerHTML = `
      <div class="chat-typing">
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
      </div>`;
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
    
    setTimeout(() => {
      const ti = document.getElementById('typingIndicator');
      if(ti) ti.remove();
    }, 3000);
  }, 3000);
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if(!text || !currentChat) return;
  
  input.value = '';
  
  if(!CHAT_MESSAGES[currentChat]) CHAT_MESSAGES[currentChat] = [];
  
  const now = new Date();
  CHAT_MESSAGES[currentChat].push({
    from: 'me',
    text,
    time: now.toLocaleTimeString('en-US', {hour:'2-digit', minute:'2-digit'}),
    read: false,
  });
  
  renderMessages(currentChat);
  renderChatList(chatTabFilter);
  
  // Auto-reply
  setTimeout(() => {
    const replies = [
      'Thanks for your message! I\'ll get back to you shortly 😊',
      'Great question! Let me check that for you.',
      'Sure! We have that in stock. Would you like to place an order?',
      'We offer free delivery on all orders above ₦10,000!',
      'Please hold on, let me confirm the availability.',
      '✅ Done! Your order has been noted. Check your Orders section.',
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    CHAT_MESSAGES[currentChat].push({
      from: 'seller',
      text: reply,
      time: new Date().toLocaleTimeString('en-US', {hour:'2-digit',minute:'2-digit'}),
      read: false,
    });
    renderMessages(currentChat);
    renderChatList(chatTabFilter);
    
    // Show notification
    const seller = SELLERS.find(s => s.id === currentChat);
    if(seller && currentSection !== 'chat') {
      showToast('💬', `${seller.name}`, reply.slice(0,40) + '…');
      addNotification('💬', 'New Message', `${seller.name}: ${reply.slice(0,40)}…`);
    }
  }, 1500 + Math.random() * 2000);
}

function switchChatTab(tab, btn) {
  chatTabFilter = tab;
  document.querySelectorAll('.chat-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderChatList(tab);
}

function searchChats(val) {
  renderChatList(chatTabFilter, val);
}

function updateChatBadge() {
  const unread = SELLERS.reduce((sum, s) => {
    const msgs = CHAT_MESSAGES[s.id] || [];
    return sum + msgs.filter(m => !m.read && m.from === 'seller').length;
  }, 0);
  document.getElementById('chatBadge').textContent = unread || '';
}

function toggleChatInfo() {
  const panel = document.getElementById('chatInfoPanel');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function renderChatInfo(seller) {
  const panel = document.getElementById('chatInfoContent');
  const sellerProds = PRODUCTS.filter(p => p.seller.startsWith(seller.name.split(' ')[0])).slice(0,3);
  panel.innerHTML = `
    <div style="text-align:center;padding:16px 0;border-bottom:1px solid var(--border);margin-bottom:16px">
      <div class="chat-list-avatar" style="background:${seller.color};width:56px;height:56px;margin:0 auto 8px;font-size:20px">${seller.avatar}</div>
      <div style="font-weight:700;font-size:15px">${seller.name}</div>
      <div style="font-size:12px;color:var(--text3)">${seller.handle}</div>
      <div style="font-size:12px;color:var(--accent3);margin-top:4px">⭐ ${seller.rating} rating</div>
    </div>
    <div style="font-weight:600;font-size:13px;margin-bottom:10px">Products</div>
    ${sellerProds.map(p => `
      <div class="reel-product-item" onclick="openProduct(${p.id})">
        <span class="reel-product-emoji">${p.emoji}</span>
        <div class="reel-product-info">
          <div class="rp-name">${p.name.slice(0,20)}…</div>
          <div class="rp-price">₦${p.price.toLocaleString()}</div>
        </div>
      </div>
    `).join('')}
    <button class="btn-primary" style="width:100%;margin-top:14px" onclick="addToCart(${sellerProds[0]?.id})">Quick Order</button>
  `;
}

function newChat() {
  document.getElementById('newChatModal').classList.remove('hidden');
  searchNewChat('');
}

function searchNewChat(val) {
  const results = document.getElementById('newChatResults');
  const filtered = SELLERS.filter(s =>
    !val || s.name.toLowerCase().includes(val.toLowerCase())
  );
  results.innerHTML = filtered.map(s => `
    <div class="chat-list-item" onclick="openChatWith(${s.id}); closeModal('newChatModal')" style="cursor:pointer">
      <div class="chat-list-avatar" style="background:${s.color};width:40px;height:40px">${s.avatar}</div>
      <div>
        <div class="chat-list-name">${s.name}</div>
        <div style="font-size:12px;color:var(--text3)">${s.handle}</div>
      </div>
      ${s.online ? '<div style="color:var(--green);font-size:12px;margin-left:auto">● Online</div>' : ''}
    </div>
  `).join('');
}

function shareProduct() {
  if(!currentChat) return;
  const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
  if(!CHAT_MESSAGES[currentChat]) CHAT_MESSAGES[currentChat] = [];
  CHAT_MESSAGES[currentChat].push({
    from: 'me',
    text: 'Check out this product!',
    time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}),
    read: false,
    product,
  });
  renderMessages(currentChat);
}

function shareLocation() {
  if(!currentChat) return;
  if(!CHAT_MESSAGES[currentChat]) CHAT_MESSAGES[currentChat] = [];
  CHAT_MESSAGES[currentChat].push({
    from: 'me',
    text: '📍 My Location: Victoria Island, Lagos, Nigeria',
    time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}),
    read: false,
  });
  renderMessages(currentChat);
}

const EMOJIS = ['😊','😂','🔥','❤️','👍','😍','🎉','💯','😭','🤩','💪','🙏','✨','😎','🥳','💜','🎁','👏','🤑','💬'];
function toggleEmoji() {
  const picker = document.getElementById('emojiPicker');
  picker.classList.toggle('hidden');
  if(!picker.innerHTML.includes('span')) {
    picker.innerHTML = EMOJIS.map(e =>
      `<span onclick="addEmoji('${e}')">${e}</span>`
    ).join('');
  }
}

function addEmoji(e) {
  const input = document.getElementById('chatInput');
  input.value += e;
  input.focus();
  document.getElementById('emojiPicker').classList.add('hidden');
}

function callSeller() {
  showToast('📞', 'Calling…', 'Connecting to seller via VoIP');
}

/* ─── REELS ──────────────────────────────────────────────── */
function renderReels(tab='foryou') {
  renderReelCreators();
  renderReelsFeed();
  renderTrendingTags();
  renderReelProducts();
}

function renderReelCreators() {
  const el = document.getElementById('reelCreators');
  if(!el) return;
  el.innerHTML = SELLERS.map(s => `
    <div class="creator-item">
      <div class="creator-avatar" style="background:${s.color}">${s.avatar}</div>
      <div class="creator-info">
        <div class="name">${s.name}</div>
        <div class="followers">${Math.floor(Math.random()*500+50)}K followers</div>
      </div>
      <button class="follow-btn ${reelFollowing[s.id]?'following':''}"
        onclick="toggleFollow(${s.id}, this)">
        ${reelFollowing[s.id]?'Following':'Follow'}
      </button>
    </div>
  `).join('');
}

function toggleFollow(id, btn) {
  reelFollowing[id] = !reelFollowing[id];
  btn.classList.toggle('following');
  btn.textContent = reelFollowing[id] ? 'Following' : 'Follow';
  if(reelFollowing[id]) showToast('✅', 'Following!', 'You are now following this creator');
}

function renderReelsFeed() {
  const feed = document.getElementById('reelsFeed');
  if(!feed) return;
  feed.innerHTML = REELS.map(r => `
    <div class="reel-card">
      <div class="reel-video" onclick="togglePlay(${r.id}, this)">
        <span style="font-size:80px;z-index:0">${r.emoji}</span>
        <div class="reel-video-overlay"></div>
        <div class="reel-play-btn" id="playBtn-${r.id}">▶</div>
      </div>
      <div class="reel-info">
        <div class="reel-creator-row">
          <div class="reel-creator-avatar" style="background:${r.color}">${r.avatar}</div>
          <div>
            <div class="reel-creator-name">${r.creator}</div>
            <div class="reel-creator-handle">${r.handle}</div>
          </div>
          <button class="follow-btn ${reelFollowing['r'+r.id]?'following':''}"
            style="margin-left:auto"
            onclick="toggleReelFollow('r${r.id}', this)">
            ${reelFollowing['r'+r.id]?'Following':'Follow'}
          </button>
        </div>
        <p class="reel-desc">${r.desc}</p>
        <div class="reel-tags">${r.tags.map(t=>`<span class="reel-tag">${t}</span>`).join('')}</div>
        <div class="reel-actions">
          <button class="reel-action-btn ${reelLikes[r.id]?'liked':''}" onclick="likeReel(${r.id}, this)">
            ${reelLikes[r.id]?'❤️':'🤍'} ${formatNum(r.likes + (reelLikes[r.id]?1:0))}
          </button>
          <button class="reel-action-btn" onclick="commentReel(${r.id})">💬 ${formatNum(r.comments)}</button>
          <button class="reel-action-btn" onclick="shareReel(${r.id})">↗️ ${formatNum(r.shares)}</button>
          <button class="reel-shop-btn" onclick="openProduct(${r.products[0].id})">🛒 Shop Now</button>
        </div>
      </div>
    </div>
  `).join('');
}

function togglePlay(id, el) {
  const btn = document.getElementById(`playBtn-${id}`);
  if(btn.textContent === '▶') {
    btn.textContent = '⏸';
    btn.style.background = 'rgba(255,77,0,0.5)';
    showToast('🎵', 'Now Playing', `ShopReel #${id}`);
  } else {
    btn.textContent = '▶';
    btn.style.background = '';
  }
}

function likeReel(id, btn) {
  reelLikes[id] = !reelLikes[id];
  const reel = REELS.find(r => r.id === id);
  btn.innerHTML = `${reelLikes[id]?'❤️':'🤍'} ${formatNum(reel.likes + (reelLikes[id]?1:0))}`;
  btn.classList.toggle('liked');
}

function commentReel(id) {
  showToast('💬', 'Comments', 'Comments section coming soon!');
}

function shareReel(id) {
  showToast('↗️', 'Shared!', 'Reel link copied to clipboard');
}

function toggleReelFollow(id, btn) {
  reelFollowing[id] = !reelFollowing[id];
  btn.textContent = reelFollowing[id] ? 'Following' : 'Follow';
  btn.classList.toggle('following');
}

function switchReelTab(tab, btn) {
  document.querySelectorAll('.reel-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderReelsFeed();
}

function renderTrendingTags() {
  const tags = [
    ['#TechReview','2.4M posts'],['#OOTD','8.1M posts'],['#MakeupTutorial','12M posts'],
    ['#FitLife','5.6M posts'],['#FlashSale','1.9M posts'],['#Unboxing','3.3M posts'],
  ];
  const el = document.getElementById('trendingTags');
  if(el) el.innerHTML = tags.map(([name,count]) => `
    <div class="trending-tag-item">
      <span class="tag-name">${name}</span>
      <span class="tag-count">${count}</span>
    </div>
  `).join('');
}

function renderReelProducts() {
  const el = document.getElementById('reelProducts');
  if(el) el.innerHTML = PRODUCTS.slice(0,5).map(p => `
    <div class="reel-product-item" onclick="openProduct(${p.id})">
      <span class="reel-product-emoji">${p.emoji}</span>
      <div class="reel-product-info">
        <div class="rp-name">${p.name.slice(0,18)}…</div>
        <div class="rp-price">₦${p.price.toLocaleString()}</div>
      </div>
      <button class="qty-btn" onclick="event.stopPropagation();addToCart(${p.id})" style="width:28px;height:28px;flex-shrink:0">+</button>
    </div>
  `).join('');
}

/* ─── ORDERS ─────────────────────────────────────────────── */
const TRACK_STEPS = ['Confirmed','Packed','Shipped','Out for Delivery','Delivered'];

function renderOrders(status='all') {
  const list = document.getElementById('ordersList');
  if(!list) return;
  
  const filtered = status === 'all' ? ORDERS : ORDERS.filter(o => o.status === status);
  
  if(filtered.length === 0) {
    list.innerHTML = `<div class="empty-cart"><div class="empty-icon">📦</div><p>No ${status} orders</p></div>`;
    return;
  }
  
  list.innerHTML = filtered.map(order => `
    <div class="order-card">
      <div class="order-header">
        <div>
          <div style="font-weight:700;font-size:15px">Order ${order.id}</div>
          <div class="order-date">${order.date}</div>
        </div>
        <span class="order-status status-${order.status}">
          ${order.status === 'pending' ? '⏳' : order.status === 'shipped' ? '🚚' : order.status === 'delivered' ? '✅' : '❌'}
          ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      </div>
      
      ${order.status !== 'cancelled' ? `
        <div class="tracking-bar">
          ${TRACK_STEPS.map((step, i) => `
            <div class="track-step ${i < order.trackStep ? 'done' : i === order.trackStep ? 'active' : ''}">
              <div class="track-dot">
                ${i < order.trackStep ? '✓' : i === order.trackStep ? '●' : '○'}
              </div>
              <span class="track-label">${step}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      <div class="order-items-row">
        ${order.items.map(item => `
          <div class="order-item-chip">
            <span class="oi-emoji">${item.emoji}</span>
            <span>${item.name.slice(0,18)}… ×${item.qty}</span>
          </div>
        `).join('')}
      </div>
      
      <div class="order-footer">
        <div class="order-total">₦${order.total.toLocaleString()}</div>
        <div class="order-actions">
          ${order.status === 'shipped' ? `<button class="order-track-btn" onclick="trackOrder('${order.id}')">📍 Track Live</button>` : ''}
          ${order.status === 'delivered' ? `<button class="order-track-btn" onclick="reviewOrder('${order.id}')">⭐ Review</button>` : ''}
          <button class="order-reorder-btn" onclick="reorder(${JSON.stringify(order.items.map(i=>i.id))})">🔄 Reorder</button>
          <button class="order-reorder-btn" onclick="chatSupport('${order.id}')">💬 Help</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterOrders(status, btn) {
  document.querySelectorAll('.order-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderOrders(status);
}

function trackOrder(id) {
  showToast('📍', `Tracking ${id}`, 'Live tracking map opened!');
  navigate('orders');
}

function reviewOrder(id) {
  showToast('⭐', 'Leave a Review', `Rate your experience for ${id}`);
}

function reorder(ids) {
  ids.forEach(id => addToCart(id));
  showToast('🛒', 'Reordered!', 'Items added to your cart');
}

function chatSupport(orderId) {
  openChatWith(5); // Support chat
  setTimeout(() => {
    const input = document.getElementById('chatInput');
    if(input) input.value = `Hi! I need help with order ${orderId}`;
  }, 500);
}

/* ─── ACTIVITY FEED ──────────────────────────────────────── */
const ACTIVITIES = [
  { user:'Sarah O.', action:'just bought', product:'🎧 ANC Headphones', color:'#2979ff' },
  { user:'Emeka K.', action:'reviewed ★★★★★', product:'👟 Nike Air Max', color:'#00e676' },
  { user:'Amara N.', action:'added to cart', product:'💄 Lip Kit', color:'#ff4081' },
  { user:'Chidi B.', action:'just bought', product:'⌚ Smart Watch', color:'#ffbe0b' },
  { user:'Fatima S.', action:'is live selling', product:'📱 iPhone deals', color:'#aa00ff' },
];

function renderActivityFeed() {
  const feed = document.getElementById('activityFeed');
  if(!feed) return;
  
  function addActivity() {
    const a = ACTIVITIES[Math.floor(Math.random() * ACTIVITIES.length)];
    const mins = Math.floor(Math.random() * 5) + 1;
    const item = document.createElement('div');
    item.className = 'activity-item';
    item.innerHTML = `
      <div class="activity-avatar" style="background:${a.color}">${a.user.charAt(0)}</div>
      <div class="activity-text"><strong>${a.user}</strong> ${a.action}: ${a.product}</div>
      <div class="activity-time">${mins}m ago</div>
    `;
    feed.insertBefore(item, feed.firstChild);
    if(feed.children.length > 6) feed.removeChild(feed.lastChild);
  }
  
  // Add initial 4
  for(let i=0; i<4; i++) addActivity();
  setInterval(addActivity, 4000);
}

/* ─── NOTIFICATIONS ──────────────────────────────────────── */
let toastQueue = [];
let toastActive = false;

function showToast(icon, title, msg) {
  if(!notifEnabled) return;
  
  toastQueue.push({ icon, title, msg });
  if(!toastActive) processToast();
}

function processToast() {
  if(toastQueue.length === 0) { toastActive = false; return; }
  toastActive = true;
  const { icon, title, msg } = toastQueue.shift();
  
  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMsg').textContent = msg;
  
  const toast = document.getElementById('notificationToast');
  toast.classList.remove('hidden');
  toast.style.animation = 'none';
  toast.offsetHeight;
  toast.style.animation = '';
  
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    hideToast();
    setTimeout(processToast, 300);
  }, 3500);
}

function hideToast() {
  document.getElementById('notificationToast').classList.add('hidden');
}

function addNotification(icon, title, body) {
  NOTIFICATIONS.unshift({
    id: Date.now(), icon, title, body,
    time: 'Just now', unread: true
  });
  
  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;
  document.getElementById('bellBadge').textContent = unreadCount;
}

function toggleNotifPanel() {
  const panel = document.getElementById('notifPanel');
  notifOpen = !notifOpen;
  panel.classList.toggle('hidden', !notifOpen);
  if(notifOpen) renderNotifPanel();
}

function hideNotifPanel() {
  notifOpen = false;
  document.getElementById('notifPanel')?.classList.add('hidden');
}

function renderNotifPanel() {
  const list = document.getElementById('notifList');
  list.innerHTML = NOTIFICATIONS.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}" onclick="markRead(${n.id})">
      <div class="notif-icon-wrap">${n.icon}</div>
      <div class="notif-text">
        <div class="notif-title">${n.title}</div>
        <div class="notif-body">${n.body}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread ? '<div class="notif-dot"></div>' : ''}
    </div>
  `).join('');
}

function markRead(id) {
  const n = NOTIFICATIONS.find(x => x.id === id);
  if(n) n.unread = false;
  renderNotifPanel();
  const unread = NOTIFICATIONS.filter(x => x.unread).length;
  document.getElementById('bellBadge').textContent = unread || '';
}

function clearAllNotifs() {
  NOTIFICATIONS.forEach(n => n.unread = false);
  document.getElementById('bellBadge').textContent = '';
  renderNotifPanel();
}

/* ─── PROFILE ─────────────────────────────────────────────── */
function editProfile() {
  showToast('✏️', 'Edit Profile', 'Profile editor coming soon!');
}
function addPayment() {
  showToast('💳', 'Add Payment', 'Payment method editor coming soon!');
}
function addAddress() {
  showToast('📍', 'Add Address', 'Address book editor coming soon!');
}
function toggleNotifications(cb) {
  notifEnabled = cb.checked;
  showToast(notifEnabled ? '🔔' : '🔕', 'Notifications', notifEnabled ? 'Notifications enabled' : 'Notifications muted');
}
function toggle2FA(cb) {
  showToast('🔒', '2FA Security', cb.checked ? '2FA enabled successfully' : '2FA disabled');
}

/* ─── THEME ──────────────────────────────────────────────── */
function toggleTheme() {
  isDark = !isDark;
  document.body.dataset.theme = isDark ? '' : 'light';
  document.getElementById('themeIcon').textContent = isDark ? '🌙' : '☀️';
  const toggle = document.getElementById('darkModeToggle');
  if(toggle) toggle.checked = !isDark;
  showToast(isDark ? '🌙' : '☀️', 'Theme Changed', isDark ? 'Dark mode on' : 'Light mode on');
}

/* ─── SEARCH ─────────────────────────────────────────────── */
function handleSearch(val) {
  if(!val.trim()) return;
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(val.toLowerCase()) ||
    p.category.toLowerCase().includes(val.toLowerCase()) ||
    p.seller.toLowerCase().includes(val.toLowerCase())
  );
  if(results.length > 0) {
    navigate('shop');
    renderProducts(results, 'shopGrid');
  }
}

/* ─── LIVE NOTIFICATIONS ─────────────────────────────────── */
const AUTO_NOTIFS = [
  { icon:'🔥', title:'Flash Deal!', msg:'50% off Samsung Galaxy Buds – only 3 left!' },
  { icon:'💬', title:'New Message', msg:'GlowUp Beauty: "New serum collection just dropped!"' },
  { icon:'📦', title:'Order Update', msg:'Your order SV-8823 is 2km away!' },
  { icon:'❤️', title:'Trending Now', msg:'Nike Air Max 270 is trending in your area' },
  { icon:'🎁', title:'Special Offer', msg:'Use code SHOPVIBE10 for 10% off today!' },
];

function startAutoNotifs() {
  let i = 0;
  setInterval(() => {
    const n = AUTO_NOTIFS[i % AUTO_NOTIFS.length];
    showToast(n.icon, n.title, n.msg);
    addNotification(n.icon, n.title, n.msg);
    i++;
  }, 12000);
}

/* ─── UTILS ──────────────────────────────────────────────── */
function formatNum(n) {
  if(n >= 1000000) return (n/1000000).toFixed(1) + 'M';
  if(n >= 1000) return (n/1000).toFixed(1) + 'K';
  return n;
}

/* ─── INIT ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initBgCanvas();
  renderFeatured();
  renderActivityFeed();
  startSlider();
  startCountdown();
  updateChatBadge();
  
  // First-load welcome toast
  setTimeout(() => {
    showToast('👋', 'Welcome to ShopVibe!', 'Best deals await you today. Use code SHOPVIBE10 for 10% off!');
    addNotification('👋', 'Welcome to ShopVibe!', 'Best deals await you today!');
  }, 1500);
  
  // Start auto notifications
  startAutoNotifs();
  
  // Close notif panel on outside click
  document.addEventListener('click', (e) => {
    const panel = document.getElementById('notifPanel');
    const bellBtn = e.target.closest('.icon-btn');
    if(!panel?.contains(e.target) && !bellBtn && notifOpen) {
      hideNotifPanel();
    }
    // Close emoji picker
    if(!e.target.closest('.chat-emoji-btn') && !e.target.closest('.emoji-picker')) {
      document.getElementById('emojiPicker')?.classList.add('hidden');
    }
  });
  
  // Modal close on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if(e.target === overlay) {
        overlay.classList.add('hidden');
      }
    });
  });
  
  console.log('%cShopVibe v1.0 🛍️', 'color:#ff4d00;font-size:20px;font-weight:800');
  initSession();
});

/* ─── SESSION INIT ──────────────────────────────────────── */
function initSession() {
  const user = JSON.parse(sessionStorage.getItem('sv_user') || '{}');
  const name = user.name || 'Guest';
  const initials = name.split(' ').map(w=>w[0]||'').join('').slice(0,2).toUpperCase();
  const el = document.getElementById('sidebarName');
  const av = document.getElementById('sidebarAvatar');
  const topAv = document.querySelector('.topbar-avatar');
  if(el) el.textContent = name;
  if(av) av.textContent = initials;
  if(topAv) topAv.textContent = initials;
}

function appLogout() {
  if(confirm('Are you sure you want to logout?')) {
    sessionStorage.removeItem('sv_user');
    window.location.href = 'login.html';
  }
}
