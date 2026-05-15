import {SUITS, RANKS} from './constants.js';
import {state} from './state.js';

export function buildDeck(){
  const d = [];
  for(const s of SUITS) for(const r of RANKS) d.push({suit:s,rank:r,up:false});
  return d;
}

export function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

export function deal(){
  const d = shuffle(buildDeck());
  state.stock = [];
  state.waste = [];
  state.foundations = [[],[],[],[]];
  state.tableau = [[],[],[],[],[],[],[]];
  for(let c=0;c<7;c++){
    for(let r=0;r<=c;r++){
      const card = d.pop();
      card.up = (r===c);
      state.tableau[c].push(card);
    }
  }
  state.stock = d;
}
