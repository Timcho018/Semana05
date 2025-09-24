/* =========================
   App state & initial data
   ========================= */
const TESTIMONIOS = [
  {name:'María Gómez', text:'Con su crédito pude ampliar mi taller. Atención humana y trámites rápidos.', img:'https://randomuser.me/api/portraits/women/44.jpg', stars:5},
  {name:'Carlos R.', text:'Las cuotas se adaptaron a mi flujo. Me ayudaron a planificar ventas estacionales.', img:'https://randomuser.me/api/portraits/men/36.jpg', stars:5},
  {name:'Lucía P.', text:'Ahorro programado que realmente funcionó. Excelente servicio.', img:'https://randomuser.me/api/portraits/women/68.jpg', stars:4},
  {name:'Andrés L.', text:'Financiaron mi local y el proceso fue clarísimo. Recomendados.', img:'https://randomuser.me/api/portraits/men/21.jpg', stars:5}
];

const BRANCHES = [
  {id:1,name:'Centro Financiero',lat:-12.046374,lng:-77.042793,address:'Av. Principal 123, Lima',phone:'+51 1 234 567'},
  {id:2,name:'Sucursal Norte',lat:-11.992075,lng:-77.073686,address:'Jr. Comercio 45, Lima Norte',phone:'+51 1 987 654'},
  {id:3,name:'Sucursal Sur',lat:-12.120000,lng:-76.994000,address:'Av. Sur 789, Lima Sur',phone:'+51 1 555 321'}
];

const GALLERY = [
  'https://images.unsplash.com/photo-1542223616-7f5d0a5d3f7b?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1486704059251-4e3665cd6d52?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1600&auto=format&fit=crop'
];

let map, markers = [], favoriteBranchId = localStorage.getItem('favBranch') || null;
let amortChart;

/* =========================
   Utilities: toast, confetti
   ========================= */
function toast(message, type='info', time=3200) {
  const el = document.createElement('div');
  el.className = 'app-toast fade-in';
  el.innerHTML = `<div style="display:flex;align-items:center;gap:10px">
    <div style="font-size:20px">${type==='success'?'✅':type==='error'?'⛔':'💬'}</div>
    <div><strong>${message}</strong></div>
  </div>`;
  document.getElementById('toastArea').appendChild(el);
  setTimeout(()=> el.style.opacity=0, time-400);
  setTimeout(()=> el.remove(), time);
}

function confettiBurst(x=window.innerWidth-120, y=window.innerHeight-120, count=28) {
  for(let i=0;i<count;i++){
    const c = document.createElement('div');
    c.style.position='fixed';
    c.style.left = (x + (Math.random()*120-60))+'px';
    c.style.top = (y + (Math.random()*60-30))+'px';
    c.style.width='10px'; c.style.height='10px'; c.style.borderRadius='2px';
    c.style.background = ['#ff6b81','#ffd166','#6be7ff','#9b8cff'][Math.floor(Math.random()*4)];
    c.style.zIndex=3000; c.style.opacity=1;
    c.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`;
    c.style.transition = 'transform 1000ms cubic-bezier(.2,.9,.2,1), opacity 900ms';
    document.body.appendChild(c);
    setTimeout(()=> {
      c.style.transform = `translateY(${200+Math.random()*200}px) translateX(${(Math.random()-0.5)*300}px) rotate(${Math.random()*720}deg)`;
      c.style.opacity = 0;
    },10);
    setTimeout(()=> c.remove(),1100);
  }
}

/* =========================
   Page behavior: show/hide sections
   ========================= */
function hideAll(){
  ['home','products','simulator','branches','gallery','contact'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.style.display = 'none';
  });
}
function showSection(id){
  hideAll();
  const el = document.getElementById(id);
  if(!el) return;
  el.style.display = 'block';
  el.scrollIntoView({behavior:'smooth'});
  if(id==='simulator') { 
    document.getElementById('statSims').textContent = parseInt(document.getElementById('statSims').textContent || '0') + 1; 
  }
}

function scrollToSection(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
}

/* =========================
   Fill dynamic content
   ========================= */
function populateTestimonials(){
  const container = document.getElementById('testiGrid');
  TESTIMONIOS.forEach((t,i)=>{
    const card = document.createElement('div'); card.className='testi-card';
    card.innerHTML = `<div class="testi-inner p-3">
      <div style="display:flex;gap:12px;align-items:center">
        <div class="testi-avatar"><img src="${t.img}" alt="${t.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/></div>
        <div>
          <strong>${t.name}</strong>
          <div class="stars">${'★'.repeat(t.stars)}${'☆'.repeat(5-t.stars)}</div>
        </div>
      </div>
      <p style="color:var(--muted);margin-top:10px">${t.text}</p>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="nav-btn" onclick="toast('Gracias por valorar a ${t.name}','success')"><i class="bi bi-hand-thumbs-up"></i> Me gusta</button>
        <button class="nav-btn" onclick="toast('Enviamos su testimonio a revisión','info')"><i class="bi bi-chat-left-quote"></i> Comentar</button>
      </div>
    </div>`;
    container.appendChild(card);
  });
}

/* =========================
   Simulator math + chart
   ========================= */
function computeAmort(monto, plazo, tasaAnual){
  const tasa = tasaAnual/100/12;
  const cuota = (monto * tasa) / (1 - Math.pow(1 + tasa, -plazo));
  let saldo = monto; const rows=[];
  for(let i=1;i<=plazo;i++){
    const interes = saldo * tasa;
    const amort = cuota - interes;
    saldo = Math.max(0, saldo - amort);
    rows.push({mes:i, cuota:cuota, interes:interes, amort:amort, saldo:saldo});
  }
  return {cuota, rows};
}
function renderChart(rows){
  const ctx = document.getElementById('amortChart').getContext('2d');
  const labels = rows.map(r=>'M'+r.mes);
  const dataSaldo = rows.map(r=>r.saldo.toFixed(2));
  if(amortChart) amortChart.destroy();
  amortChart = new Chart(ctx, {
    type:'line',
    data:{ labels, datasets:[
      { label:'Saldo', data: dataSaldo, tension:0.45, borderColor:'#ffd166', backgroundColor:'rgba(255,209,102,0.06)', pointRadius:2, fill:true }
    ]},
    options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ y:{ ticks:{color:'#cfe8ff'}}, x:{ ticks:{color:'#cfe8ff'} } } }
  });
}

/* =========================
   Branches: map + list
   ========================= */
function initMap(){
  map = L.map('map', {scrollWheelZoom:false}).setView([-12.0464,-77.0428], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution:'© OpenStreetMap'}).addTo(map);
  BRANCHES.forEach(b=>{
    const m = L.marker([b.lat,b.lng], {title:b.name}).addTo(map)
      .bindPopup(`<strong>${b.name}</strong><br>${b.address}<br><small>${b.phone}</small>`);
    markers.push({id:b.id, marker:m});
  });
  renderBranchList();
}

function renderBranchList(){
  const container = document.getElementById('branchList'); container.innerHTML='';
  BRANCHES.forEach(b=>{
    const el = document.createElement('div'); el.className='branch-item fade-in';
    if(favoriteBranchId && parseInt(favoriteBranchId)===b.id) el.classList.add('active');
    el.innerHTML = `<strong>${b.name}</strong><div style="color:var(--muted);font-size:13px">${b.address}</div>`;
    el.onclick = ()=> { focusBranch(b.id); };
    container.appendChild(el);
  });
}

function focusBranch(id){
  const b = BRANCHES.find(x=>x.id===id); if(!b) return;
  map.setView([b.lat,b.lng], 15, {animate:true});
  const m = markers.find(x=>x.id===id)?.marker;
  if(m) m.openPopup();
  document.querySelectorAll('.branch-item').forEach(el=>el.classList.remove('active'));
  const listItems = Array.from(document.querySelectorAll('.branch-item'));
  const idx = BRANCHES.findIndex(x=>x.id===id);
  if(listItems[idx]) listItems[idx].classList.add('active');
  toast(`${b.name} seleccionada`, 'success');
}

/* =========================
   Gallery
   ========================= */
function renderGallery(){
  const g = document.getElementById('galleryGrid'); g.innerHTML='';
  GALLERY.forEach((src,i)=>{
    const d = document.createElement('div'); d.className='gallery-item';
    d.innerHTML = `<a href="#" data-src="${src}"><img src="${src}&w=900" alt="Foto ${i+1}" loading="lazy"></a>`;
    g.appendChild(d);
  });
  g.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const src = a.dataset.src;
      document.getElementById('imgModalImg').src = src+'&w=1600';
      const m = new bootstrap.Modal(document.getElementById('imgModal'));
      m.show();
    });
  });
}

/* =========================
   Persistencia simulaciones & UI init
   ========================= */
function loadStoredSim(){
  const s = JSON.parse(localStorage.getItem('lastSim') || 'null');
  if(!s) return;
  document.getElementById('monto').value = s.monto;
  document.getElementById('plazo').value = s.plazo;
  document.getElementById('tasa').value = s.tasa;
  document.getElementById('plazoValue').textContent = s.plazo;
  document.getElementById('tasaValue').textContent = s.tasa;
  toast('Última simulación cargada', 'info', 1800);
  const res = computeAmort(s.monto, s.plazo, s.tasa);
  renderSummary(res, s.monto, s.plazo, s.tasa);
}

function renderSummary(res, monto, plazo, tasa){
  document.getElementById('summary').innerHTML = `
    <div><strong>Cuota mensual:</strong> S/ ${res.cuota.toFixed(2)}</div>
    <div style="color:var(--muted);margin-top:8px">Monto: S/ ${monto} • Plazo: ${plazo} meses • Tasa anual: ${tasa}%</div>
  `;
  renderChart(res.rows);
}

/* =========================
   Event listeners
   ========================= */
document.addEventListener('DOMContentLoaded', ()=> {
  setTimeout(()=>{
    document.getElementById('preloader').style.opacity = 0;
    setTimeout(()=> document.getElementById('preloader').remove(), 800);
  }, 900);

  populateTestimonials();
  renderGallery();
  setTimeout(()=>{ 
    document.getElementById('statBranches').textContent = BRANCHES.length; 
    document.getElementById('totalClients').textContent = '+12,348 clientes'; 
  },400);

  const plazo = document.getElementById('plazo');
  const tasa = document.getElementById('tasa');
  plazo.addEventListener('input', ()=> document.getElementById('plazoValue').textContent = plazo.value);
  tasa.addEventListener('input', ()=> document.getElementById('tasaValue').textContent = tasa.value);

  document.getElementById('simForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const monto = parseFloat(document.getElementById('monto').value) || 0;
    const plazoVal = parseInt(document.getElementById('plazo').value);
    const tasaVal = parseFloat(document.getElementById('tasa').value);

    if(monto < 100) { toast('Ingrese monto mínimo S/100','error'); return; }

    const res = computeAmort(monto, plazoVal, tasaVal);
    renderSummary(res, monto, plazoVal, tasaVal);
    toast('Simulación generada ✔️', 'success');
    confettiBurst();
    localStorage.setItem('lastSim', JSON.stringify({monto, plazo:plazoVal, tasa:tasaVal, date: new Date().toISOString()}));
    document.getElementById('statSims').textContent = parseInt(document.getElementById('statSims').textContent || '0') + 1;
  });

  document.getElementById('saveSimBtn').addEventListener('click', ()=>{
    const monto = parseFloat(document.getElementById('monto').value) || 0;
    const plazoVal = parseInt(document.getElementById('plazo').value);
    const tasaVal = parseFloat(document.getElementById('tasa').value);
    localStorage.setItem('savedSim', JSON.stringify({monto, plazo:plazoVal, tasa:tasaVal, date: new Date().toISOString()}));
    toast('Simulación guardada en localStorage', 'success');
  });

  document.getElementById('resetSimBtn').addEventListener('click', ()=>{
    document.getElementById('monto').value = 5000; 
    document.getElementById('plazo').value=12; 
    document.getElementById('tasa').value=12;
    document.getElementById('plazoValue').textContent=12; 
    document.getElementById('tasaValue').textContent=12;
    document.getElementById('summary').innerHTML = 'Use el formulario para ver el detalle del plan.';
    if(amortChart) amortChart.destroy();
    toast('Simulador reseteado','info');
  });

  document.getElementById('contactForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    toast('Solicitud enviada. Te contactaremos pronto.','success');
    confettiBurst(window.innerWidth/2, window.innerHeight/2, 40);
    e.target.reset();
  });

  document.getElementById('favBranchBtn').addEventListener('click', ()=>{
    const active = BRANCHES.find((_,idx)=> document.querySelectorAll('.branch-item')[idx]?.classList.contains('active'));
    if(!active) { toast('Selecciona una sucursal primero','error'); return; }
    favoriteBranchId = active.id;
    localStorage.setItem('favBranch', favoriteBranchId);
    toast(`${active.name} guardada como favorita`, 'success');
    renderBranchList();
  });

  setTimeout(()=> {
    initMap();
    if(favoriteBranchId) focusBranch(parseInt(favoriteBranchId));
  }, 700);

  setTimeout(()=> loadStoredSim(), 900);
});

/* =========================
   Keyboard/UX shortcuts
   ========================= */
document.addEventListener('keydown', (e)=>{
  if(e.key==='g' && (e.ctrlKey||e.metaKey)) { 
    e.preventDefault(); 
    showSection('gallery'); 
    toast('Atajo: Galería abierta','info',1500); 
  }
});

/* =========================
   Small polish: hover hero figure zoom
   ========================= */
const heroFig = document.getElementById('heroFigure');
heroFig.addEventListener('mousemove', (ev)=>{
  const w = heroFig.clientWidth, h = heroFig.clientHeight;
  const x = (ev.clientX - heroFig.getBoundingClientRect().left)/w - 0.5;
  const y = (ev.clientY - heroFig.getBoundingClientRect().top)/h - 0.5;
  heroFig.querySelector('img').style.transform = `translate(${x*6}px, ${y*6}px) scale(1.03) rotate(${x*2}deg)`;
});
heroFig.addEventListener('mouseleave', ()=> heroFig.querySelector('img').style.transform = 'scale(1)');