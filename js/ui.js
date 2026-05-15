import {state} from './state.js';
import {isRed, rv} from './helpers.js';
import {FACE_SRC, PIPS} from './constants.js';

let beginDragFn = null;
let flipTopFn = null;

export function setUIActions(actions){
  beginDragFn = actions.beginDrag;
  flipTopFn = actions.flipTop;
}

export function getCW(){
  return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cw')) || 76;
}

export function getCH(){
  return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--ch')) || 106;
}

export function mkEl(card){
  const el = document.createElement('div');
  el.className = 'card';
  const back = document.createElement('div');
  back.className = 'cback';
  el.appendChild(back);
  const face = document.createElement('div');
  face.className = 'cface';
  const cc = isRed(card) ? 'red' : 'blk';
  const tl = document.createElement('div');
  tl.className = `corner ${cc}`;
  tl.innerHTML = `<span class="rk">${card.rank}</span><span class="su">${card.suit}</span>`;
  face.appendChild(tl);
  if('JQK'.includes(card.rank) && card.rank.length===1){
    const img = document.createElement('img');
    img.className = 'fc-img';
    img.src = FACE_SRC[card.rank];
    img.alt = card.rank;
    img.onerror = ()=>{
      img.remove();
      const fb = document.createElement('div');
      fb.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-55%);font-size:2.2rem;';
      fb.textContent = card.rank==='J' ? '⚔️' : card.rank==='Q' ? '👑' : '🐲';
      face.appendChild(fb);
    };
    face.appendChild(img);
  } else if(card.rank==='A'){
    const a = document.createElement('div');
    a.style.cssText = `position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:2.4rem;opacity:.7;pointer-events:none;color:${isRed(card)?'#b8000a':'#120606'};`;
    a.textContent = card.suit;
    face.appendChild(a);
  } else {
    const n = parseInt(card.rank);
    (PIPS[n]||[]).forEach(([tp,lp])=>{
      const p = document.createElement('div');
      p.className = `pip ${cc}`;
      p.style.top = tp + '%';
      p.style.left = lp + '%';
      p.textContent = card.suit;
      face.appendChild(p);
    });
  }
  const br = document.createElement('div');
  br.className = `corner cbr ${cc}`;
  br.innerHTML = `<span class="rk">${card.rank}</span><span class="su">${card.suit}</span>`;
  face.appendChild(br);
  el.appendChild(face);
  back.style.display = card.up ? 'none' : '';
  face.style.display = card.up ? '' : 'none';
  return el;
}

export function render(){
  const cw = getCW();
  const ch = getCH();
  renderStock(cw,ch);
  renderWaste(cw,ch);
  renderFnd(cw,ch);
  renderTab(cw,ch);
}

function renderStock(cw,ch){
  const w = document.getElementById('sw-stock');
  w.innerHTML = '';
  if(state.stock.length){
    const el = mkEl({suit:'♠',rank:'A',up:false});
    el.style.cssText = 'position:absolute;top:0;left:0;cursor:pointer;';
    const ct = document.createElement('div');
    ct.className = 'stock-ct';
    ct.textContent = state.stock.length;
    el.querySelector('.cback').appendChild(ct);
    el.addEventListener('click', ()=>window.stockClick());
    w.appendChild(el);
  } else {
    const sl = document.createElement('div');
    sl.className = 'slot';
    sl.dataset.icon = '↺';
    sl.style.cursor = 'pointer';
    sl.title = 'Click to reset deck';
    sl.addEventListener('click', ()=>window.stockClick());
    w.appendChild(sl);
  }
}

function renderWaste(cw,ch){
  const w = document.getElementById('sw-waste');
  w.innerHTML = '';
  if(!state.waste.length){
    const sl = document.createElement('div');
    sl.className = 'slot';
    sl.dataset.icon = '';
    w.style.width = cw + 'px';
    w.appendChild(sl);
    return;
  }
  const show = state.turnMode===3 ? Math.min(3,state.waste.length) : 1;
  const start = state.waste.length-show;
  const fan = show>1 ? Math.floor(cw*0.28) : 0;
  w.style.width = (cw + (show-1)*fan) + 'px';
  for(let i=start;i<state.waste.length;i++){
    const card = state.waste[i];
    const off = (i-start)*fan;
    const el = mkEl(card);
    el.style.cssText = `position:absolute;top:0;left:${off}px;z-index:${i-start+1};`;
    if(i < state.waste.length-1){
      el.style.pointerEvents = 'none';
    } else {
      el.addEventListener('dblclick', e=>{e.stopPropagation(); window.doAutoFnd(card,'waste',-1,-1);});
      el.addEventListener('mousedown', e=>{ if(e.button!==0) return; e.preventDefault(); beginDragFn?.(e.clientX,e.clientY,[card],'waste',-1,-1); });
      el.addEventListener('touchstart', e=>{ e.preventDefault(); const t = e.touches[0]; beginDragFn?.(t.clientX,t.clientY,[card],'waste',-1,-1); },{passive:false});
    }
    w.appendChild(el);
  }
}

function renderFnd(cw,ch){
  const icons = ['♥','♦','♣','♠'];
  const area = document.getElementById('fnd-row');
  area.innerHTML = '';
  state.foundations.forEach((f,fi)=>{
    const wrap = document.createElement('div');
    wrap.className = 'fnd-wrap';
    wrap.dataset.fi = fi;
    wrap.style.cssText = `position:relative;width:${cw}px;height:${ch}px;flex-shrink:0;`;
    const slot = document.createElement('div');
    slot.className = 'fnd-slot';
    slot.dataset.icon = icons[fi];
    slot.dataset.fi = fi;
    wrap.appendChild(slot);
    if(f.length){
      const card = f[f.length-1];
      const el = mkEl(card);
      el.style.cssText = `position:absolute;top:0;left:0;z-index:2;`;
      el.dataset.fi = fi;
      el.addEventListener('mousedown', e=>{ if(e.button!==0) return; e.preventDefault(); beginDragFn?.(e.clientX,e.clientY,[card],'fnd',-1,fi); });
      el.addEventListener('touchstart', e=>{ e.preventDefault(); const t = e.touches[0]; beginDragFn?.(t.clientX,t.clientY,[card],'fnd',-1,fi); },{passive:false});
      wrap.appendChild(el);
    }
    area.appendChild(wrap);
  });
}

function renderTab(cw,ch){
  const FD = 26, FU = 19;
  const row = document.getElementById('tab-row');
  row.innerHTML = '';
  state.tableau.forEach((col,ci)=>{
    const wrap = document.createElement('div');
    wrap.className = 'tcol';
    wrap.dataset.ci = ci;
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.icon = '';
    wrap.appendChild(slot);
    let totalH = ch;
    col.forEach((card,idx)=>{
      let top = 0;
      for(let k=0;k<idx;k++) top += col[k].up ? FU : FD;
      if(idx>0) totalH = top + ch;
      const el = mkEl(card);
      el.style.cssText = `position:absolute;top:${top}px;left:0;z-index:${idx+1};`;
      if(card.up){
        const cards = col.slice(idx);
        el.addEventListener('dblclick', e=>{ e.stopPropagation(); if(cards.length===1) window.doAutoFnd(card,'tab',ci,-1); });
        el.addEventListener('mousedown', e=>{ if(e.button!==0) return; e.preventDefault(); beginDragFn?.(e.clientX,e.clientY,cards,'tab',ci,-1); });
        el.addEventListener('touchstart', e=>{ e.preventDefault(); const t = e.touches[0]; beginDragFn?.(t.clientX,t.clientY,cards,'tab',ci,-1); },{passive:false});
      } else if(idx===col.length-1){
        el.addEventListener('click',()=>{
          if(!card.up){
            flipTopFn?.(card);
          }
        });
      }
      wrap.appendChild(el);
    });
    wrap.style.height = Math.max(ch,totalH) + 'px';
    row.appendChild(wrap);
  });
}
