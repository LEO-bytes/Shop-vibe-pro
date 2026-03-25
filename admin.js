'use strict';

/* ─── Auth guard ───────────────────────────────── */
const adminSession = sessionStorage.getItem('sv_admin');
if(!adminSession) { window.location.href = 'login.html'; }
const adminData = adminSession ? JSON.parse(adminSession) : {};
document.getElementById('adminName').textContent = adminData.username || 'Admin';

/* ─── Data ──────────────────────────────────────── */
let PRODUCTS = JSON.parse(localStorage.getItem('sv_products') || 'null') || [
  {id:1,name:'Premium Wireless ANC Headphones',emoji:'🎧',category:'electronics',price:89000,oldPrice:150000,rating:4.8,reviews:2341,seller:'TechHub NG',badge:'HOT',stock:'in_stock',desc:'High-quality ANC headphones with 30hr battery.'},
  {id:2,name:'Smart LED Fitness Watch',emoji:'⌚',category:'electronics',price:45000,oldPrice:72000,rating:4.6,reviews:1823,seller:'GadgetPro',badge:'SALE',stock:'in_stock',desc:'Track fitness 24/7 with this smart watch.'},
  {id:3,name:'Designer Leather Crossbody Bag',emoji:'👜',category:'fashion',price:32000,oldPrice:55000,rating:4.7,reviews:892,seller:'LuxeStyle',badge:'NEW',stock:'low_stock',desc:'Premium Italian leather crossbody bag.'},
  {id:4,name:'4K Action Camera Pro',emoji:'📷',category:'electronics',price:95000,oldPrice:140000,rating:4.9,reviews:4102,seller:'TechHub NG',badge:'TOP',stock:'in_stock',desc:'Waterproof 4K action camera with EIS.'},
  {id:5,name:'Organic Vitamin C Serum',emoji:'🧴',category:'beauty',price:8500,oldPrice:15000,rating:4.5,reviews:3204,seller:'GlowUp',badge:'SALE',stock:'in_stock',desc:'20% Vitamin C + Hyaluronic Acid serum.'},
  {id:6,name:'Ergonomic Gaming Chair',emoji:'🪑',category:'home',price:120000,oldPrice:180000,rating:4.7,reviews:654,seller:'HomeComfort',badge:'DEAL',stock:'in_stock',desc:'Lumbar support ergonomic gaming chair.'},
  {id:7,name:'Nike Air Max 270 React',emoji:'👟',category:'fashion',price:58000,oldPrice:85000,rating:4.8,reviews:5012,seller:'SneakerZone',badge:'HOT',stock:'in_stock',desc:'Nike Air Max 270 React sneakers.'},
  {id:8,name:'Portable Bluetooth Speaker',emoji:'🔊',category:'electronics',price:25000,oldPrice:40000,rating:4.6,reviews:1567,seller:'SoundWave',badge:'SALE',stock:'low_stock',desc:'360° sound portable Bluetooth speaker.'},
  {id:9,name:'Premium Lip Kit Collection',emoji:'💄',category:'beauty',price:12000,oldPrice:22000,rating:4.4,reviews:2890,seller:'GlowUp',badge:'NEW',stock:'in_stock',desc:'All-day wear lip kit with 12 shades.'},
  {id:10,name:'Professional Football',emoji:'⚽',category:'sports',price:18000,oldPrice:28000,rating:4.5,reviews:763,seller:'SportKing',badge:'DEAL',stock:'in_stock',desc:'FIFA-approved match football.'},
  {id:11,name:'Smart Home Security Camera',emoji:'📹',category:'electronics',price:35000,oldPrice:55000,rating:4.7,reviews:1102,seller:'SecureTech',badge:'HOT',stock:'out_of_stock',desc:'2K HD security camera with night vision.'},
  {id:12,name:'Silk Floral Maxi Dress',emoji:'👗',category:'fashion',price:22000,oldPrice:38000,rating:4.6,reviews:2034,seller:'FashionPulse',badge:'NEW',stock:'in_stock',desc:'Lightweight silk blend floral maxi dress.'},
  {id:13,name:'Artisan Cold Brew Coffee Kit',emoji:'☕',category:'food',price:9500,oldPrice:15000,rating:4.8,reviews:891,seller:'BrewMaster',badge:'HOT',stock:'low_stock',desc:'Complete cold brew kit with 4 blends.'},
  {id:14,name:'Yoga Mat Premium Non-Slip',emoji:'🧘',category:'sports',price:14000,oldPrice:22000,rating:4.7,reviews:1432,seller:'FitLife',badge:'SALE',stock:'in_stock',desc:'6mm thick non-slip yoga mat.'},
  {id:15,name:'Smart Portable Blender',emoji:'🥤',category:'home',price:28000,oldPrice:45000,rating:4.5,reviews:987,seller:'KitchenPro',badge:'NEW',stock:'in_stock',desc:'USB-charged personal portable blender.'},
  {id:16,name:'LED Ring Light 18" Pro',emoji:'💡',category:'electronics',price:22000,oldPrice:35000,rating:4.6,reviews:1876,seller:'CreatorHub',badge:'SALE',stock:'in_stock',desc:'18-inch LED ring light for creators.'},
];

let ORDERS = JSON.parse(localStorage.getItem('sv_orders') || 'null') || [
  {id:'SV-8823',customer:'John Doe',email:'john@email.com',items:[{name:'ANC Headphones',emoji:'🎧',qty:1,price:89000},{name:'Vitamin C Serum',emoji:'🧴',qty:2,price:8500}],total:106000,date:'Feb 15, 2026',status:'shipped'},
  {id:'SV-8750',customer:'Amara Nwosu',email:'amara@email.com',items:[{name:'Nike Air Max 270',emoji:'👟',qty:1,price:58000}],total:58000,date:'Feb 14, 2026',status:'delivered'},
  {id:'SV-8612',customer:'Chidi Obi',email:'chidi@email.com',items:[{name:'Smart Watch',emoji:'⌚',qty:1,price:45000},{name:'BT Speaker',emoji:'🔊',qty:1,price:25000}],total:70000,date:'Feb 12, 2026',status:'delivered'},
  {id:'SV-8500',customer:'Fatima Sule',email:'fatima@email.com',items:[{name:'Gaming Chair',emoji:'🪑',qty:1,price:120000}],total:120000,date:'Feb 10, 2026',status:'pending'},
  {id:'SV-8312',customer:'Emeka Eze',email:'emeka@email.com',items:[{name:'4K Action Camera',emoji:'📷',qty:1,price:95000}],total:95000,date:'Feb 8, 2026',status:'cancelled'},
];

let SELLERS = [
  {id:1,name:'TechHub NG',handle:'@techhub_ng',avatar:'TH',color:'#2979ff',rating:4.9,products:342,status:'active'},
  {id:2,name:'GlowUp Beauty',handle:'@glowup',avatar:'GB',color:'#ff4081',rating:4.8,products:156,status:'active'},
  {id:3,name:'SneakerZone',handle:'@sneakerzone',avatar:'SZ',color:'#00e676',rating:4.7,products:89,status:'active'},
  {id:4,name:'FashionPulse',handle:'@fashionpulse',avatar:'FP',color:'#aa00ff',rating:4.9,products:278,status:'active'},
  {id:5,name:'SportKing',handle:'@sportking',avatar:'SK',color:'#ffbe0b',rating:4.6,products:192,status:'suspended'},
  {id:6,name:'HomeComfort',handle:'@homecomfort',avatar:'HC',color:'#00bcd4',rating:4.5,products:114,status:'active'},
];

let REELS = [
  {id:1,emoji:'🎧',creator:'TechHub NG',desc:'Sony WH-1000XM5 Unboxing & Review 🔥',likes:42300,comments:1820,shares:5600,status:'active'},
  {id:2,emoji:'👟',creator:'SneakerZone',desc:'Nike Air Max 270 Styling Guide 👟✨',likes:89200,comments:3401,shares:12400,status:'active'},
  {id:3,emoji:'💄',creator:'GlowUp Beauty',desc:'Full Glam using Organic Lip Kit 💄',likes:156000,comments:7820,shares:28300,status:'active'},
  {id:4,emoji:'⌚',creator:'GadgetPro',desc:'Best Fitness Watch Under ₦50k? 💪',likes:34100,comments:2103,shares:6700,status:'inactive'},
  {id:5,emoji:'👗',creator:'FashionPulse',desc:'Silk Floral Maxi Dress Holiday Vibes 💜',likes:71400,comments:4230,shares:9800,status:'active'},
];

let PROMOS = [
  {id:1,code:'SHOPVIBE10',discount:10,type:'percent',minOrder:5000,uses:847,maxUses:1000,expires:'Mar 31, 2026',active:true},
  {id:2,code:'FIRSTORDER',discount:15,type:'percent',minOrder:0,uses:2104,maxUses:5000,expires:'Dec 31, 2026',active:true},
  {id:3,code:'SAVE5K',discount:5000,type:'flat',minOrder:25000,uses:312,maxUses:500,expires:'Feb 28, 2026',active:true},
  {id:4,code:'FLASHSALE50',discount:50,type:'percent',minOrder:10000,uses:500,maxUses:500,expires:'Feb 15, 2026',active:false},
];

const USERS_KEY = 'sv_users';

/* ─── Helpers ───────────────────────────────────── */
function save(key, data){ localStorage.setItem(key, JSON.stringify(data)); }
function fmtNum(n){ if(n>=1e6) return (n/1e6).toFixed(1)+'M'; if(n>=1000) return (n/1000).toFixed(1)+'K'; return n; }
function fmtCur(n){ return '₦'+Number(n).toLocaleString(); }
function aToast(icon, title, msg, borderColor=''){
  const t = document.getElementById('aToast');
  document.getElementById('aToastIcon').textContent = icon;
  document.getElementById('aToastTitle').textContent = title;
  document.getElementById('aToastMsg').textContent = msg;
  t.style.borderLeftColor = borderColor || 'var(--acc)';
  t.classList.remove('hidden');
  clearTimeout(window._aToastTimer);
  window._aToastTimer = setTimeout(()=>t.classList.add('hidden'), 3500);
}

/* ─── View navigation ───────────────────────────── */
function showView(name){
  document.querySelectorAll('.admin-view').forEach(v=>v.classList.remove('active'));
  document.querySelectorAll('.as-nav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');
  document.querySelector(`[data-view="${name}"]`).classList.add('active');
  document.getElementById('atBreadcrumb').textContent = name.charAt(0).toUpperCase()+name.slice(1);

  // Init view-specific renders
  if(name==='products') renderProductsTable();
  if(name==='orders') renderOrdersTable();
  if(name==='users') renderUsersTable();
  if(name==='reels') renderReelsAdmin();
  if(name==='sellers') renderSellersTable();
  if(name==='promo') renderPromos();
  if(name==='analytics') initAnalyticsCharts();
  if(name==='dashboard') initDashboard();
}

function toggleAdminSidebar(){
  const sb = document.getElementById('adminSidebar');
  if(window.innerWidth < 600) sb.classList.toggle('mobile-open');
  else sb.classList.toggle('collapsed');
}

/* ─── Clock ─────────────────────────────────────── */
function updateClock(){
  const now = new Date();
  document.getElementById('atClock').textContent = now.toLocaleTimeString('en-NG',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
}
setInterval(updateClock, 1000); updateClock();

/* ─── Dashboard init ─────────────────────────────── */
function initDashboard(){
  const users = JSON.parse(localStorage.getItem(USERS_KEY)||'[]');
  const revenue = ORDERS.filter(o=>o.status!=='cancelled').reduce((s,o)=>s+o.total,0);
  
  // Animate KPIs
  animateVal('kpiRevenue', revenue, v=>'₦'+fmtNum(v));
  animateVal('kpiOrders', ORDERS.length, v=>v);
  animateVal('kpiUsers', users.length, v=>v);
  animateVal('kpiProducts', PRODUCTS.length, v=>v);

  document.getElementById('dashDate').textContent = new Date().toLocaleDateString('en-NG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});

  // Badges
  document.getElementById('productsCount').textContent = PRODUCTS.length;
  document.getElementById('ordersCount').textContent = ORDERS.filter(o=>o.status==='pending').length;
  document.getElementById('usersCount').textContent = users.length;

  renderRecentOrders();
  renderLowStock();
  initRevenueChart();
  initCategoryChart();
}

function animateVal(id, target, fmt){
  const el = document.getElementById(id); if(!el) return;
  let cur=0; const step = Math.max(1, Math.ceil(target/60));
  const t = setInterval(()=>{ cur=Math.min(cur+step,target); el.textContent=fmt(cur); if(cur>=target)clearInterval(t); },20);
}

function renderRecentOrders(){
  const el = document.getElementById('recentOrdersTable'); if(!el) return;
  const recent = [...ORDERS].slice(0,5);
  el.innerHTML = `<table class="mini-table"><tbody>${recent.map(o=>`
    <tr>
      <td><strong>${o.id}</strong></td>
      <td style="color:var(--text2)">${o.customer}</td>
      <td><strong>${fmtCur(o.total)}</strong></td>
      <td><span class="status-badge s-${o.status}">${o.status}</span></td>
    </tr>`).join('')}</tbody></table>`;
}

function renderLowStock(){
  const el = document.getElementById('lowStockList'); if(!el) return;
  const low = PRODUCTS.filter(p=>p.stock!=='in_stock');
  if(!low.length){ el.innerHTML='<p style="color:var(--text3);font-size:13px;padding:10px 0">All products are in stock ✅</p>'; return; }
  el.innerHTML = low.map(p=>`
    <div class="low-stock-item">
      <span class="ls-emoji">${p.emoji}</span>
      <div class="ls-info"><div class="ls-name">${p.name.slice(0,25)}…</div><div class="ls-cat">${p.category}</div></div>
      <span class="ls-badge ${p.stock==='out_of_stock'?'s-outofstock':p.stock==='low_stock'?'s-lowstock':''}">${p.stock.replace('_',' ')}</span>
    </div>`).join('');
}

/* ─── Revenue Chart ──────────────────────────────── */
let revenueChartInst = null;
function initRevenueChart(){
  const ctx = document.getElementById('revenueChart'); if(!ctx) return;
  if(revenueChartInst) revenueChartInst.destroy();
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const vals = [1420000,980000,2100000,1650000,3200000,2800000,1950000];
  revenueChartInst = new Chart(ctx, {
    type:'line',
    data:{ labels:days, datasets:[{ label:'Revenue', data:vals, borderColor:'#ff4d00', backgroundColor:'rgba(255,77,0,0.08)', tension:0.4, fill:true, pointBackgroundColor:'#ff4d00', pointRadius:4 }] },
    options:{ responsive:true, plugins:{ legend:{ display:false }}, scales:{ x:{ ticks:{ color:'#5c5f72' }, grid:{ color:'rgba(255,255,255,0.05)' }}, y:{ ticks:{ color:'#5c5f72', callback:v=>'₦'+fmtNum(v) }, grid:{ color:'rgba(255,255,255,0.05)' }}} }
  });
}

/* ─── Category Chart ─────────────────────────────── */
let catChartInst = null;
function initCategoryChart(){
  const ctx = document.getElementById('categoryChart'); if(!ctx) return;
  if(catChartInst) catChartInst.destroy();
  catChartInst = new Chart(ctx,{
    type:'doughnut',
    data:{ labels:['Electronics','Fashion','Beauty','Home','Sports','Food'], datasets:[{ data:[38,22,15,12,9,4], backgroundColor:['#2979ff','#aa00ff','#ff4081','#00bcd4','#ffbe0b','#00e676'], borderWidth:0, hoverOffset:8 }] },
    options:{ responsive:true, plugins:{ legend:{ position:'bottom', labels:{ color:'#9a9cad', font:{ size:11 }, boxWidth:12 }}}}
  });
}

/* ─── Analytics Charts ───────────────────────────── */
let analyticsInited = false;
function initAnalyticsCharts(){
  if(analyticsInited) return; analyticsInited = true;
  const months = ['Aug','Sep','Oct','Nov','Dec','Jan','Feb'];
  
  // Monthly revenue
  new Chart(document.getElementById('monthlyChart'),{
    type:'bar',
    data:{ labels:months, datasets:[{ label:'Revenue', data:[8.2,9.4,11.2,14.8,18.6,13.2,15.1].map(v=>v*1e6), backgroundColor:'rgba(255,77,0,0.7)', borderRadius:6 }] },
    options:{ responsive:true, plugins:{ legend:{ labels:{ color:'#9a9cad' }}}, scales:{ x:{ ticks:{ color:'#5c5f72' }, grid:{ display:false }}, y:{ ticks:{ color:'#5c5f72', callback:v=>'₦'+fmtNum(v) }, grid:{ color:'rgba(255,255,255,0.05)' }}}}
  });
  
  // Top products
  new Chart(document.getElementById('topProdsChart'),{
    type:'bar',
    data:{ labels:['Air Max 270','ANC Headphones','Lip Kit','Smart Watch','Gaming Chair'], datasets:[{ label:'Units Sold', data:[312,284,256,201,187], backgroundColor:['#2979ff','#ff4d00','#ff4081','#ffbe0b','#00e676'], borderRadius:6 }] },
    options:{ indexAxis:'y', responsive:true, plugins:{ legend:{ display:false }}, scales:{ x:{ ticks:{ color:'#5c5f72' }, grid:{ color:'rgba(255,255,255,0.05)' }}, y:{ ticks:{ color:'#9a9cad' }, grid:{ display:false }}}}
  });
  
  // User growth
  new Chart(document.getElementById('userGrowthChart'),{
    type:'line',
    data:{ labels:months, datasets:[{ label:'New Users', data:[120,195,310,480,620,380,540], borderColor:'#00e676', backgroundColor:'rgba(0,230,118,0.1)', tension:0.4, fill:true, pointBackgroundColor:'#00e676', pointRadius:4 }] },
    options:{ responsive:true, plugins:{ legend:{ labels:{ color:'#9a9cad' }}}, scales:{ x:{ ticks:{ color:'#5c5f72' }, grid:{ color:'rgba(255,255,255,0.05)' }}, y:{ ticks:{ color:'#5c5f72' }, grid:{ color:'rgba(255,255,255,0.05)' }}}}
  });
}

/* ─── Products CRUD ──────────────────────────────── */
let editingProductId = null;
let productFilter = '', productCatFilter = '', productSort = '';

function renderProductsTable(){
  let list = [...PRODUCTS];
  if(productFilter) list = list.filter(p=>p.name.toLowerCase().includes(productFilter) || p.seller.toLowerCase().includes(productFilter));
  if(productCatFilter) list = list.filter(p=>p.category===productCatFilter);
  if(productSort==='price-asc') list.sort((a,b)=>a.price-b.price);
  if(productSort==='price-desc') list.sort((a,b)=>b.price-a.price);
  if(productSort==='rating') list.sort((a,b)=>b.rating-a.rating);
  
  const tbody = document.getElementById('productsTbody');
  tbody.innerHTML = list.map(p=>{
    const disc = Math.round((1-p.price/p.oldPrice)*100);
    return `<tr>
      <td><div style="display:flex;align-items:center;gap:10px"><span style="font-size:24px">${p.emoji}</span><div><div style="font-weight:600;font-size:13px">${p.name.slice(0,28)}…</div><div style="font-size:11px;color:var(--text3)">${p.seller}</div></div></div></td>
      <td><span style="text-transform:capitalize;font-size:12px">${p.category}</span></td>
      <td><strong>${fmtCur(p.price)}</strong></td>
      <td style="color:var(--text3);text-decoration:line-through">${fmtCur(p.oldPrice)}</td>
      <td><span style="color:var(--green);font-weight:700">${disc}%</span></td>
      <td><span style="color:var(--yellow)">★ ${p.rating}</span></td>
      <td><span class="status-badge s-${p.stock}">${p.stock.replace('_',' ')}</span></td>
      <td style="white-space:nowrap">
        <button class="tbl-btn" onclick="editProduct(${p.id})">✏️ Edit</button>
        <button class="tbl-btn del" onclick="deleteProduct(${p.id})">🗑</button>
      </td>
    </tr>`;
  }).join('');
}

function filterProducts(v){ productFilter = v.toLowerCase(); renderProductsTable(); }
function filterProductsCat(v){ productCatFilter = v; renderProductsTable(); }
function sortProductsAdmin(v){ productSort = v; renderProductsTable(); }

function openAddProduct(){
  editingProductId = null;
  document.getElementById('productModalTitle').textContent = 'Add New Product';
  document.getElementById('saveProductBtn').textContent = 'Add Product';
  ['pm-name','pm-emoji','pm-seller','pm-desc'].forEach(id=>document.getElementById(id).value='');
  ['pm-price','pm-oldprice','pm-rating','pm-reviews'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('pm-cat').value='electronics';
  document.getElementById('pm-stock').value='in_stock';
  document.getElementById('pm-badge').value='';
  document.getElementById('productModal').classList.remove('hidden');
}

function editProduct(id){
  editingProductId = id;
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  document.getElementById('productModalTitle').textContent = 'Edit Product';
  document.getElementById('saveProductBtn').textContent = 'Update Product';
  document.getElementById('pm-name').value = p.name;
  document.getElementById('pm-emoji').value = p.emoji;
  document.getElementById('pm-cat').value = p.category;
  document.getElementById('pm-seller').value = p.seller;
  document.getElementById('pm-price').value = p.price;
  document.getElementById('pm-oldprice').value = p.oldPrice;
  document.getElementById('pm-rating').value = p.rating;
  document.getElementById('pm-reviews').value = p.reviews;
  document.getElementById('pm-badge').value = p.badge;
  document.getElementById('pm-stock').value = p.stock;
  document.getElementById('pm-desc').value = p.desc || '';
  document.getElementById('productModal').classList.remove('hidden');
}

function saveProduct(){
  const name=document.getElementById('pm-name').value.trim();
  const price=+document.getElementById('pm-price').value;
  const oldPrice=+document.getElementById('pm-oldprice').value;
  if(!name||!price){ aToast('⚠️','Validation','Name and price are required','var(--yellow)'); return; }
  
  const prod = {
    id: editingProductId || (Math.max(...PRODUCTS.map(p=>p.id),0)+1),
    name, emoji:document.getElementById('pm-emoji').value||'📦',
    category:document.getElementById('pm-cat').value,
    seller:document.getElementById('pm-seller').value||'ShopVibe',
    price, oldPrice:oldPrice||price,
    rating:+document.getElementById('pm-rating').value||4.5,
    reviews:+document.getElementById('pm-reviews').value||0,
    badge:document.getElementById('pm-badge').value||'NEW',
    stock:document.getElementById('pm-stock').value,
    desc:document.getElementById('pm-desc').value,
  };
  
  if(editingProductId){
    const idx = PRODUCTS.findIndex(p=>p.id===editingProductId);
    PRODUCTS[idx]=prod;
    aToast('✅','Product Updated',`${name} has been updated`);
  } else {
    PRODUCTS.push(prod);
    aToast('✅','Product Added',`${name} added to catalog`);
  }
  save('sv_products', PRODUCTS);
  closeProductModal();
  renderProductsTable();
  document.getElementById('productsCount').textContent = PRODUCTS.length;
}

function deleteProduct(id){
  const p = PRODUCTS.find(x=>x.id===id);
  showConfirm('🗑️','Delete Product',`Delete "${p?.name}"? This cannot be undone.`,'var(--pink)',()=>{
    PRODUCTS = PRODUCTS.filter(x=>x.id!==id);
    save('sv_products', PRODUCTS);
    renderProductsTable();
    aToast('🗑️','Deleted','Product removed','var(--pink)');
  });
}

function closeProductModal(){ document.getElementById('productModal').classList.add('hidden'); }

/* ─── Orders ─────────────────────────────────────── */
let orderFilter='', orderStatusFilter='';

function renderOrdersTable(){
  let list = [...ORDERS];
  if(orderFilter) list = list.filter(o=>o.id.toLowerCase().includes(orderFilter)||o.customer.toLowerCase().includes(orderFilter));
  if(orderStatusFilter) list = list.filter(o=>o.status===orderStatusFilter);
  
  const tbody = document.getElementById('ordersTbody');
  tbody.innerHTML = list.map(o=>`
    <tr>
      <td><strong>${o.id}</strong></td>
      <td><div style="font-weight:600">${o.customer}</div><div style="font-size:11px;color:var(--text3)">${o.email}</div></td>
      <td>${o.items.map(i=>`${i.emoji}×${i.qty}`).join(' ')}</td>
      <td><strong>${fmtCur(o.total)}</strong></td>
      <td style="color:var(--text3);font-size:12px">${o.date}</td>
      <td><span class="status-badge s-${o.status}">${o.status}</span></td>
      <td style="white-space:nowrap">
        <button class="tbl-btn" onclick="viewOrder('${o.id}')">👁 View</button>
        ${o.status==='pending'?`<button class="tbl-btn shipped-btn" onclick="updateOrderStatus('${o.id}','shipped')">🚚 Ship</button>`:''}
        ${o.status==='shipped'?`<button class="tbl-btn delivered-btn" onclick="updateOrderStatus('${o.id}','delivered')">✅ Deliver</button>`:''}
        ${o.status!=='cancelled'&&o.status!=='delivered'?`<button class="tbl-btn del" onclick="cancelOrder('${o.id}')">❌</button>`:''}
      </td>
    </tr>`).join('');
}

function filterOrders(v){ orderFilter=v.toLowerCase(); renderOrdersTable(); }
function filterOrderStatus(v){ orderStatusFilter=v; renderOrdersTable(); }

function viewOrder(id){
  const o = ORDERS.find(x=>x.id===id); if(!o) return;
  document.getElementById('orderModalBody').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px">
      <div><div style="font-size:11px;color:var(--text3);margin-bottom:4px">ORDER ID</div><div style="font-weight:800;font-size:18px">${o.id}</div></div>
      <div><div style="font-size:11px;color:var(--text3);margin-bottom:4px">STATUS</div><span class="status-badge s-${o.status}">${o.status}</span></div>
      <div><div style="font-size:11px;color:var(--text3);margin-bottom:4px">CUSTOMER</div><div style="font-weight:600">${o.customer}</div><div style="font-size:12px;color:var(--text3)">${o.email}</div></div>
      <div><div style="font-size:11px;color:var(--text3);margin-bottom:4px">DATE</div><div>${o.date}</div></div>
    </div>
    <div style="border-top:1px solid var(--border);padding-top:16px;margin-bottom:16px">
      <div style="font-size:12px;font-weight:700;color:var(--text3);margin-bottom:10px">ORDER ITEMS</div>
      ${o.items.map(i=>`
        <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--border)">
          <span style="font-size:28px">${i.emoji}</span>
          <div style="flex:1"><div style="font-weight:600">${i.name}</div><div style="font-size:12px;color:var(--text3)">Qty: ${i.qty}</div></div>
          <strong>${fmtCur(i.price*i.qty)}</strong>
        </div>`).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:800">
      <span>Total</span><span style="color:var(--acc)">${fmtCur(o.total)}</span>
    </div>
    <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
      ${o.status==='pending'?`<button class="btn-primary-a" onclick="updateOrderStatus('${o.id}','shipped');closeModal('orderModal')">🚚 Mark Shipped</button>`:''}
      ${o.status==='shipped'?`<button class="btn-primary-a" onclick="updateOrderStatus('${o.id}','delivered');closeModal('orderModal')">✅ Mark Delivered</button>`:''}
    </div>`;
  document.getElementById('orderModal').classList.remove('hidden');
}

function updateOrderStatus(id, status){
  const o = ORDERS.find(x=>x.id===id); if(!o) return;
  o.status = status;
  save('sv_orders', ORDERS);
  renderOrdersTable();
  renderRecentOrders();
  aToast('📦','Order Updated',`${id} marked as ${status}`,'var(--blue)');
  document.getElementById('ordersCount').textContent = ORDERS.filter(o=>o.status==='pending').length;
}

function cancelOrder(id){
  showConfirm('❌','Cancel Order',`Cancel order ${id}?`,'var(--pink)',()=>{
    updateOrderStatus(id,'cancelled');
    aToast('❌','Cancelled',`Order ${id} cancelled`,'var(--pink)');
  });
}

function exportOrders(){
  const rows = [['Order ID','Customer','Email','Total','Date','Status'],...ORDERS.map(o=>[o.id,o.customer,o.email,o.total,o.date,o.status])];
  const csv = rows.map(r=>r.join(',')).join('\n');
  const blob = new Blob([csv],{type:'text/csv'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download='shopvibe_orders.csv'; a.click();
  aToast('⬇️','Exported','Orders exported as CSV');
}

/* ─── Users ──────────────────────────────────────── */
let usersFilter = '';

function renderUsersTable(){
  const users = JSON.parse(localStorage.getItem(USERS_KEY)||'[]');
  const filtered = usersFilter ? users.filter(u=>(u.firstName+' '+u.lastName).toLowerCase().includes(usersFilter)||u.email.toLowerCase().includes(usersFilter)) : users;
  const tbody = document.getElementById('usersTbody');
  const wrap = document.getElementById('usersTableWrap');
  const empty = document.getElementById('usersEmptyState');
  
  if(filtered.length===0){ wrap.classList.add('hidden'); empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden'); wrap.classList.remove('hidden');
  document.getElementById('usersCount').textContent = users.length;
  
  tbody.innerHTML = filtered.map((u,i)=>`
    <tr>
      <td>${i+1}</td>
      <td><div style="font-weight:600">${u.firstName} ${u.lastName}</div></td>
      <td>${u.email}</td>
      <td>${u.phone||'—'}</td>
      <td style="font-size:12px;color:var(--text3)">${new Date(u.joined).toLocaleDateString()}</td>
      <td>${Math.floor(Math.random()*10)}</td>
      <td><span class="status-badge s-delivered">Active</span></td>
      <td>
        <button class="tbl-btn" onclick="viewUser(${i})">👁 View</button>
        <button class="tbl-btn del" onclick="deleteUser(${i})">🗑</button>
      </td>
    </tr>`).join('');
}

function filterUsers(v){ usersFilter=v.toLowerCase(); renderUsersTable(); }

function viewUser(idx){
  const users = JSON.parse(localStorage.getItem(USERS_KEY)||'[]');
  const u = users[idx]; if(!u) return;
  document.getElementById('userModalBody').innerHTML = `
    <div style="text-align:center;padding:16px 0;border-bottom:1px solid var(--border);margin-bottom:16px">
      <div style="width:64px;height:64px;background:linear-gradient(135deg,var(--acc),var(--purple));border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;color:white;margin:0 auto 12px">${u.firstName.charAt(0)}${u.lastName.charAt(0)}</div>
      <div style="font-weight:800;font-size:18px">${u.firstName} ${u.lastName}</div>
      <div style="font-size:13px;color:var(--text3)">${u.email}</div>
    </div>
    <div style="display:grid;gap:10px">
      <div style="display:flex;justify-content:space-between;padding:8px;background:var(--bg2);border-radius:8px"><span style="color:var(--text3)">Phone</span><strong>${u.phone||'Not provided'}</strong></div>
      <div style="display:flex;justify-content:space-between;padding:8px;background:var(--bg2);border-radius:8px"><span style="color:var(--text3)">Joined</span><strong>${new Date(u.joined).toLocaleDateString('en-NG',{year:'numeric',month:'long',day:'numeric'})}</strong></div>
      <div style="display:flex;justify-content:space-between;padding:8px;background:var(--bg2);border-radius:8px"><span style="color:var(--text3)">Status</span><span class="status-badge s-delivered">Active</span></div>
    </div>`;
  document.getElementById('userModal').classList.remove('hidden');
}

function deleteUser(idx){
  showConfirm('🗑️','Delete User','Delete this user account? This cannot be undone.','var(--pink)',()=>{
    const users = JSON.parse(localStorage.getItem(USERS_KEY)||'[]');
    users.splice(idx,1);
    localStorage.setItem(USERS_KEY,JSON.stringify(users));
    renderUsersTable();
    aToast('🗑️','User Deleted','User account removed','var(--pink)');
  });
}

/* ─── Reels ──────────────────────────────────────── */
function renderReelsAdmin(){
  const grid = document.getElementById('reelsAdminGrid'); if(!grid) return;
  grid.innerHTML = REELS.map(r=>`
    <div class="reel-admin-card">
      <div class="rac-preview">
        ${r.emoji}
        <span class="rac-badge">${r.status==='active'?'🟢 Live':'🔴 Off'}</span>
      </div>
      <div class="rac-info">
        <div class="rac-creator">${r.creator}</div>
        <div class="rac-desc">${r.desc}</div>
        <div class="rac-stats">
          <span>❤️ ${fmtNum(r.likes)}</span>
          <span>💬 ${fmtNum(r.comments)}</span>
          <span>↗️ ${fmtNum(r.shares)}</span>
        </div>
        <div class="rac-actions">
          <button class="tbl-btn" onclick="toggleReelStatus(${r.id})">${r.status==='active'?'🔴 Deactivate':'🟢 Activate'}</button>
          <button class="tbl-btn del" onclick="deleteReel(${r.id})">🗑 Remove</button>
        </div>
      </div>
    </div>`).join('');
}

function toggleReelStatus(id){
  const r = REELS.find(x=>x.id===id); if(!r) return;
  r.status = r.status==='active'?'inactive':'active';
  renderReelsAdmin();
  aToast('🎵','Reel Updated',`Reel ${r.status==='active'?'activated':'deactivated'}`);
}

function deleteReel(id){
  showConfirm('🗑️','Remove Reel','Remove this reel permanently?','var(--pink)',()=>{
    REELS = REELS.filter(r=>r.id!==id);
    renderReelsAdmin();
    aToast('🗑️','Removed','Reel removed from feed','var(--pink)');
  });
}

function addReel(){ aToast('🎵','Add Reel','Reel upload form coming soon!'); }

/* ─── Sellers ────────────────────────────────────── */
function renderSellersTable(){
  const tbody = document.getElementById('sellersTbody'); if(!tbody) return;
  tbody.innerHTML = SELLERS.map(s=>`
    <tr>
      <td><div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;background:${s.color};border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;color:white;font-size:12px">${s.avatar}</div><div style="font-weight:600">${s.name}</div></div></td>
      <td style="color:var(--text3)">${s.handle}</td>
      <td><span style="color:var(--yellow)">★ ${s.rating}</span></td>
      <td>${s.products}</td>
      <td><span class="status-badge ${s.status==='active'?'s-delivered':'s-cancelled'}">${s.status}</span></td>
      <td>
        <button class="tbl-btn" onclick="toggleSeller(${s.id})">${s.status==='active'?'🔴 Suspend':'🟢 Restore'}</button>
        <button class="tbl-btn del" onclick="deleteSeller(${s.id})">🗑</button>
      </td>
    </tr>`).join('');
}

function toggleSeller(id){
  const s = SELLERS.find(x=>x.id===id); if(!s) return;
  s.status = s.status==='active'?'suspended':'active';
  renderSellersTable();
  aToast('🏪','Seller Updated',`${s.name} ${s.status}`);
}

function deleteSeller(id){
  showConfirm('🗑️','Remove Seller','Remove this seller permanently?','var(--pink)',()=>{
    SELLERS = SELLERS.filter(s=>s.id!==id);
    renderSellersTable();
    aToast('🗑️','Removed','Seller removed','var(--pink)');
  });
}

function addSeller(){ aToast('🏪','Add Seller','Seller registration form coming soon!'); }

/* ─── Promos ──────────────────────────────────────── */
function renderPromos(){
  const grid = document.getElementById('promosGrid'); if(!grid) return;
  grid.innerHTML = PROMOS.map(p=>`
    <div class="promo-card">
      <div class="promo-code">${p.code}</div>
      <div class="promo-disc">${p.type==='percent'?p.discount+'% OFF':'₦'+p.discount.toLocaleString()+' OFF'}</div>
      <div class="promo-detail">Min order: ${fmtCur(p.minOrder)} · Expires: ${p.expires}</div>
      <div class="promo-usage"><span>Used: ${p.uses}/${p.maxUses}</span><span class="status-badge ${p.active?'s-delivered':'s-cancelled'}">${p.active?'Active':'Expired'}</span></div>
      <div class="promo-bar-wrap"><div class="promo-bar" style="width:${Math.min(100,Math.round(p.uses/p.maxUses*100))}%"></div></div>
      <div class="promo-actions">
        <button class="tbl-btn" onclick="togglePromo(${p.id})">${p.active?'🔴 Deactivate':'🟢 Activate'}</button>
        <button class="tbl-btn del" onclick="deletePromo(${p.id})">🗑</button>
      </div>
    </div>`).join('');
}

function togglePromo(id){
  const p = PROMOS.find(x=>x.id===id); if(!p) return;
  p.active=!p.active;
  renderPromos();
  aToast('🎁','Promo Updated',`${p.code} ${p.active?'activated':'deactivated'}`);
}

function deletePromo(id){
  showConfirm('🗑️','Delete Promo','Delete this promo code?','var(--pink)',()=>{
    PROMOS=PROMOS.filter(p=>p.id!==id); renderPromos();
    aToast('🗑️','Deleted','Promo code deleted','var(--pink)');
  });
}

function addPromo(){
  const code = prompt('Enter promo code (e.g. SUMMER20):');
  if(!code) return;
  const disc = prompt('Enter discount (number):');
  if(!disc) return;
  const type = confirm('Is this a percentage discount? OK=%, Cancel=Flat ₦') ? 'percent' : 'flat';
  PROMOS.push({id:Date.now(),code:code.toUpperCase(),discount:+disc,type,minOrder:0,uses:0,maxUses:100,expires:'Dec 31, 2026',active:true});
  renderPromos();
  aToast('🎁','Promo Created',`${code.toUpperCase()} promo is now live!`);
}

/* ─── Settings ───────────────────────────────────── */
function saveAdminCreds(){
  const un=document.getElementById('set-username').value;
  const cur=document.getElementById('set-curpwd').value;
  const newp=document.getElementById('set-newpwd').value;
  const code=document.getElementById('set-code').value;
  if(!un||!code){ aToast('⚠️','Validation','Username and code are required','var(--yellow)'); return; }
  aToast('✅','Credentials Updated','Admin credentials have been saved');
}

function saveStoreSettings(){
  aToast('✅','Settings Saved','Store settings updated successfully');
}

function saveNotifSettings(){
  aToast('✅','Preferences Saved','Notification preferences updated');
}

function exportAllData(){
  const data = { products:PRODUCTS, orders:ORDERS, sellers:SELLERS, promos:PROMOS, users:JSON.parse(localStorage.getItem(USERS_KEY)||'[]'), exportDate:new Date().toISOString() };
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='shopvibe_data.json'; a.click();
  aToast('⬇️','Exported','Full data exported as JSON');
}

function clearUsersData(){
  showConfirm('⚠️','Clear Users','This will delete all user accounts. Continue?','var(--pink)',()=>{
    localStorage.removeItem(USERS_KEY);
    renderUsersTable();
    aToast('🗑️','Users Cleared','All user data deleted','var(--pink)');
  });
}

function factoryReset(){
  showConfirm('⚠️','Factory Reset','This will reset ALL app data. Are you absolutely sure?','var(--pink)',()=>{
    ['sv_users','sv_products','sv_orders'].forEach(k=>localStorage.removeItem(k));
    sessionStorage.clear();
    aToast('⚠️','Reset Complete','All data cleared. Redirecting…','var(--pink)');
    setTimeout(()=>window.location.href='login.html',2000);
  });
}

/* ─── Confirm dialog ─────────────────────────────── */
let confirmCb = null;
function showConfirm(icon, title, msg, color, cb){
  confirmCb = cb;
  document.getElementById('confirmIcon').textContent = icon;
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMsg').textContent = msg;
  document.getElementById('confirmOkBtn').style.background = `linear-gradient(135deg,${color},${color}cc)`;
  document.getElementById('confirmOverlay').classList.remove('hidden');
}
document.getElementById('confirmOkBtn').addEventListener('click',()=>{ closeConfirm(); if(confirmCb) confirmCb(); });
function closeConfirm(){ document.getElementById('confirmOverlay').classList.add('hidden'); confirmCb=null; }

/* ─── Generic modal close ────────────────────────── */
function closeModal(id){ document.getElementById(id).classList.add('hidden'); }
document.querySelectorAll('.modal-overlay').forEach(o=>o.addEventListener('click',e=>{ if(e.target===o) o.classList.add('hidden'); }));

/* ─── Search ──────────────────────────────────────── */
function adminSearch(v){
  if(!v.trim()) return;
  const lower = v.toLowerCase();
  const prod = PRODUCTS.find(p=>p.name.toLowerCase().includes(lower));
  if(prod){ showView('products'); filterProducts(v); }
  const ord = ORDERS.find(o=>o.id.toLowerCase().includes(lower)||o.customer.toLowerCase().includes(lower));
  if(ord){ showView('orders'); filterOrders(v); }
}

/* ─── Notifications ──────────────────────────────── */
function showAdminNotif(){
  const msgs = ['📦 New order SV-8824 received!','⚠️ Low stock: BT Speaker (3 left)','👤 New user registered: jane@email.com'];
  aToast('🔔','Admin Notification', msgs[Math.floor(Math.random()*msgs.length)]);
  document.getElementById('atNotifBadge').textContent = Math.max(0,+document.getElementById('atNotifBadge').textContent-1)||'';
}

/* ─── Logout ──────────────────────────────────────── */
function adminLogout(){
  showConfirm('🚪','Logout','Are you sure you want to logout?','var(--acc)',()=>{
    sessionStorage.removeItem('sv_admin');
    window.location.href='login.html';
  });
}

/* ─── Init ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded',()=>{
  initDashboard();
  
  // Auto-update live orders badge every 30s
  setInterval(()=>{
    const badge = document.getElementById('atNotifBadge');
    const cur = +badge.textContent;
    if(cur < 9) badge.textContent = cur+1;
  }, 30000);
});
