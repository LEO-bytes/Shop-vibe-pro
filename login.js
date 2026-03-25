'use strict';

/* ─── Admin credentials (in a real app, this lives server-side) ─ */
const ADMIN_CREDS = { username:'admin', password:'admin123', code:'123456' };

/* ─── Registered users store ──────────────────────────────────── */
let users = JSON.parse(localStorage.getItem('sv_users') || '[]');

/* ─── Canvas background ───────────────────────────────────────── */
(function initCanvas(){
  const canvas = document.getElementById('authCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];
  const resize = () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; };
  resize(); window.addEventListener('resize', resize);
  for(let i=0;i<60;i++) pts.push({ x:Math.random()*2000, y:Math.random()*2000, vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4, r:Math.random()*1.5+.3, a:Math.random()*.3+.08, h:Math.random()<.5?18:220 });
  (function draw(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>W)p.x=Math.random()*W; if(p.y<0||p.y>H)p.y=Math.random()*H; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`hsla(${p.h},80%,60%,${p.a})`; ctx.fill(); });
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){ const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy); if(d<110){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=`rgba(255,77,0,${(1-d/110)*.05})`; ctx.lineWidth=.6; ctx.stroke(); } }
    requestAnimationFrame(draw);
  })();
})();

/* ─── Animated counters ───────────────────────────────────────── */
document.querySelectorAll('.stat-num').forEach(el => {
  const target = +el.dataset.target;
  let current = 0;
  const step = Math.ceil(target / 80);
  const tick = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current >= 1000 ? (current/1000).toFixed(current>=1000000?1:0)+(current>=1000000?'M':'K') : current;
    if(current >= target) clearInterval(tick);
  }, 20);
});

/* ─── Mode & Tab switching ────────────────────────────────────── */
function switchMode(mode){
  document.getElementById('userSection').classList.toggle('hidden', mode !== 'user');
  document.getElementById('adminSection').classList.toggle('hidden', mode !== 'admin');
  document.getElementById('btnUser').classList.toggle('active', mode === 'user');
  document.getElementById('btnAdmin').classList.toggle('active', mode === 'admin');
}

function switchTab(tab){
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', tab !== 'signup');
  document.getElementById('loginTab').classList.toggle('active', tab === 'login');
  document.getElementById('signupTab').classList.toggle('active', tab === 'signup');
}

/* ─── Utilities ───────────────────────────────────────────────── */
function v(id){ return document.getElementById(id).value.trim(); }
function showErr(grpId, errId, msg){ document.getElementById(grpId).classList.add('error'); document.getElementById(errId).textContent = msg; }
function clearErr(grpId){ document.getElementById(grpId).classList.remove('error'); const err = document.getElementById(grpId.replace('-grp','-err')); if(err) err.textContent=''; }
function togglePwd(inputId, btn){ const inp = document.getElementById(inputId); inp.type = inp.type==='password'?'text':'password'; btn.textContent = inp.type==='password'?'👁':'🙈'; }

function checkStrength(pwd){
  const fill = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if(!fill) return;
  let score = 0;
  if(pwd.length >= 8) score++;
  if(/[A-Z]/.test(pwd)) score++;
  if(/[0-9]/.test(pwd)) score++;
  if(/[^A-Za-z0-9]/.test(pwd)) score++;
  const levels = [[25,'#ff4444','Weak'],[50,'#ffbe0b','Fair'],[75,'#2979ff','Good'],[100,'#00e676','Strong']];
  const [w,c,t] = levels[score-1] || levels[0];
  fill.style.width = pwd ? w+'%' : '0';
  fill.style.background = pwd ? c : '';
  label.textContent = pwd ? t : '';
  label.style.color = pwd ? c : '';
}

function isValidEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

/* ─── Loading & splash ────────────────────────────────────────── */
function showLoader(msg='Please wait…'){
  document.getElementById('loadingMsg').textContent = msg;
  document.getElementById('loadingOverlay').classList.remove('hidden');
}
function showSplash(icon, title, msg, dest, delay=2200){
  document.getElementById('loadingOverlay').classList.add('hidden');
  document.getElementById('splashIcon').textContent = icon;
  document.getElementById('splashTitle').textContent = title;
  document.getElementById('splashMsg').textContent = msg;
  document.getElementById('successSplash').classList.remove('hidden');
  setTimeout(()=>{ document.getElementById('splashBarFill').style.width='100%'; }, 50);
  setTimeout(()=>{ window.location.href = dest; }, delay);
}

/* ─── USER LOGIN ──────────────────────────────────────────────── */
function userLogin(){
  let ok = true;
  const email = v('li-email'), pass = v('li-pass');
  if(!email){ showErr('li-email-grp','li-email-err','Email is required'); ok=false; }
  else if(!isValidEmail(email)){ showErr('li-email-grp','li-email-err','Enter a valid email address'); ok=false; }
  if(!pass){ showErr('li-pass-grp','li-pass-err','Password is required'); ok=false; }
  if(!ok) return;

  showLoader('Signing you in…');
  setTimeout(()=>{
    // Check registered users OR allow demo password
    const user = users.find(u => u.email === email);
    if(user && user.password !== pass){
      document.getElementById('loadingOverlay').classList.add('hidden');
      showErr('li-pass-grp','li-pass-err','Incorrect password');
      return;
    }
    if(!user && pass !== 'password123'){
      document.getElementById('loadingOverlay').classList.add('hidden');
      showErr('li-pass-grp','li-pass-err','No account found. Sign up first or use demo password.');
      return;
    }
    // Save session
    const name = user ? user.firstName : email.split('@')[0];
    sessionStorage.setItem('sv_user', JSON.stringify({ name, email, role:'user' }));
    showSplash('🎉', `Welcome back, ${name}!`, 'Taking you to ShopVibe…', 'index.html');
  }, 1600);
}

/* ─── USER SIGN UP ────────────────────────────────────────────── */
function userSignup(){
  let ok = true;
  const fn=v('su-fn'), ln=v('su-ln'), email=v('su-email'), pass=v('su-pass'), cp=v('su-cp');
  const terms = document.getElementById('su-terms').checked;
  if(!fn){ showErr('su-fn-grp','su-fn-err','First name required'); ok=false; }
  if(!ln){ showErr('su-ln-grp','su-ln-err','Last name required'); ok=false; }
  if(!email){ showErr('su-email-grp','su-email-err','Email is required'); ok=false; }
  else if(!isValidEmail(email)){ showErr('su-email-grp','su-email-err','Enter a valid email'); ok=false; }
  else if(users.find(u=>u.email===email)){ showErr('su-email-grp','su-email-err','Account already exists with this email'); ok=false; }
  if(!pass){ showErr('su-pass-grp','su-pass-err','Password is required'); ok=false; }
  else if(pass.length < 8){ showErr('su-pass-grp','su-pass-err','Password must be at least 8 characters'); ok=false; }
  if(!cp){ showErr('su-cp-grp','su-cp-err','Please confirm your password'); ok=false; }
  else if(pass !== cp){ showErr('su-cp-grp','su-cp-err','Passwords do not match'); ok=false; }
  if(!terms){ document.getElementById('su-terms-err').textContent='You must accept the terms'; ok=false; }
  if(!ok) return;

  showLoader('Creating your account…');
  setTimeout(()=>{
    const newUser = { firstName:fn, lastName:ln, email, password:pass, phone:v('su-phone'), joined: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('sv_users', JSON.stringify(users));
    sessionStorage.setItem('sv_user', JSON.stringify({ name:fn, email, role:'user' }));
    showSplash('🎉', `Welcome, ${fn}!`, 'Your ShopVibe account is ready!', 'index.html');
  }, 1800);
}

/* ─── GOOGLE SIGN IN ──────────────────────────────────────────── */
function googleSignIn(){
  showLoader('Connecting to Google…');
  const fakeEmails = ['alex.ola@gmail.com','fatima.sa@gmail.com','chidi.nw@gmail.com'];
  const fakeNames = ['Alex Ola','Fatima Sa','Chidi Nw'];
  const idx = Math.floor(Math.random()*3);
  setTimeout(()=>{
    sessionStorage.setItem('sv_user', JSON.stringify({ name:fakeNames[idx], email:fakeEmails[idx], role:'user', google:true }));
    showSplash('🎉', `Welcome, ${fakeNames[idx].split(' ')[0]}!`, 'Signed in via Google', 'index.html');
  }, 1800);
}

/* ─── ADMIN LOGIN ─────────────────────────────────────────────── */
function adminLogin(){
  let ok = true;
  const user=v('ad-user'), pass=v('ad-pass'), code=v('ad-code');
  if(!user){ showErr('ad-user-grp','ad-user-err','Username is required'); ok=false; }
  if(!pass){ showErr('ad-pass-grp','ad-pass-err','Password is required'); ok=false; }
  if(!code){ showErr('ad-code-grp','ad-code-err','Security code is required'); ok=false; }
  if(!ok) return;

  showLoader('Verifying admin credentials…');
  setTimeout(()=>{
    if(user !== ADMIN_CREDS.username || pass !== ADMIN_CREDS.password || code !== ADMIN_CREDS.code){
      document.getElementById('loadingOverlay').classList.add('hidden');
      if(user !== ADMIN_CREDS.username) showErr('ad-user-grp','ad-user-err','Invalid admin username');
      else if(pass !== ADMIN_CREDS.password) showErr('ad-pass-grp','ad-pass-err','Invalid password');
      else showErr('ad-code-grp','ad-code-err','Invalid security code');
      return;
    }
    sessionStorage.setItem('sv_admin', JSON.stringify({ username:user, role:'admin', loginTime: new Date().toISOString() }));
    showSplash('🛡️', 'Admin Access Granted', 'Loading admin dashboard…', 'admin.html');
  }, 2000);
}

/* ─── FORGOT PASSWORD ─────────────────────────────────────────── */
function forgotPwd(){
  const email = v('li-email');
  if(!email || !isValidEmail(email)){
    showErr('li-email-grp','li-email-err','Enter your email first');
    return;
  }
  showLoader('Sending reset email…');
  setTimeout(()=>{
    document.getElementById('loadingOverlay').classList.add('hidden');
    alert(`✅ Password reset link sent to ${email}!\n(Demo: no actual email sent)`);
  }, 1500);
}

/* ─── Auth guard for main app & admin ─────────────────────────── */
// Redirect login.html visitors who are already logged in
if(sessionStorage.getItem('sv_admin')) window.location.href = 'admin.html';
else if(sessionStorage.getItem('sv_user') && !window.location.href.includes('admin.html')) {
  // Optional: auto-redirect to index if already logged in
  // window.location.href = 'index.html';
}
