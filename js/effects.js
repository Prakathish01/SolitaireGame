import {state} from './state.js';

let msgTm = null;
let fwRaf = 0;
let fwP = [];

export function initFireBg(){
  const bg = document.getElementById('fire-bg');
  bg.innerHTML = '';
  for(let i=0;i<35;i++){
    const p = document.createElement('div');
    p.className = 'fp';
    const sz = 2 + Math.random()*6;
    p.style.cssText = `left:${Math.random()*100}%;width:${sz}px;height:${sz}px;
      animation-duration:${4.5+Math.random()*8}s;animation-delay:${Math.random()*7}s;
      background:radial-gradient(circle,${Math.random()>.5?'#ffdd00':'#ff5500'},#ff1500);`;
    bg.appendChild(p);
  }
}

export function showMsg(text){
  const el = document.getElementById('msg');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(msgTm);
  msgTm = setTimeout(()=>el.classList.remove('show'),2400);
}

export function startFW(){
  stopFW();
  const cv = document.getElementById('fw-cv');
  cv.width = innerWidth;
  cv.height = innerHeight;
  const cx = cv.getContext('2d');
  fwP = [];
  let last = 0;

  function launch(){
    const x = Math.random()*cv.width;
    const y = cv.height*(.08+Math.random()*.5);
    const h = Math.random()*55 + 5;
    for(let i=0;i<90+Math.random()*70;i++){
      const a = Math.random()*Math.PI*2;
      const sp = 1 + Math.random()*6.5;
      fwP.push({
        x,y,
        vx:Math.cos(a)*sp,
        vy:Math.sin(a)*sp,
        alpha:1,
        col:`hsl(${h},100%,${52+Math.random()*32}%)`,
        r:1.8+Math.random()*3,
        decay:.009+Math.random()*.008,
        life:.6+Math.random()*.9,
      });
    }
  }

  function frame(ts){
    fwRaf = requestAnimationFrame(frame);
    cx.fillStyle = 'rgba(4,0,0,.16)';
    cx.fillRect(0,0,cv.width,cv.height);
    if(ts-last > 400+Math.random()*550){ launch(); last = ts; }
    fwP.forEach(p=>{
      p.x += p.vx;
      p.y += p.vy;
      p.vy += .07;
      p.alpha -= p.decay/p.life;
      cx.globalAlpha = Math.max(0,p.alpha);
      cx.beginPath();
      cx.arc(p.x,p.y,p.r,0,Math.PI*2);
      cx.fillStyle = p.col;
      cx.fill();
    });
    cx.globalAlpha = 1;
    fwP = fwP.filter(p=>p.alpha>0);
  }

  launch();
  fwRaf = requestAnimationFrame(frame);
}

export function stopFW(){
  cancelAnimationFrame(fwRaf);
  fwRaf = 0;
  fwP = [];
  const cv = document.getElementById('fw-cv');
  cv.getContext('2d').clearRect(0,0,cv.width,cv.height);
}
