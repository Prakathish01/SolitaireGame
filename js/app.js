import {newGame, setTurn} from './game.js';
import {undo, stockClick, doAutoFnd, flipTop} from './moves.js';
import {toggleMusic} from './audio.js';
import {initFireBg} from './effects.js';
import {setUIActions, render} from './ui.js';
import {beginDrag} from './drag.js';

setUIActions({ beginDrag, flipTop });
window.newGame = newGame;
window.setTurn = setTurn;
window.undo = undo;
window.toggleMusic = toggleMusic;
window.stockClick = stockClick;
window.doAutoFnd = doAutoFnd;
window.flipTop = flipTop;

window.addEventListener('keydown', e => {
  if((e.ctrlKey || e.metaKey) && e.key === 'z'){
    e.preventDefault();
    undo();
  }
  if(e.key === 'n' || e.key === 'N'){
    newGame();
  }
  if(e.key === ' '){
    e.preventDefault();
    stockClick();
  }
});

window.addEventListener('resize', () => {
  if(document.getElementById('win-ov').classList.contains('show')){
    const cv = document.getElementById('fw-cv');
    cv.width = innerWidth;
    cv.height = innerHeight;
  }
  render();
});

initFireBg();
newGame();
