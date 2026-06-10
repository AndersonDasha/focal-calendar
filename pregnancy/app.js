/* ════════════════════════════════════════════════════════════
   Nestling — app logic
   ════════════════════════════════════════════════════════════ */
'use strict';

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

/* ── State (persisted in localStorage) ── */
const store = {
  get week(){ return +(localStorage.getItem('nest_week') || 0); },
  set week(v){ localStorage.setItem('nest_week', v); },
  get saved(){ try { return JSON.parse(localStorage.getItem('nest_saved') || '[]'); } catch { return []; } },
  set saved(v){ localStorage.setItem('nest_saved', JSON.stringify(v)); },
  get checked(){ try { return JSON.parse(localStorage.getItem('nest_checked') || '{}'); } catch { return {}; } },
  set checked(v){ localStorage.setItem('nest_checked', JSON.stringify(v)); }
};

function tint(hex, a){ // hex like #ff7eb6 -> rgba
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
}
function isSaved(id){ return store.saved.includes(id); }
function toggleSave(id){
  const s = store.saved;
  const i = s.indexOf(id);
  if (i >= 0) s.splice(i,1); else s.unshift(id);
  store.saved = s;
  updateSavedBadge();
}
function updateSavedBadge(){
  const n = store.saved.length;
  const b = $('#savedBadge');
  b.textContent = n; b.style.display = n ? 'grid' : 'none';
}

/* ── Card rendering ── */
function ratingHtml(p){ return `<span class="rating">★ ${p.rating}<span class="cnt">(${p.reviews})</span></span>`; }
function tagsHtml(tags){
  if (!tags || !tags.length) return '';
  return `<div class="tags">${tags.map(t=>`<span class="tag ${TAG_CLASS[t]||''}">${t}</span>`).join('')}</div>`;
}
function productCard(p){
  const cat = CAT_BY_ID[p.cat];
  return `<article class="prod" data-id="${p.id}">
    <button class="fav-btn ${isSaved(p.id)?'on':''}" data-fav="${p.id}" aria-label="Save">${isSaved(p.id)?'♥':'♡'}</button>
    <div class="thumb"><div class="tglow" style="background:radial-gradient(circle at 50% 40%, ${tint(cat.color,0.4)}, transparent 70%)"></div><span>${p.emoji}</span></div>
    <div class="body">
      <div class="pt-row"><div><h3>${p.name}</h3><div class="brand-name">${p.brand}</div></div></div>
      <div class="why">${p.why}</div>
      <div class="meta"><span class="price">${p.price}</span>${ratingHtml(p)}</div>
      ${tagsHtml(p.tags)}
    </div>
  </article>`;
}
function renderList(el, items, emptyMsg){
  if (!items.length){ el.innerHTML = emptyMsg || ''; return; }
  el.innerHTML = items.map(productCard).join('');
}

/* ── HOME ── */
function renderHero(){
  const w = store.week;
  const hero = $('#hero');
  if (!w){
    hero.innerHTML = `<div class="row"><div>
        <div class="week-lbl">Welcome 👋</div>
        <div style="font-family:'Fraunces',serif;font-size:24px;font-weight:600;line-height:1.15;max-width:240px">Let's personalize your picks</div>
        <div class="size-note">Tell us how far along you are and we'll tailor recommendations to your stage.</div>
        <button class="edit-week" id="setWeek" style="margin-top:14px;font-size:14px">Set my week →</button>
      </div><div class="fruit">🌸</div></div>`;
    $('#recoSub').textContent = 'Popular with expecting parents';
    return;
  }
  const [fruit, size] = sizeForWeek(w);
  const tri = trimesterForWeek(w);
  const pct = Math.min(100, Math.round(w/40*100));
  hero.innerHTML = `
    <div class="row">
      <div>
        <div class="week-lbl">You're in week</div>
        <div class="week-num">${w}</div>
        <div class="tri-pill" style="margin-top:10px">✨ ${TRI_LABEL[tri]}</div>
      </div>
      <div class="fruit">${fruit}</div>
    </div>
    <div class="size-note">Your baby is about the size of <b>${size}</b>. Here's what's worth having on hand right now.</div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <button class="edit-week" id="setWeek">Week ${w} of ~40 · Update →</button>`;
  $('#recoSub').textContent = `Best picks for ${TRI_LABEL[tri].toLowerCase()}`;
}

function recommendedProducts(){
  const w = store.week;
  if (!w){
    return PRODUCTS.filter(p => p.tags.includes("Bestseller") || p.tags.includes("Editor's pick")).slice(0,6);
  }
  const tri = trimesterForWeek(w);
  // Prioritize products relevant to current trimester, with editor picks first
  const scored = PRODUCTS.map(p => {
    let s = 0;
    if (p.tri.includes(tri)) s += 10;
    if (p.tri.includes(tri+1)) s += 4; // prep for what's next
    if (p.tags.includes("Editor's pick")) s += 3;
    if (p.tags.includes("Bestseller")) s += 2;
    return {p, s};
  }).filter(x => x.s >= 4).sort((a,b)=>b.s-a.s);
  return scored.slice(0,6).map(x=>x.p);
}

function renderCatGrid(){
  $('#catGrid').innerHTML = CATEGORIES.map(c=>`
    <div class="cat-card" data-cat="${c.id}">
      <div class="glow" style="background:radial-gradient(circle, ${tint(c.color,0.7)}, transparent 70%)"></div>
      <div class="emoji">${c.emoji}</div>
      <div><h3>${c.short}</h3><p>${c.desc}</p></div>
    </div>`).join('');
}

function renderHome(){
  renderHero();
  renderList($('#recoList'), recommendedProducts());
  renderCatGrid();
  renderList($('#pickList'), PRODUCTS.filter(p=>p.tags.includes("Editor's pick")).slice(0,5));
}

/* ── BROWSE ── */
let browseCat = 'all';
let browseTri = 0;
let searchQ = '';

function renderChips(){
  const catChips = $('#catChips');
  catChips.innerHTML =
    `<button class="chip ${browseCat==='all'?'active':''}" data-bcat="all">All</button>` +
    CATEGORIES.map(c=>`<button class="chip ${browseCat===c.id?'active':''}" data-bcat="${c.id}">${c.emoji} ${c.short}</button>`).join('');
  const triChips = $('#triChips');
  triChips.innerHTML =
    `<button class="chip ${browseTri===0?'active':''}" data-btri="0">Any stage</button>` +
    [1,2,3].map(t=>`<button class="chip ${browseTri===t?'active':''}" data-btri="${t}">${TRI_LABEL[t]}</button>`).join('');
}
function applyBrowse(){
  let items = PRODUCTS.slice();
  if (browseCat !== 'all') items = items.filter(p=>p.cat===browseCat);
  if (browseTri) items = items.filter(p=>p.tri.includes(browseTri));
  if (searchQ){
    const q = searchQ.toLowerCase();
    items = items.filter(p => (p.name+' '+p.brand+' '+p.why+' '+CAT_BY_ID[p.cat].name).toLowerCase().includes(q));
  }
  $('#browseCount').textContent = `${items.length} product${items.length!==1?'s':''}`;
  renderList($('#browseList'), items, `<div class="empty"><div class="em">🔍</div><h3>No matches</h3><p>Try a different category or search term.</p></div>`);
}
function renderBrowse(){ renderChips(); applyBrowse(); }

/* ── ESSENTIALS CHECKLIST ── */
let checkTri = 0; // 0 = auto from week
function renderCheckChips(){
  const active = checkTri || (store.week ? trimesterForWeek(store.week) : 1);
  $('#checkChips').innerHTML = [1,2,3].map(t=>
    `<button class="chip ${active===t?'active':''}" data-ctri="${t}">${TRI_LABEL[t]}</button>`).join('');
  return active;
}
function renderChecklist(){
  const tri = renderCheckChips();
  const items = CHECKLIST[tri];
  const checked = store.checked;
  let done = 0;
  const html = items.map((it,i)=>{
    const key = `t${tri}_${i}`;
    const isDone = !!checked[key];
    if (isDone) done++;
    return `<div class="check-item ${isDone?'done':''}" data-check="${key}">
      <div class="box">✓</div><span class="cemoji">${it.e}</span><span class="ct">${it.t}</span>
    </div>`;
  }).join('');
  $('#checkContent').innerHTML = `<div class="fade-in">${html}</div>`;
  $('#checkProgress').textContent = `${done}/${items.length} done · ${TRI_LABEL[tri].toLowerCase()}`;
}

/* ── SAVED ── */
function renderSaved(){
  const items = store.saved.map(id => PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  $('#savedSub').textContent = items.length ? `${items.length} item${items.length!==1?'s':''} saved` : 'Your wishlist';
  renderList($('#savedList'), items, `<div class="empty"><div class="em">♡</div><h3>Nothing saved yet</h3><p>Tap the heart on any product to add it to your wishlist.</p></div>`);
}

/* ── DETAIL SHEET ── */
function openSheet(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if (!p) return;
  const cat = CAT_BY_ID[p.cat];
  const saved = isSaved(id);
  $('#sheetBody').innerHTML = `
    <div class="big-thumb"><div class="tglow" style="background:radial-gradient(circle at 50% 40%, ${tint(cat.color,0.5)}, transparent 70%)"></div><span>${p.emoji}</span></div>
    <h2>${p.name}</h2>
    <div class="s-brand">${p.brand} · ${cat.name}</div>
    <div class="s-meta"><span class="s-price">${p.price}</span>${ratingHtml(p)}</div>
    ${tagsHtml(p.tags)}
    <div class="block"><h4>Why it's worth it for you</h4><p>${p.why}</p></div>
    <div class="block"><h4>What makes it good</h4>${p.pros.map(b=>`<div class="bullet"><span class="bi">✓</span><span>${b}</span></div>`).join('')}</div>
    ${p.safety ? `<div class="safety"><span class="si">⚠️</span><p><b>Good to know:</b> ${p.safety}</p></div>` : ''}
    <div class="sheet-actions">
      <a class="btn primary" href="https://www.google.com/search?q=${encodeURIComponent(p.name+' '+(p.brand.replace('e.g. ','')) )}" target="_blank" rel="noopener">🔎 Find it online</a>
      <button class="btn ghost ${saved?'on':''}" id="sheetFav" data-fav="${p.id}">${saved?'♥':'♡'}</button>
    </div>
    <p class="disclaim" style="margin-top:18px">Prices are typical US ranges and shown for guidance only. Nestling isn't a store and doesn't sell these products.</p>`;
  $('#sheetScrim').classList.add('open');
  $('#sheet').classList.add('open');
}
function closeSheet(){
  $('#sheetScrim').classList.remove('open');
  $('#sheet').classList.remove('open');
}

/* ── WEEK MODAL ── */
function openWeekModal(){
  const w = store.week || 12;
  $('#wkRange').value = w;
  updateWkDisplay(w);
  $('#weekModal').classList.add('open');
}
function updateWkDisplay(w){
  const [fruit] = sizeForWeek(w);
  $('#wkNum').textContent = w;
  $('#wkTri').textContent = TRI_LABEL[trimesterForWeek(w)];
  $('#wkFruit').textContent = fruit;
}

/* ── NAV ── */
function switchView(name){
  $$('.view').forEach(v=>v.classList.remove('active'));
  $(`#view-${name}`).classList.add('active');
  $$('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.view===name));
  $('#screen').scrollTop = 0;
  if (name==='home') renderHome();
  if (name==='browse') renderBrowse();
  if (name==='checklist') renderChecklist();
  if (name==='saved') renderSaved();
}

/* ── Re-render whatever's visible (after save toggles) ── */
function refreshActive(){
  const active = $('.view.active').id.replace('view-','');
  if (active==='home') renderHome();
  if (active==='browse') applyBrowse();
  if (active==='saved') renderSaved();
}

/* ════ EVENT WIRING ════ */
document.addEventListener('click', e => {
  const fav = e.target.closest('[data-fav]');
  if (fav){
    e.stopPropagation();
    toggleSave(fav.dataset.fav);
    // update inline without full re-render where possible
    if (fav.classList.contains('fav-btn')){
      const on = isSaved(fav.dataset.fav);
      fav.classList.toggle('on', on); fav.textContent = on ? '♥' : '♡';
    } else {
      const on = isSaved(fav.dataset.fav);
      fav.classList.toggle('on', on); fav.textContent = on ? '♥' : '♡';
    }
    refreshActive();
    return;
  }
  const prod = e.target.closest('.prod');
  if (prod){ openSheet(prod.dataset.id); return; }

  const catCard = e.target.closest('[data-cat]');
  if (catCard){ browseCat = catCard.dataset.cat; browseTri = 0; searchQ=''; $('#searchInput').value=''; switchView('browse'); return; }

  const nav = e.target.closest('.nav-item');
  if (nav){ switchView(nav.dataset.view); return; }

  const bcat = e.target.closest('[data-bcat]');
  if (bcat){ browseCat = bcat.dataset.bcat; renderChips(); applyBrowse(); return; }

  const btri = e.target.closest('[data-btri]');
  if (btri){ browseTri = +btri.dataset.btri; renderChips(); applyBrowse(); return; }

  const ctri = e.target.closest('[data-ctri]');
  if (ctri){ checkTri = +ctri.dataset.ctri; renderChecklist(); return; }

  const check = e.target.closest('[data-check]');
  if (check){
    const c = store.checked; const k = check.dataset.check;
    c[k] = !c[k]; store.checked = c; renderChecklist(); return;
  }

  if (e.target.closest('#setWeek')){ openWeekModal(); return; }
  if (e.target.closest('#savedShortcut')){ switchView('saved'); return; }
  if (e.target === $('#sheetScrim')){ closeSheet(); return; }
});

$('#searchInput').addEventListener('input', e => { searchQ = e.target.value.trim(); applyBrowse(); });
$('#wkRange').addEventListener('input', e => updateWkDisplay(+e.target.value));
$('#wkSave').addEventListener('click', () => {
  store.week = +$('#wkRange').value;
  $('#weekModal').classList.remove('open');
  renderHome();
});
$('#weekModal').addEventListener('click', e => { if (e.target === $('#weekModal')) $('#weekModal').classList.remove('open'); });

// swipe-down / scroll past top to close sheet
let touchStartY = 0;
$('#sheet').addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, {passive:true});
$('#sheet').addEventListener('touchmove', e => {
  if ($('#sheet').scrollTop <= 0 && e.touches[0].clientY - touchStartY > 90) closeSheet();
}, {passive:true});

/* ── INIT ── */
function init(){
  updateSavedBadge();
  renderHome();
  if (!store.week){
    // gentle first-run prompt
    setTimeout(openWeekModal, 600);
  }
}
init();
