// Música, clima sonoro e som dos dados
function ligarSom(){
  if(ac||!window.AudioContext)return;ac=new AudioContext();
  ruido=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  setInterval(()=>{if(climaSom==="fogo"&&Math.random()<.6)chiado(Math.random()*.2,.02,2500,.15)},180);ambiente();
}
function no(fonte,vol,quando,dur,filtro,freq){
  const g=ac.createGain(),t=ac.currentTime+quando;g.gain.setValueAtTime(vol,t);if(dur)g.gain.exponentialRampToValueAtTime(.001,t+dur);
  let f=fonte;if(filtro){const q=ac.createBiquadFilter();q.type=filtro;q.frequency.value=freq;f.connect(q);f=q}
  f.connect(g);g.connect(ac.destination);fonte.start(t);if(dur)fonte.stop(t+dur);
}
function chiado(q,dur,freq,vol){if(!ac||mudo)return;const b=ac.createBufferSource();b.buffer=ruido;no(b,vol,q,dur,"bandpass",freq)}
function nota(freq,q,dur,vol=.15,tipo="triangle"){if(!ac||mudo)return;const n=ac.createOscillator();n.type=tipo;n.frequency.value=freq;no(n,vol,q,dur)}
function ambiente(){
  amb.forEach(a=>a.stop());amb=[];climaSom=mesa?.clima;if(!ac||mudo||!climaSom)return;
  if(climaSom==="magia"){for(const f of[220,330,440]){const n=ac.createOscillator();n.frequency.value=f;no(n,.012,0);amb.push(n)}return}
  const b=ac.createBufferSource();b.buffer=ruido;b.loop=true;
  const som={chuva:["highpass",1200,.05],sangue:["highpass",900,.05],fogo:["lowpass",400,.1],neve:["lowpass",300,.09],nevasca:["lowpass",600,.16],areia:["lowpass",900,.12],nevoa:["lowpass",180,.12],nnegra:["lowpass",100,.14],nvermelha:["lowpass",140,.14],tremor:["lowpass",90,.5]}[climaSom];if(!som)return;const[t,f,v]=som;
  no(b,v,0,0,t,f);amb.push(b);
}
function somDados(d){
  for(let i=0;i<Math.min(10,d.vals.length*3);i++)chiado(.15+Math.random()*1.1,.05,900+Math.random()*2200,.35);
  const d20=d.vals.filter((v,i)=>d.ls[i]===20);
  if(d20.includes(20))[523,659,784,1047].forEach((f,i)=>nota(f,1.35+i*.12,.5));
  else if(d20.includes(1))[220,185,147].forEach((f,i)=>nota(f,1.35+i*.22,.4,.1,"sawtooth"));
}
addEventListener("pointerdown",ligarSom);
$("som").onclick=()=>{mudo=!mudo;$("som").textContent=mudo?"🔇":"🔊";ambiente();musica()};

function listarFichas(){
  $("fichas").replaceChildren(...fichas.flatMap((c,i)=>{
    const a=document.createElement("button"),b=document.createElement("button");
    a.textContent=c.n+": "+c.f;a.onclick=()=>pedir(c.f);
    b.textContent="✕";b.onclick=()=>{fichas.splice(i,1);guardar("fichas",JSON.stringify(fichas));listarFichas()};
    return[a,b];
  }));
}
$("fs").onclick=()=>{const f=$("formula").value,n=$("fn").value.trim();if(!n||!ler(f))return msg("Digite a fórmula e um nome para salvar.");fichas.push({n,f});guardar("fichas",JSON.stringify(fichas));listarFichas()};
listarFichas();
let fotoG="",musicaOn=true,passo=0,relogio,tocando="";
try{fotoG=localStorage.getItem("fotoG")||""}catch(e){}
const fotos={},falas={},_=null;
// [ms por passo, tom base, onda, melodia, baixo, batida]
const TEMAS=[
 [210,294,"triangle",[0,4,7,4,9,7,4,2,0,4,7,12,11,7,4,2],[0,_,7,_,5,_,7,_],2],
 [420,262,"sine",[0,_,7,9,_,4,_,2,0,_,4,7,_,9,7,_],[0,_,_,_,5,_,_,_],0],
 [700,147,"sine",[0,_,3,_,1,_,_,_,7,_,6,_,_,_,_,_],[0,_,_,_,1,_,_,_],0],
 [150,220,"sawtooth",[0,0,12,0,10,0,7,8,0,0,12,0,15,14,10,7],[0,0,0,0,-4,-4,-2,-2],2],
 [520,330,"sine",[0,6,_,11,_,3,8,_,1,_,7,_,_,10,_,_],[0,_,_,_,-1,_,_,_],0]];
function musica(){
  const t=musicaOn&&ac&&mesa?mesa.musica||"":"";if(t===tocando)return;
  tocando=t;clearInterval(relogio);passo=0;if(!t)return;
  const[ms,base,onda,mel,baixo,bat]=TEMAS[t],hz=n=>base*2**(n/12),vol=onda==="sawtooth"?.025:.05;
  relogio=setInterval(()=>{
    const m=mel[passo%mel.length],b=baixo[passo%baixo.length];
    if(m!==_)nota(hz(m),0,ms/400,vol,onda);
    if(b!==_)nota(hz(b)/2,0,ms/350,.07);
    if(bat&&passo%bat===0)chiado(0,.08,passo%(bat*2)?2500:150,.3);
    passo++;
  },ms);
}
$("mus").onclick=()=>{musicaOn=!musicaOn;$("mus").textContent=musicaOn?"🎵 Música ligada":"🎵 Música desligada";ligarSom();musica()};
addEventListener("pointerdown",()=>setTimeout(musica));

let msgs=[],naoLidas=0;
try{msgs=JSON.parse(sessionStorage.getItem("chat"))||[]}catch(e){}
const linhaChat=m=>{const p=document.createElement("p");p.textContent=m.h+" · "+m.nome+": "+m.txt;return p};
