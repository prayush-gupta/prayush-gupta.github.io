const root=document.documentElement, button=document.querySelector('#theme');
const system=matchMedia('(prefers-color-scheme: dark)');
let preference=root.dataset.theme;
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
function draw(){
 const dark=root.dataset.theme==='dark';
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;
 ctx.scale(d,d);
 // A folded surface sampled along two axes.
 for(let j=0;j<=70;j++){
  const v=j/70;
  ctx.fillStyle=dark?'#83afff':'#164bda';
  for(let i=0;i<=105;i++){
   const u=i/105,x=.02+.81*u+.15*v;
   const y=.53+.44*(v-.5)+.19*Math.sin(6*u+3.7*v)+.125*Math.sin(9*u-3*v)-.09*u;
   ctx.globalAlpha=(.28+.7*v)*Math.min(1,10*u,10*(1-u));
   ctx.beginPath();ctx.arc(w*x,h*y,Math.min(w/315,h/235)*(.58+.56*v),0,Math.PI*2);ctx.fill();
  }
 }
}
function apply(){
 const dark=preference?preference==='dark':system.matches;
 root.dataset.theme=dark?'dark':'light';
 button.setAttribute('aria-pressed',String(dark));
 button.title=dark?'Switch to light mode':'Switch to dark mode';
 button.querySelector('path').setAttribute('d',dark?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2':'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z');
 draw();
}
button.hidden=false;
button.onclick=()=>{preference=root.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=preference}catch{}apply()};
system.addEventListener('change',apply);
new ResizeObserver(draw).observe(canvas);
apply();

function showEstimate(){
 if(location.hash==='#estimate') document.getElementById('estimate').open=true;
}
window.addEventListener('hashchange',showEstimate);
showEstimate();
