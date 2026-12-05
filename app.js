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
                                                 
