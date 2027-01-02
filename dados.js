// Rolagem de dados e histórico
function ler(txt){
  const t=String(txt).toLowerCase().replace(/\s/g,"");
  if(!/^(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/.test(t))return;
  const dados=[];let mod=0,temDado=false;
  for(const[,sinal,q,d,l]of t.matchAll(/([+-]?)(\d*)(d?)(\d*)/g)){
    if(!q&&!d)continue;
    if(!d){mod+=(sinal==="-"?-1:1)*+q;continue}
    const qt=q===""?1:+q;
    if(sinal==="-"||qt<1||+l<2||+l>1000||dados.length+qt>100)return;
    for(let i=0;i<qt;i++)dados.push(+l);
    temDado=true;
  }
  if(temDado)return{dados,mod,t};
}
function rolar(id,txt,sec){
  const r=ler(txt),j=jog.find(j=>j.id===id);if(!r||!j)return;
  const vals=r.dados.map(l=>1+Math.floor(Math.random()*l)),total=vals.reduce((a,b)=>a+b,r.mod);
  if(!sec)j.ult=(r.t.length>12?r.t.slice(0,11)+"…":r.t)+" = "+total;
  j.hist=[{sec:!!sec,f:r.t,vals,total,h:new Date().toTimeString().slice(0,5),ts:Date.now()},...(j.hist||[])].slice(0,30);
  sincronizar();
  const m={t:"rol",id,ls:r.dados,vals,total,txt:r.t,sec:!!sec};
  if(!sec)todos(m);else{conns[id]?.send(m);if(!vice||id===eu)receber(m)}
}
function pedir(txt){
  if(!ler(txt))return msg("Fórmula inválida. Use algo como 3d20+2 (até 100 dados e 1000 lados).");
  if(host)rolar(eu,txt,$("sec").checked);else if(link?.open){link.send({t:"rolar",txt,sec:$("sec").checked});msg("Rolando...")}
  else msg("Reconectando, tente de novo em instantes.");
}
let ver;
let diario=new Map();
try{diario=new Map(JSON.parse(sessionStorage.getItem("diario"))||[])}catch(e){}
function anotar(){
  for(const j of jog)for(const h of j.hist||[]){const ts=h.ts||0;diario.set(sala+"|"+ts+"|"+j.p.nome+"|"+h.f+"|"+h.total,{...h,sala,nome:j.p.icone+" "+j.p.nome})}
  const l=[...diario].sort((a,b)=>(b[1].ts||0)-(a[1].ts||0)).slice(0,200);diario=new Map(l);
  try{sessionStorage.setItem("diario",JSON.stringify(l))}catch(e){}
  $("diario").replaceChildren(...l.filter(([,h])=>h.sala===sala).map(([,h])=>{const p=document.createElement("p"),hora=h.ts?new Date(h.ts).toTimeString().slice(0,5):h.h;p.textContent=`${hora} · ${h.nome}: ${h.sec?"🔒 ":""}${h.f} = ${h.total}  [${h.vals.join(", ")}]`;return p}));
}
function historico(){
  anotar();
  const t=$("nota"),manda=host&&!vice;t.readOnly=!manda;t.placeholder=manda?"Ex.: 1. Frederico  2. Goblins":"O mestre ainda não anotou a ordem.";if(!manda||document.activeElement!==t)t.value=mesa?.nota||"";$("nc").textContent=manda?t.value.length+"/500":"(só o mestre edita)";
  $("quem").replaceChildren(...jog.map(j=>{const b=document.createElement("button");b.textContent=j.p.icone+" "+j.p.nome;if(j.id===ver)b.style.outline="2px solid #ffd76a";b.onclick=()=>{ver=j.id;historico()};return b}));
  if(host&&!vice)jog.filter(j=>j.id!==eu).forEach(j=>{const b=document.createElement("button");b.textContent="Expulsar "+j.p.nome;b.style.background="#6e1f2a";b.onclick=async()=>{if(await perguntar(b.textContent+"?"))expulsar(j.id)};$("quem").append(b)});
  const j=jog.find(j=>j.id===ver)||jog.find(j=>j.id===eu);
  $("lista").replaceChildren(...(j?.hist||[]).map(h=>{const p=document.createElement("p");p.textContent=`${h.sec?"🔒 ":""}${h.h}  ${h.f} = ${h.total}  [${h.vals.join(", ")}]`;return p}));
}
document.querySelectorAll("#mestre select").forEach(s=>s.onchange=()=>{
  const min=Math.max(2,...jog.map(j=>j.a+1));
  if(+$("lug").value<min)$("lug").value=min;
  mesa=lerMesa();sincronizar();
});

function animar(d){
  const j=jog.find(j=>j.id===d.id);if(!j)return;
  const q=d.vals.length,tam=q<=6?30:q<=15?24:q<=40?17:12;
  rols[d.id]={j,ls:d.ls,vals:d.vals,tam,ini:performance.now(),total:d.total,
    pos:d.vals.map((_,i)=>{const r=Math.sqrt(i)*tam*1.75,g=i*2.4;return[Math.cos(g)*r,Math.sin(g)*r*.8]})};
  somDados(d);$("hist").textContent=(d.sec?"🔒 ":"")+j.p.nome+": "+d.txt+" = "+d.total;
}
