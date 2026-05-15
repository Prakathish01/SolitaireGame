import {state} from './state.js';

export function initAudio(){
  if(state.audioCtx) return;
  try{ state.audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){}
}

export function startMusic(){
  stopMusic();
  const audioSrc = new URL('../assets/BackgroundMusic.mp3', import.meta.url).href;
  const music = new Audio(audioSrc);
  music.loop = true;
  music.volume = 0.45;
  music.preload = 'auto';
  music.crossOrigin = 'anonymous';
  music.play().catch(()=>{});
  state.musicAudio = music;
}

export function stopMusic(){
  if(state.musicAudio){
    try{ state.musicAudio.pause(); }catch(e){}
    try{ state.musicAudio.currentTime = 0; }catch(e){}
    state.musicAudio = null;
  }
  state.musicNodes.forEach(n=>{try{n.stop();}catch(e){}});
  state.musicNodes = [];
}

export function toggleMusic(){
  state.musicOn = !state.musicOn;
  const b = document.getElementById('mbtn');
  if(state.musicOn){
    startMusic();
    b.classList.add('on');
    b.textContent = '🔥 Music';
  } else {
    stopMusic();
    b.classList.remove('on');
    b.textContent = '🎵 Music';
  }
}

export function snd(type){
  if(!state.audioCtx) return;
  try{
    const o = state.audioCtx.createOscillator();
    const g = state.audioCtx.createGain();
    o.connect(g); g.connect(state.audioCtx.destination);
    const t = state.audioCtx.currentTime;
    const cfg = {
      flip:[420,'triangle',.07,.1],
      place:[340,'sine',.09,.16],
      err:[170,'square',.05,.18],
      win:[660,'sine',.13,.45],
    };
    const [freq,type2,vol,dur] = cfg[type] || cfg.flip;
    o.type = type2;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.start(t);
    o.stop(t+dur+.05);
  }catch(e){}
}
