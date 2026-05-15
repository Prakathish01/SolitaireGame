import {state} from './state.js';
import {isRed, rv} from './helpers.js';
import {render, getCW, getCH, mkEl} from './ui.js';
import {snd} from './audio.js';
import {canTab, canFnd} from './rules.js';
import {doMove} from './moves.js';

export function beginDrag(cx,cy,cards,srcType,srcCol,srcFnd){
  if(state.DR) return;
  if(!cards.length) return;
  for(let i=1;i<cards.length;i++){
    if(!isRed(cards[i])===!isRed(cards[i-1])) return;
    if(rv(cards[i]) !== rv(cards[i-1]) - 1) return;
  }
  state.DR = {cards,srcType,srcCol,srcFnd,offX:getCW()/2,offY:20};
  const FU = 19;
  const cw = getCW();
  const ch = getCH();
  const ghost = document.getElementById('ghost');
  ghost.innerHTML = '';
  ghost.style.cssText = `position:fixed;z-index:99995;pointer-events:none;display:block;width:${cw}px;height:${ch+(cards.length-1)*FU}px;left:${cx-state.DR.offX}px;top:${cy-state.DR.offY}px;`;
  cards.forEach((c,i)=>{
    const el = mkEl(c);
    el.style.cssText = `position:absolute;left:0;top:${i*FU}px;z-index:${i};box-shadow:0 16px 42px rgba(255,80,0,.65),0 0 18px rgba(255,150,0,.4);transform:rotate(2.5deg) scale(1.05);`;
    ghost.appendChild(el);
  });
  dimSource(cards[0],srcType,srcCol,srcFnd);
  document.addEventListener('mousemove', onDragMv);
  document.addEventListener('mouseup', onDragUp);
  document.addEventListener('touchmove', onTouchMv, {passive:false});
  document.addEventListener('touchend', onTouchUp);
}

function dimSource(topCard,srcType,srcCol,srcFnd){
  let container = null;
  if(srcType==='waste') container = document.getElementById('sw-waste');
  else if(srcType==='tab') container = document.querySelector(`.tcol[data-ci="${srcCol}"]`);
  else if(srcType==='fnd') container = document.querySelector(`.fnd-wrap[data-fi="${srcFnd}"]`);
  if(!container) return;
  const allCards = [...container.querySelectorAll('.card')];
  let found = false;
  for(const el of allCards){
    const rk = el.querySelector('.rk');
    if(!found && rk && rk.textContent === topCard.rank) found = true;
    if(found) el.classList.add('dsrc');
  }
}

function moveDrag(cx,cy){
  const g = document.getElementById('ghost');
  g.style.left = (cx-state.DR.offX) + 'px';
  g.style.top = (cy-state.DR.offY) + 'px';
  document.querySelectorAll('.dov').forEach(e=>e.classList.remove('dov'));
  const hit = document.elementFromPoint(cx,cy);
  if(hit){
    const tc = hit.closest('.tcol');
    if(tc) tc.classList.add('dov');
    const fw = hit.closest('.fnd-wrap,.fnd-slot');
    if(fw) fw.classList.add('dov');
  }
}

function endDrag(cx,cy){
  document.removeEventListener('mousemove', onDragMv);
  document.removeEventListener('mouseup', onDragUp);
  document.removeEventListener('touchmove', onTouchMv);
  document.removeEventListener('touchend', onTouchUp);
  document.querySelectorAll('.dov').forEach(e=>e.classList.remove('dov'));
  const ghost = document.getElementById('ghost');
  ghost.style.display = 'none';
  ghost.innerHTML = '';
  if(!state.DR){ render(); return; }
  const d = state.DR;
  state.DR = null;
  const hit = document.elementFromPoint(cx,cy);
  if(hit){
    const tc = hit.closest('.tcol');
    if(tc){
      const ci = parseInt(tc.dataset.ci);
      if(!Number.isNaN(ci) && canTab(d.cards[0],ci)){
        doMove(d.cards,d.srcType,d.srcCol,d.srcFnd,'tab',ci);
        return;
      }
    }
    const fw = hit.closest('.fnd-wrap,.fnd-slot,[data-fi]');
    if(fw){
      const fi = parseInt(fw.dataset.fi);
      if(!Number.isNaN(fi) && d.cards.length===1 && canFnd(d.cards[0],fi)){
        doMove(d.cards,d.srcType,d.srcCol,d.srcFnd,'fnd',fi);
        return;
      }
    }
  }
  snd('err');
  state.history.pop();
  render();
}

function onDragMv(e){ if(state.DR) moveDrag(e.clientX,e.clientY); }
function onTouchMv(e){ e.preventDefault(); if(state.DR) moveDrag(e.touches[0].clientX,e.touches[0].clientY); }
function onDragUp(e){ endDrag(e.clientX,e.clientY); }
function onTouchUp(e){ endDrag(e.changedTouches[0].clientX,e.changedTouches[0].clientY); }
