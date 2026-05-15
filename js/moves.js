import {state} from './state.js';
import {cloneState, restoreState} from './helpers.js';
import {canFnd, canTab} from './rules.js';
import {updateHUD} from './game.js';
import {render} from './ui.js';
import {showMsg, startFW} from './effects.js';
import {snd, initAudio} from './audio.js';

function saveH(){
  state.history.push(cloneState());
  if(state.history.length > 80) state.history.shift();
}

export function undo(){
  if(!state.history.length){
    showMsg('Nothing to undo!');
    return;
  }
  restoreState(state.history.pop());
  updateHUD();
  render();
  showMsg('Undone ↩');
}

export function flipTops(){
  for(let c=0;c<7;c++){
    const t = state.tableau[c];
    if(t.length && !t[t.length-1].up){
      t[t.length-1].up = true;
      state.score += 5;
    }
  }
}

export function stockClick(){
  initAudio();
  saveH();
  if(!state.stock.length){
    if(!state.waste.length){ state.history.pop(); return; }
    state.stock = [...state.waste].reverse();
    state.waste = [];
    state.stock.forEach(c=>c.up=false);
    state.score = Math.max(0,state.score-100);
    showMsg('Deck reset — 100 pts');
  } else {
    const n = Math.min(state.turnMode, state.stock.length);
    for(let i=0;i<n;i++){
      const c = state.stock.pop();
      c.up = true;
      state.waste.push(c);
    }
    snd('flip');
  }
  state.moves++;
  updateHUD();
  render();
}

export function flipTop(card){
  if(card.up) return;
  initAudio();
  saveH();
  card.up = true;
  state.score += 5;
  state.moves++;
  updateHUD();
  render();
  snd('flip');
}

export function doAutoFnd(card,srcType,srcCol,srcFnd){
  for(let i=0;i<4;i++){
    if(canFnd(card,i)){
      saveH();
      removeFromSrc(card,srcType,srcCol,srcFnd);
      state.foundations[i].push(card);
      state.score += 10;
      state.moves++;
      flipTops();
      updateHUD();
      render();
      snd('place');
      checkWin();
      return true;
    }
  }
  return false;
}

export function removeFromSrc(card,srcType,srcCol,srcFnd){
  if(srcType==='waste'){
    const i = state.waste.lastIndexOf(card);
    if(i>=0) state.waste.splice(i,1);
  } else if(srcType==='tab'){
    const i = state.tableau[srcCol].indexOf(card);
    if(i>=0) state.tableau[srcCol].splice(i);
  } else if(srcType==='fnd'){
    const i = state.foundations[srcFnd].indexOf(card);
    if(i>=0) state.foundations[srcFnd].splice(i,1);
  }
}

export function doMove(cards,srcType,srcCol,srcFnd,dstType,dstIdx){
  if(srcType==='waste'){
    state.waste.splice(state.waste.lastIndexOf(cards[0]),1);
  } else if(srcType==='tab'){
    const i = state.tableau[srcCol].indexOf(cards[0]);
    state.tableau[srcCol].splice(i);
  } else if(srcType==='fnd'){
    state.foundations[srcFnd].splice(state.foundations[srcFnd].indexOf(cards[0]),1);
  }
  if(dstType==='tab'){
    state.tableau[dstIdx].push(...cards);
    state.score += 5*cards.length;
  } else if(dstType==='fnd'){
    state.foundations[dstIdx].push(cards[0]);
    state.score += 10;
  }
  state.moves++;
  flipTops();
  updateHUD();
  render();
  snd('place');
  checkWin();
}

export function checkWin(){
  if(state.foundations.every(f=>f.length===13)){
    state.gameWon = true;
    clearInterval(state.timerId);
    setTimeout(()=>{
      document.getElementById('ws-sc').textContent = state.score;
      document.getElementById('ws-tm').textContent = `${Math.floor(state.timerSec/60)}:${String(state.timerSec%60).padStart(2,'0')}`;
      document.getElementById('ws-mv').textContent = state.moves;
      document.getElementById('win-ov').classList.add('show');
      snd('win');
      startFW();
    },400);
  }
}
