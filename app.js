let secs=25*60,running=false,interval=null,rounds=0,mode="work";
const disp=document.getElementById("display");
const lbl=document.getElementById("label");
const btn=document.getElementById("btnMain");
const labels={work:"Hora de focar! 🧠",short:"Pausa curta ☕",long:"Pausa longa 🛌"};

function fmt(s){return`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;}
function tick(){if(secs<=0){clearInterval(interval);running=false;btn.textContent="Iniciar";if(mode==="work")rounds++;document.getElementById("roundN").textContent=rounds;try{new Audio("https://www.soundjay.com/buttons/beep-07.mp3").play();}catch(e){}alert(mode==="work"?"Pomodoro concluído! Tire uma pausa.":"Pausa encerrada! Hora de focar.");return;}secs--;disp.textContent=fmt(secs);}
function toggle(){if(running){clearInterval(interval);running=false;btn.textContent="Continuar";}else{interval=setInterval(tick,1000);running=true;btn.textContent="Pausar";}}
function reset(){clearInterval(interval);running=false;btn.textContent="Iniciar";disp.textContent=fmt(secs=={work:25,short:5,long:15}[mode]*60);}
function setMode(m,min){clearInterval(interval);running=false;mode=m;secs=min*60;disp.textContent=fmt(secs);lbl.textContent=labels[m];btn.textContent="Iniciar";document.querySelectorAll(".tab").forEach((t,i)=>t.classList.toggle("active",["work","short","long"][i]===m));}
