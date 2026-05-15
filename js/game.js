import {state} from './state.js';
import {deal} from './deck.js';
import {render} from './ui.js';
import {stopFW} from './effects.js';

export function newGame(){
  clearInterval(state.timerId);
  state.timerId = null;
  state.timerSec = 0;
  state.score = 0;
  state.moves = 0;
  state.history = [];
  state.gameWon = false;
  state.DR = null;
  document.getElementById('ghost').style.display = 'none';
  deal();
  updateHUD();
  render();
  startTimer();
  document.getElementById('win-ov').classList.remove('show');
  stopFW();
}

export function setTurn(n){
  state.turnMode = n;
  document.getElementById('t1btn').classList.toggle('on', n===1);
  document.getElementById('t3btn').classList.toggle('on', n===3);
  newGame();
}

export function startTimer(){
  clearInterval(state.timerId);
  state.timerId = setInterval(()=>{
    state.timerSec++;
    document.getElementById('h-tm').textContent = fmtTime(state.timerSec);
  }, 1000);
}

export function fmtTime(s){
  return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
}

export function updateHUD(){
  document.getElementById('h-sc').textContent = state.score;
  document.getElementById('h-mv').textContent = state.moves;
}
