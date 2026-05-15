import {RV, RED_S} from './constants.js';
import {state} from './state.js';

export const isRed = c => RED_S.has(c.suit);
export const rv = c => RV[c.rank];
export function cloneCard(c){ return {...c}; }
export function cloneState(){
  return {
    stock: state.stock.map(cloneCard),
    waste: state.waste.map(cloneCard),
    fnd: state.foundations.map(f=>f.map(cloneCard)),
    tab: state.tableau.map(t=>t.map(cloneCard)),
    score: state.score,
    moves: state.moves,
  };
}
export function restoreState(s){
  state.stock = s.stock;
  state.waste = s.waste;
  state.foundations = s.fnd;
  state.tableau = s.tab;
  state.score = s.score;
  state.moves = s.moves;
}
