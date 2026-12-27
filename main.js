const root=document.documentElement, button=document.querySelector('#theme');
const system=matchMedia('(prefers-color-scheme: dark)');
let preference=root.dataset.theme;
function apply(){
 const dark=preference?preference==='dark':system.matches;
 root.dataset.theme=dark?'dark':'light';
 button.setAttribute('aria-pressed',String(dark));
 button.title=dark?'Switch to light mode':'Switch to dark mode';
 button.textContent=dark?'☀':'☾';
}
button.hidden=false;
button.onclick=()=>{preference=root.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=preference}catch{}apply()};
system.addEventListener('change',apply);
apply();

function showEstimate(){
 if(location.hash==='#estimate') document.getElementById('estimate').open=true;
}
window.addEventListener('hashchange',showEstimate);
showEstimate();
