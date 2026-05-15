import {state} from './state.js';
import {isRed, rv} from './helpers.js';

export function canFnd(card,fi){
  const f = state.foundations[fi];
  if(!f.length) return card.rank === 'A';
  const top = f[f.length-1];
  return top.suit === card.suit && rv(card) === rv(top) + 1;
}

export function canTab(card,col){
  const t = state.tableau[col];
  if(!t.length) return card.rank === 'K';
  const top = t[t.length-1];
  return top.up && isRed(card) !== isRed(top) && rv(card) === rv(top) - 1;
}
