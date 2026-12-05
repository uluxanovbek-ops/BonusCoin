<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>BonusCoin</title>
<script src="https://telegram.org"></script>
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="bg-overlay"></div>
<canvas id="snow-canvas"></canvas>

<div class="app-container">
  <div id="view-home" class="view active">
    <div class="top-bar">
      <div class="balance-pill">
        <div class="user-avatar" id="user-avatar">B</div>
        <span class="balance-text" id="top-balance">0</span>
        <span class="coin-icon">B</span>
      </div>
    </div>
    <div class="section-header"><h1 class="section-title">Xizmatlar</h1><span class="section-subtitle">Tezkor &amp; Kafolatli</span></div>
    <div class="glass-card hero-card" onclick="openPlatform('instagram')"><div class="card-left"><div class="platform-icon ig">📸</div><span class="card-label">Instagramda rekka chiqish</span></div><span>›</span></div>
    <div class="glass-card hero-card" onclick="openPlatform('telegram')"><div class="card-left"><div class="platform-icon tg">✈️</div><span class="card-label">Telegramda rekka chiqish</span></div><span>›</span></div>
    <div class="glass-card hero-card" onclick="openPlatform('tiktok')"><div class="card-left"><div class="platform-icon tt">🎵</div><span class="card-label">TikTokda rekka chiqish</span></div><span>›</span></div>
  </div>

  <div id="view-services" class="view">
    <div class="sub-header"><button class="back-btn" onclick="goHome()">←</button><h2 class="sub-title" id="platform-title"></h2></div>
    <span class="form-label">Xizmat turini tanlang:</span>
    <div id="services-list"></div>
  </div>

  <div id="view-link" class="view">
    <div class="sub-header"><button class="back-btn" onclick="openPlatform(currentPlatformKey)">←</button><h2 class="sub-title" id="link-service-title"></h2></div>
    <label class="form-label" id="link-prompt-label"></label>
    <input type="url" id="order-link-input" class="glass-input" />
    <button class="primary-btn" onclick="proceedToQuantity()">Davom etish →</button>
  </div>

  <div id="view-quantity" class="view">
    <div class="sub-header"><button class="back-btn" onclick="showView('view-link',true)">←</button><h2 class="sub-title" id="qty-service-title"></h2></div>
    <div class="info-box"><div style="font-weight:700" id="preview-platform-label"></div><div class="link-preview-url" id="preview-url-text"></div></div>
    <div class="info-box">
      <div class="qty-header"><div><div style="font-weight:700" id="qty-box-name"></div><div style="font-size:13px;margin-top:4px" id="qty-rate-text"></div></div><div style="font-size:13px;opacity:.7" id="qty-min-text"></div></div>
      <div class="qty-controls"><button class="qty-step-btn" onclick="changeQty(-100)">-100</button><div class="qty-display" id="qty-current-val">500</div><button class="qty-step-btn" onclick="changeQty(100)">+100</button></div>
      <div class="preset-row" id="preset-buttons"></div>
    </div>
    <div class="info-box">
      <div class="summary-row"><span class="summary-label">Xizmat</span><span class="summary-val" id="sum-service"></span></div>
      <div class="summary-row"><span class="summary-label">Miqdor</span><span class="summary-val" id="sum-qty"></span></div>
      <div class="summary-row divider"><span class="summary-label">Jami</span><span class="summary-val"><span id="sum-total">0</span><span class="coin-icon">B</span></span></div>
      <div class="summary-row"><span class="summary-label">Balansingiz</span><span class="summary-val"><span id="sum-balance">0</span><span class="coin-icon">B</span></span></div>
    </div>
    <button id="submit-order-btn" class="primary-btn" onclick="submitOrder()">Buyurtma berish 🚀</button>
  </div>

  <div id="view-tab" class="view"></div>
</div>

<div id="subscribe-modal-backdrop" class="modal-backdrop">
  <div class="success-modal">
    <div style="font-size:36px;margin-bottom:10px">📢</div>
    <h3 style="font-size:20px;margin-bottom:8px">Kanalga Obuna Bo'ling</h3>
    <p style="font-size:13px;opacity:.8;margin-bottom:16px">Ilovadan to'liq foydalanish uchun rasmiy kanallarga obuna bo'ling:</p>
    <div class="channel-card"><div><b>BonusCoin Rasmiy</b><div style="font-size:12px;opacity:.6">@bonuscoine</div></div><button class="join-btn" id="btn-ch-1" onclick="openChannelLink(1,'bonuscoine')">A'zo bo'lish →</button></div>
    <div class="channel-card"><div><b>Uluxanov UZS</b><div style="font-size:12px;opacity:.6">@uluxanov_uzs</div></div><button class="join-btn" id="btn-ch-2" onclick="openChannelLink(2,'uluxanov_uzs')">A'zo bo'lish →</button></div>
    <button class="verify-btn" onclick="verifySubscriptions()">✅ Obuna Bo'ldim / Tekshirish</button>
    <div id="sub-error-msg" style="color:#fca5a5;font-size:12px;margin-top:8px;display:none">Iltimos, avval ikkala kanalga ham a'zo bo'ling!</div>
  </div>
</div>

<div id="success-modal-backdrop" class="modal-backdrop">
  <div class="success-modal">
    <div style="font-size:40px;margin-bottom:8px">🎉</div>
    <h3 style="font-size:20px;margin-bottom:16px">Buyurtmangiz qabul qilindi!</h3>
    <div style="text-align:left;margin-bottom:18px">
      <div class="summary-row"><span class="summary-label">Xizmat</span><span class="summary-val" id="modal-service"></span></div>
      <div class="summary-row"><span class="summary-label">Buyurtma</span><span class="summary-val" id="modal-order-id"></span></div>
      <div class="summary-row"><span class="summary-label">Miqdor</span><span class="summary-val" id="modal-qty"></span></div>
      <div class="summary-row"><span class="summary-label">Narx</span><span class="summary-val"><span id="modal-price"></span><span class="coin-icon">B</span></span></div>
      <div style="margin-top:8px"><div class="summary-label">Havola</div><div class="link-preview-url" id="modal-link"></div></div>
    </div>
    <button class="primary-btn" onclick="closeSuccessModal()">Yopish</button>
  </div>
</div>

<div class="bottom-nav-wrapper" id="bottom-nav">
  <div class="snow-cap"></div>
  <nav class="bottom-nav">
    <div class="nav-item active" onclick="switchTab('home',this)"><span>🚀</span><span>BOOST</span></div>
    <div class="nav-item" onclick="switchTab('tasks',this)"><span class="red-dot" id="tasks-dot"></span><span>☑️</span><span>VAZIFALAR</span></div>
    <div class="nav-item" onclick="switchTab('gift',this)"><span>🎁</span><span>SOVG'A</span></div>
    <div class="nav-item" onclick="switchTab('auction',this)"><span>⚖️</span><span>AUKSION</span></div>
    <div class="nav-item" onclick="switchTab('profile',this)"><span>👤</span><span>PROFIL</span></div>
  </nav>
</div>

<script src="app.js"></script>
</body>
</html>
*{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none}
body{min-height:100vh;background:#101935 url('bg.png') center bottom/cover fixed;color:#fff;overflow-x:hidden;position:relative}
.bg-overlay{position:fixed;inset:0;background:rgba(10,16,38,.15);pointer-events:none;transition:.3s;z-index:0}
body.subpage-active .bg-overlay{background:rgba(9,14,34,.75);backdrop-filter:blur(3px)}
#snow-canvas{position:fixed;inset:0;pointer-events:none;z-index:1}
.app-container{position:relative;z-index:2;max-width:480px;margin:0 auto;padding:12px 16px 115px;min-height:100vh}
.top-bar{display:flex;justify-content:center;margin-bottom:14px}
.balance-pill{display:inline-flex;align-items:center;gap:8px;background:rgba(18,28,62,.78);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.22);padding:5px 14px 5px 6px;border-radius:999px}
.user-avatar{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#1d4ed8);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;border:1.5px solid rgba(255,255,255,.4);overflow:hidden}
.balance-text{font-size:16px;font-weight:700}
.coin-icon{width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fde047,#eab308 60%,#ca8a04);border:1.5px solid #fef08a;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;color:#713f12;flex-shrink:0}
.section-header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px}
.section-title{font-size:22px;font-weight:700}
.section-subtitle{font-size:13px;color:rgba(255,255,255,.8)}
.sub-header{display:flex;align-items:center;gap:12px;margin-bottom:18px}
.back-btn{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px}
.sub-title{font-size:20px;font-weight:700}
.glass-card{background:rgba(24,37,78,.65);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:14px 16px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;transition:transform .15s}
.glass-card:active{transform:scale(.98);background:rgba(34,52,108,.8)}
.glass-card.disabled{opacity:.65;cursor:not-allowed}
.hero-card{padding:20px 18px;margin-bottom:16px;border-radius:22px}
.card-left{display:flex;align-items:center;gap:14px}
.platform-icon{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:24px}
.hero-card .platform-icon{width:54px;height:54px;border-radius:16px;font-size:28px}
.platform-icon.ig{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%)}
.platform-icon.tg{background:linear-gradient(135deg,#38bdf8,#0284c7)}
.platform-icon.tt{background:#0f172a;border:1px solid rgba(255,255,255,.15)}
.platform-icon.yt{background:linear-gradient(135deg,#ef4444,#b91c1c)}
.service-icon-box{width:44px;height:44px;border-radius:12px;background:rgba(12,18,38,.85);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:20px}
.card-label{font-size:16px;font-weight:600}
.card-sub{font-size:12px;color:rgba(255,255,255,.65);margin-top:2px}
.badge-soon{background:rgba(239,68,68,.25);border:1px solid rgba(248,113,113,.45);color:#fca5a5;font-size:12px;font-weight:600;padding:5px 10px;border-radius:999px}
.form-label{font-size:15px;color:rgba(255,255,255,.9);margin-bottom:12px;display:block}
.glass-input{width:100%;background:rgba(24,37,78,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.28);border-radius:18px;padding:16px;color:#fff;font-size:15px;outline:none;margin-bottom:14px}
.primary-btn{width:100%;background:linear-gradient(135deg,#2563eb,#1d4ed8);border:1px solid rgba(255,255,255,.28);color:#fff;font-size:16px;font-weight:700;padding:15px;border-radius:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}
.primary-btn:active{transform:scale(.98)}
.primary-btn.insufficient{background:rgba(30,41,75,.55);border-color:rgba(255,255,255,.12);color:rgba(255,255,255,.45);cursor:not-allowed}
.primary-btn.green{background:linear-gradient(135deg,#10b981,#059669)}
.primary-btn.gold{background:linear-gradient(135deg,#f59e0b,#d97706)}
.info-box{background:rgba(24,37,78,.68);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:16px;margin-bottom:12px}
.link-preview-url{font-size:13px;color:rgba(255,255,255,.75);word-break:break-all;margin-top:4px}
.qty-header{display:flex;justify-content:space-between;margin-bottom:14px}
.qty-controls{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.qty-step-btn{background:rgba(15,23,52,.75);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:15px;font-weight:700;padding:14px 16px;border-radius:14px;cursor:pointer}
.qty-display{flex:1;text-align:center;background:rgba(15,23,52,.55);border:1px solid rgba(255,255,255,.22);padding:14px;border-radius:14px;font-size:18px;font-weight:700}
.preset-row{display:flex;gap:8px;flex-wrap:wrap}
.preset-btn{background:rgba(15,23,52,.65);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:13px;font-weight:600;padding:7px 14px;border-radius:999px;cursor:pointer}
.preset-btn.active{background:rgba(59,130,246,.55);border-color:#60a5fa}
.summary-row{display:flex;justify-content:space-between;align-items:center;padding:7px 0;font-size:15px}
.summary-row.divider{border-top:1px solid rgba(255,255,255,.12);margin-top:6px;padding-top:12px}
.summary-label{color:rgba(255,255,255,.7)}
.summary-val{font-weight:700;display:flex;align-items:center;gap:6px}
.modal-backdrop{position:fixed;inset:0;background:rgba(8,12,28,.82);backdrop-filter:blur(8px);z-index:60;display:none;align-items:center;justify-content:center;padding:18px}
.modal-backdrop.active{display:flex}
.success-modal{width:100%;max-width:390px;background:rgba(24,38,82,.96);border:1px solid rgba(255,255,255,.25);border-radius:26px;padding:24px 18px;text-align:center}
.channel-card{background:rgba(14,23,54,.75);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:11px 12px;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;text-align:left}
.join-btn{background:#0ea5e9;color:#fff;border:none;padding:8px 13px;border-radius:999px;font-size:12px;font-weight:700;cursor:pointer}
.join-btn.joined{background:rgba(34,197,94,.25);border:1px solid #4ade80;color:#86efac}
.verify-btn{width:100%;margin-top:8px;background:#10b981;border:none;color:#fff;font-size:15px;font-weight:700;padding:15px;border-radius:16px;cursor:pointer}
.reward-pill{background:rgba(250,204,21,.18);border:1px solid rgba(250,204,21,.45);color:#fde047;font-size:13px;font-weight:700;padding:5px 10px;border-radius:999px;display:inline-flex;align-items:center;gap:5px}
.task-btn{background:#0ea5e9;border:none;color:#fff;font-size:12px;font-weight:700;padding:8px 14px;border-radius:999px;cursor:pointer}
.task-btn.claim{background:#10b981}
.task-btn.done{background:rgba(255,255,255,.12);color:rgba(255,255,255,.5);cursor:default}
.ref-box{background:rgba(12,18,42,.8);border:1px dashed rgba(250,204,21,.5);border-radius:14px;padding:12px;font-size:13px;color:#fde047;word-break:break-all;margin:10px 0}
.tap-arena{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 0}
.big-coin{width:210px;height:210px;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fef08a,#eab308 55%,#a16207);border:8px solid #fef9c3;box-shadow:0 12px 35px rgba(234,179,8,.45),inset 0 -8px 18px rgba(113,63,18,.6);display:flex;align-items:center;justify-content:center;font-size:96px;font-weight:900;color:#713f12;cursor:pointer;transition:transform .08s;position:relative}
.big-coin:active{transform:scale(.93)}
.tap-limit-box{width:100%;background:rgba(24,37,78,.72);border:1px solid rgba(255,255,255,.22);border-radius:18px;padding:12px 16px;margin-top:18px}
.tap-bar-bg{width:100%;height:10px;background:rgba(12,18,38,.8);border-radius:999px;overflow:hidden;margin-top:8px}
.tap-bar-fill{height:100%;background:linear-gradient(90deg,#fde047,#f59e0b);transition:width .2s}
.prof-hero{display:flex;flex-direction:column;align-items:center;text-align:center;margin-bottom:14px}
.prof-big-ava{width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#1d4ed8);border:3px solid rgba(255,255,255,.7);display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;overflow:hidden;margin-bottom:10px}
.prof-bal-banner{width:100%;background:rgba(24,37,78,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.25);border-radius:20px;padding:16px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:28px;font-weight:800;margin-bottom:12px}
.prof-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.prof-tile{background:rgba(24,37,78,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:16px 14px;cursor:pointer;text-align:left;transition:transform .12s}
.prof-tile:active{transform:scale(.97)}
.prof-tile-icon{width:38px;height:38px;border-radius:12px;background:rgba(10,16,36,.85);display:flex;align-items:center;justify-content:center;font-size:18px;margin-bottom:12px}
.prof-tile-title{font-size:15px;font-weight:700}
.bottom-nav-wrapper{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);width:calc(100% - 24px);max-width:456px;z-index:20}
.snow-cap{position:absolute;top:-6px;left:14px;right:14px;height:12px;background:#fff;border-radius:12px 12px 6px 6px;z-index:2;pointer-events:none}
.bottom-nav{background:rgba(22,36,82,.95);backdrop-filter:blur(16px);border:1.5px solid rgba(250,204,21,.55);border-radius:26px;display:flex;justify-content:space-around;padding:12px 6px 10px}
.nav-item{display:flex;flex-direction:column;align-items:center;gap:4px;color:rgba(255,255,255,.72);font-size:10px;font-weight:700;cursor:pointer;position:relative;flex:1}
.nav-item.active{color:#fde047}
.red-dot{position:absolute;top:-2px;right:22%;width:8px;height:8px;background:#ef4444;border-radius:50%;border:1.5px solid #162452}
.view{display:none}
.view.active{display:block}
const tg=window.Telegram?.WebApp;
let tgUser={id:'777001',first_name:'Otabek',username:'uluhanov',photo_url:''};
if(tg){
  tg.ready();tg.expand();
  if(tg.initDataUnsafe?.user){
    tgUser=tg.initDataUnsafe.user;
    const html=tgUser.photo_url?`<img src="${tgUser.photo_url}" style="width:100%;height:100%;object-fit:cover">`:(tgUser.first_name||'B')[0].toUpperCase();
    document.getElementById('user-avatar').innerHTML=html;
  }
}

let ch1=false,ch2=false;
if(localStorage.getItem('bc_sub')!=='1')document.getElementById('subscribe-modal-backdrop').classList.add('active');
function openChannelLink(n,user){
  const url='https://t.me;
  if(n===1){ch1=true;const b=document.getElementById('btn-ch-1');b.textContent='Ochildi ✓';b.classList.add('joined')}
  else{ch2=true;const b=document.getElementById('btn-ch-2');b.textContent='Ochildi ✓';b.classList.add('joined')}
  document.getElementById('sub-error-msg').style.display='none';
  tg?.openTelegramLink?tg.openTelegramLink(url):window.open(url,'_blank');
}
function verifySubscriptions(){
  if(!ch1||!ch2){document.getElementById('sub-error-msg').style.display='block';return}
  localStorage.setItem('bc_sub','1');
  userBalance+=100;updateBalanceUI();
  document.getElementById('subscribe-modal-backdrop').classList.remove('active');
}

let userBalance=localStorage.getItem('bc_bal')!==null?Number(localStorage.getItem('bc_bal')):0;
const fmt=n=>n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function updateBalanceUI(){
  localStorage.setItem('bc_bal',userBalance);
  document.getElementById('top-balance').textContent=userBalance>=10000?(userBalance/1000).toFixed(1)+'K':fmt(userBalance);
  document.getElementById('sum-balance').textContent=fmt(userBalance);
}

const PLATFORMS={
  instagram:{title:'Instagramda rekka chiqish',linkLabel:'Instagram post/video havolasini kiriting:',previewLabel:'Instagram havolasi',placeholder:'https://instagram.com:[
    {name:'Video Prasmotr',rate:150,min:500,presets:[500,1000,2500,5000],icon:'▶️'},
    {name:'Video Share (Ulashish)',rate:300,min:500,presets:[500,1000,2500,5000],icon:'🔗'},
    {name:'Postga Like',rate:400,min:100,presets:[100,500,1000,2500],icon:'❤️'},
    {name:'Profilga Obunachi',rate:4000,min:100,presets:[100,500,1000,5000],icon:'👤',soon:true}
  ]},
  telegram:{title:'Telegramda rekka chiqish',linkLabel:'Telegram kanal yoki post havolasini kiriting:',previewLabel:'Telegram havolasi',placeholder:'https://t.me:[
    {name:'Kanal postiga prasmotr',rate:100,min:500,presets:[500,1000,2500,5000],icon:'👁️'},
    {name:'Kanal postiga reaksiya',rate:250,min:100,presets:[100,500,1000,2500],icon:'🔥'},
    {name:'Kanalga obunachi',rate:3500,min:100,presets:[100,500,1000,5000],icon:'👤'}
  ]},
  tiktok:{title:'TikTokda rekka chiqish',linkLabel:'TikTok video havolasini kiriting:',previewLabel:'TikTok havolasi',placeholder:'https://tiktok.com:[
    {name:'Video Prasmotr',rate:120,min:500,presets:[500,1000,2500,5000],icon:'👁️'},
    {name:'Postga Like',rate:350,min:100,presets:[100,500,1000,2500],icon:'❤️'},
    {name:'Video Share (Saqlash/Ulashish)',rate:250,min:500,presets:[500,1000,2500,5000],icon:'🔗'}
  ]}
};

let currentPlatformKey=null,currentService=null,enteredLink='',currentQty=100;
function showView(id,sub=false){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.body.classList.toggle('subpage-active',sub);
  document.getElementById('bottom-nav').style.display=sub?'none':'block';
}
function goHome(){showView('view-home',false);updateBalanceUI()}
function openPlatform(k){
  currentPlatformKey=k;const p=PLATFORMS[k];
  document.getElementById('platform-title').textContent=p.title;
  const l=document.getElementById('services-list');l.innerHTML='';
  p.services.forEach(s=>{
    const c=document.createElement('div');
    c.className='glass-card'+(s.soon?' disabled':'');
    c.innerHTML=`<div class="card-left"><div class="service-icon-box">${s.icon}</div><div><div class="card-label">${s.name}</div><div class="card-sub">1 000 ta = ${fmt(s.rate)} B</div></div></div>${s.soon?'<span class="badge-soon">⏳ Tez kunda</span>':'<span>›</span>'}`;
    if(!s.soon)c.onclick=()=>openLinkStep(s);
    l.appendChild(c);
  });
  showView('view-services',true);
}
function openLinkStep(s){
  currentService=s;const p=PLATFORMS[currentPlatformKey];
  document.getElementById('link-service-title').textContent=s.name;
  document.getElementById('link-prompt-label').textContent=p.linkLabel;
  const i=document.getElementById('order-link-input');i.placeholder=p.placeholder;i.value='';
  showView('view-link',true);
}
function proceedToQuantity(){
  const v=document.getElementById('order-link-input').value.trim();
  if(!v)return alert('Iltimos, havolani kiriting!');
  enteredLink=v;const p=PLATFORMS[currentPlatformKey];
  document.getElementById('qty-service-title').textContent=currentService.name;
  document.getElementById('preview-platform-label').textContent=p.previewLabel;
  document.getElementById('preview-url-text').textContent=enteredLink;
  document.getElementById('qty-box-name').textContent=currentService.name;
  document.getElementById('qty-rate-text').textContent=`1 000 ta = ${fmt(currentService.rate)} B coin`;
  document.getElementById('qty-min-text').textContent=`Min: ${currentService.min}`;
  document.getElementById('sum-service').textContent=currentService.name;
  currentQty=currentService.min;renderPresets();recalculateOrder();showView('view-quantity',true);
}
function renderPresets(){
  const b=document.getElementById('preset-buttons');b.innerHTML='';
  currentService.presets.forEach(p=>{
    const btn=document.createElement('button');
    btn.className='preset-btn'+(p===currentQty?' active':'');
    btn.textContent=p>=1000?(p/1000)+'K':p;
    btn.onclick=()=>{currentQty=p;renderPresets();recalculateOrder()};
    b.appendChild(btn);
  });
}
function changeQty(d){if(currentQty+d>=currentService.min){currentQty+=d;renderPresets();recalculateOrder()}}
function recalculateOrder(){
  const t=Math.ceil((currentQty/1000)*currentService.rate);
  document.getElementById('qty-current-val').textContent=fmt(currentQty);
  document.getElementById('sum-qty').textContent=fmt(currentQty)+' ta';
  document.getElementById('sum-total').textContent=fmt(t);
  document.getElementById('sum-balance').textContent=fmt(userBalance);
  const btn=document.getElementById('submit-order-btn');
  if(userBalance<t){btn.classList.add('insufficient');btn.textContent='Sariq B coin yetarli emas';btn.disabled=true}
  else{btn.classList.remove('insufficient');btn.textContent='Buyurtma berish 🚀';btn.disabled=false}
}
function submitOrder(){
  const t=Math.ceil((currentQty/1000)*currentService.rate);
  if(userBalance<t)return;
  userBalance-=t;updateBalanceUI();
  const oid='#'+Math.floor(1e8+Math.random()*9e8);
  const orders=JSON.parse(localStorage.getItem('bc_orders')||'[]');
  orders.unshift({id:oid,service:currentService.name,qty:currentQty,price:t});
  localStorage.setItem('bc_orders',JSON.stringify(orders));
  document.getElementById('modal-service').textContent=currentService.name;
  document.getElementById('modal-order-id').textContent=oid;
  document.getElementById('modal-qty').textContent=fmt(currentQty)+' ta';
  document.getElementById('modal-price').textContent=fmt(t);
  document.getElementById('modal-link').textContent=enteredLink;
  document.getElementById('success-modal-backdrop').classList.add('active');
}
function closeSuccessModal(){document.getElementById('success-modal-backdrop').classList.remove('active');goHome()}
const TASKS=[
  {id:'t_tg',title:'Telegram kanalimizga obuna',reward:100,url:'https://t.me:'✈️'},
  {id:'t_ig',title:'Instagram sahifamizga obuna',reward:100,url:'https://instagram.com',icon:'📸'},
  {id:'t_yt',title:'YouTube kanalimizga obuna',reward:100,url:'https://youtube.com',icon:'▶️'}
];
let taskStates=JSON.parse(localStorage.getItem('bc_tasks')||'{}');
function updateTaskDot(){
  const left=TASKS.some(t=>(taskStates[t.id]||'new')!=='done');
  document.getElementById('tasks-dot').style.display=left?'block':'none';
}
function startTask(id,url){
  taskStates[id]='opened';localStorage.setItem('bc_tasks',JSON.stringify(taskStates));
  switchTab('tasks',document.querySelectorAll('.nav-item')[1]);
  tg?.openTelegramLink&&url.includes('t.me')?tg.openTelegramLink(url):window.open(url,'_blank');
}
function claimTask(id,reward){
  taskStates[id]='done';localStorage.setItem('bc_tasks',JSON.stringify(taskStates));
  userBalance+=reward;updateBalanceUI();updateTaskDot();
  switchTab('tasks',document.querySelectorAll('.nav-item')[1]);
}
function copyRef(){
  const el=document.createElement('textarea');
  el.value=`https://t.me{tgUser.id}`;
  document.body.appendChild(el);el.select();document.execCommand('copy');document.body.removeChild(el);
  alert('Taklif havolasi nusxalandi!');
}

function getTodayTap(){
  const today=new Date().toDateString();
  if(localStorage.getItem('bc_tap_date')!==today){
    localStorage.setItem('bc_tap_date',today);
    localStorage.setItem('bc_tap_used','0');
  }
  return Number(localStorage.getItem('bc_tap_used')||0);
}
function tapBigCoin(){
  let used=getTodayTap();
  if(used>=500)return alert('Bugungi 500 ta tanga limiti tugadi! Ertaga yana bosing.');
  used++;userBalance++;
  localStorage.setItem('bc_tap_used',used);
  updateBalanceUI();
  tg?.HapticFeedback?.impactOccurred('light');
  document.getElementById('tap-bal-val').textContent=fmt(userBalance);
  document.getElementById('tap-rem-val').textContent=(500-used)+' / 500';
  document.getElementById('tap-bar-fill').style.width=((500-used)/5)+'%';
}

function usePromo(){
  const code=prompt('Promokodni kiriting:');
  if(!code)return;
  if(code.toUpperCase()==='BONUS2026'&&!localStorage.getItem('bc_promo1')){
    localStorage.setItem('bc_promo1','1');userBalance+=200;updateBalanceUI();
    switchTab('profile',document.querySelectorAll('.nav-item')[4]);
    alert('Tabriklaymiz! +200 sariq B coin qo\'shildi!');
  }else alert('Promokod noto\'g\'ri yoki avval ishlatilgan!');
}
function sendCoins(){
  const to=prompt('Qabul qiluvchi ID yoki @username:');
  if(!to)return;
  const amt=Number(prompt('Qancha sariq B coin yuborasiz? (Min: 100)'));
  if(!amt||amt<100||amt>userBalance)return alert('Mablag\' yetarli emas yoki miqdor xato!');
  userBalance-=amt;updateBalanceUI();
  switchTab('profile',document.querySelectorAll('.nav-item')[4]);
  alert(`${to} foydalanuvchisiga ${fmt(amt)} B coin yuborildi!`);
}

function switchTab(t,el){
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  el.classList.add('active');
  if(t==='home')return goHome();
  const box=document.getElementById('view-tab');
  if(t==='tasks'){
    const listHtml=TASKS.map(tk=>{
      const st=taskStates[tk.id]||'new';
      const btn=st==='new'?`<button class="task-btn" onclick="startTask('${tk.id}','${tk.url}')">Bajarish</button>`:st==='opened'?`<button class="task-btn claim" onclick="claimTask('${tk.id}',${tk.reward})">Olish +${tk.reward} B</button>`:`<button class="task-btn done">Bajarildi ✓</button>`;
      return `<div class="glass-card" style="cursor:default"><div class="card-left"><div class="service-icon-box">${tk.icon}</div><div><div class="card-label" style="font-size:15px">${tk.title}</div><div class="reward-pill" style="margin-top:4px">+${tk.reward} <span class="coin-icon" style="width:15px;height:15px;font-size:9px">B</span></div></div></div>${btn}</div>`;
    }).join('');
    box.innerHTML=`<div class="section-header"><h1 class="section-title">Vazifalar</h1><span class="section-subtitle">Sariq B ishlang</span></div>${listHtml}<div class="info-box" style="margin-top:14px"><div style="font-weight:700;font-size:16px;margin-bottom:4px">👥 Do'stlarni taklif qilish</div><div style="font-size:13px;opacity:.8">Har bir qo'shilgan do'st uchun <b>+50 B</b> sariq coin oling!</div><div class="ref-box">https://t.me{tgUser.id}</div><button class="primary-btn gold" onclick="copyRef()">📋 Havolani nusxalash</button></div>`;
  }else if(t==='gift'){
    const used=getTodayTap();const rem=500-used;
    box.innerHTML=`<div class="section-header"><h1 class="section-title">Sovg'a</h1><span class="section-subtitle">Tangani bosing</span></div><div class="tap-arena"><div style="display:flex;align-items:center;gap:8px;font-size:28px;font-weight:800;margin-bottom:22px"><span class="coin-icon" style="width:28px;height:28px;font-size:14px">B</span><span id="tap-bal-val">${fmt(userBalance)}</span></div><div class="big-coin" onclick="tapBigCoin()">B</div><div class="tap-limit-box"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700"><span>⚡ Kunlik limit</span><span id="tap-rem-val">${rem} / 500</span></div><div class="tap-bar-bg"><div class="tap-bar-fill" id="tap-bar-fill" style="width:${rem/5}%"></div></div></div></div>`;
  }else if(t==='auction'){
    box.innerHTML=`<div class="section-header"><h1 class="section-title">Auksion</h1><span class="section-subtitle">⏳ Tez kunda</span></div><div class="info-box" style="text-align:center;padding:38px 18px"><div style="font-size:52px;margin-bottom:12px">⚖️</div><h3 style="font-size:20px;margin-bottom:8px">Tez kunda ishga tushadi</h3><p style="font-size:14px;opacity:.75;line-height:1.5">Auksion bo'limi ustida ish olib borilmoqda. Tez orada sariq B coinlar evaziga sovg'alar uchun bellashishingiz mumkin bo'ladi!</p></div>`;
  }else if(t==='profile'){
    const ava=tgUser.photo_url?`<img src="${tgUser.photo_url}" style="width:100%;height:100%;object-fit:cover">`:(tgUser.first_name||'B')[0].toUpperCase();
    const orders=JSON.parse(localStorage.getItem('bc_orders')||'[]');
    const hist=orders.length?orders.map(o=>`<div class="info-box" style="padding:12px 14px"><div style="display:flex;justify-content:space-between;font-weight:700;font-size:14px"><span>${o.service}</span><span style="color:#fde047">-${fmt(o.price)} B</span></div><div style="font-size:12px;opacity:.7;margin-top:4px">${o.id} • ${fmt(o.qty)} ta</div></div>`).join(''):'';
    box.innerHTML=`<div class="prof-hero"><div class="prof-big-ava">${ava}</div><div style="font-size:20px;font-weight:700">${tgUser.first_name}</div><div style="font-size:13px;opacity:.75">${tgUser.username?'@'+tgUser.username:'ID: '+tgUser.id}</div></div><div class="prof-bal-banner"><span class="coin-icon" style="width:28px;height:28px;font-size:14px">B</span><span>${fmt(userBalance)}</span></div><div class="prof-grid"><div class="prof-tile" onclick="usePromo()"><div class="prof-tile-icon">🎟️</div><div class="prof-tile-title">Promokod</div></div><div class="prof-tile" onclick="sendCoins()"><div class="prof-tile-icon">▶️</div><div class="prof-tile-title">Tanga yuborish</div></div><div class="prof-tile" onclick="alert('Top 100 reyting tez kunda yangilanadi!')"><div class="prof-tile-icon">📊</div><div class="prof-tile-title">Reyting</div></div><div class="prof-tile" onclick="alert('VIP tariflar va pullik paketlar tez kunda!')"><div class="prof-tile-icon">🏅</div><div class="prof-tile-title">Pullik xizmatlar</div></div></div>${hist}`;
  }
  showView('view-tab',false);
}

const c=document.getElementById('snow-canvas'),ctx=c.getContext('2d');let fl=[];
function rs(){c.width=innerWidth;c.height=innerHeight}addEventListener('resize',rs);rs();
for(let i=0;i<40;i++)fl.push({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2.5+1,d:Math.random()+.4});
(function sn(){ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();fl.forEach(f=>{ctx.moveTo(f.x,f.y);ctx.arc(f.x,f.y,f.r,0,6.28);f.y+=f.d;if(f.y>c.height){f.y=-5;f.x=Math.random()*c.width}});ctx.fill();requestAnimationFrame(sn)})();

updateBalanceUI();
updateTaskDot();
