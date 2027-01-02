// Botões, gestos e início do jogo
function rotulos(){for(const[s,b]of seletores){const t=(s.selectedOptions[0]?.text||"Escolher")+" ▾";if(b.textContent!==t)b.textContent=t;b.disabled=s.disabled;b.hidden=s.hidden}}
document.body.append($("esc"));rotulos();setInterval(()=>document.hidden||rotulos(),400);
$("fechaEsc").onclick=()=>$("esc").hidden=true;
$("c").onpointerdown=e=>{dedos.set(e.pointerId,e);andou=0;$("c").setPointerCapture(e.pointerId)};
$("c").onpointermove=e=>{
  const a=dedos.get(e.pointerId);if(!a)return;
  const dx=e.clientX-a.clientX,dy=e.clientY-a.clientY,o=[...dedos.values()].find(d=>d.pointerId!==e.pointerId);
  andou+=Math.abs(dx)+Math.abs(dy);
  if(o&&mesa?.area){const k=dist*.0009,c=Math.cos(giroCam),n=Math.sin(giroCam);alvo.x=lim3(alvo.x+(-dx*n-dy*c)*k,-LIMITE,LIMITE);alvo.z=lim3(alvo.z+(dx*c-dy*n)*k,-LIMITE,LIMITE)}
  if(o)dist*=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY)/(Math.hypot(e.clientX-o.clientX,e.clientY-o.clientY)||1);
  else{giroCam+=dx*.008;alt+=dy*.006}
  dist=lim3(dist,2,mesa?.area?160:24);alt=lim3(alt,-.3,1.45);dedos.set(e.pointerId,e);
};
const lim3=(v,a,b)=>Math.max(a,Math.min(b,v));
$("c").onpointerup=e=>{
  if(mesa&&andou<8&&dedos.size===1){if(e.timeStamp-toque<350)aproximar(e);toque=e.timeStamp}
  dedos.delete(e.pointerId);
};
$("c").onpointercancel=e=>dedos.delete(e.pointerId);
$("centro").onclick=()=>{alvo.set(0,-.3,0);giroCam=Math.PI/2;alt=.45;dist=18};
$("c").onwheel=e=>{e.preventDefault();dist=lim3(dist+e.deltaY*.01,2,mesa?.area?160:24)};
function visor(){$("vn").textContent=n;$("vf").textContent="d"+f;$("rolar").textContent="🎲 Rolar "+n+"d"+f}
document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{
  const v=+b.dataset.v;
  if(b.dataset.k==="n")n=lim(n+v,1,100);else f=lim(f+v,2,1000);
  visor();
});
[4,6,8,10,12,20,100].forEach(l=>{const b=document.createElement("button");b.textContent="d"+l;b.onclick=()=>{f=l;visor()};$("atalhos").append(b)});
$("rolar").onclick=()=>pedir(n+"d"+f);
$("rf").onclick=()=>pedir($("formula").value);
$("formula").onkeydown=e=>{if(e.key==="Enter")pedir($("formula").value)};
$("criar").onclick=()=>abrir();
addEventListener("popstate",()=>{if(peer||!$("jogo").hidden){gravar(null);location.reload()}});
$("sair").onclick=async()=>{if(await perguntar("Sair da sala?"))history.back()};
$("entrar").onclick=()=>{const c=$("cod").value.trim().toUpperCase();if(c)abrir(c)};
visor();requestAnimationFrame(quadro);
const fecharPaineis=()=>document.querySelectorAll(".painel").forEach(p=>p.classList.remove("aberto"));
document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const p=$(b.dataset.p),a=p.classList.contains("aberto");fecharPaineis();if(!a)p.classList.add("aberto");if(b.id==="bchat"){naoLidas=0;$("novas").hidden=true;mostrarChat()}});
document.querySelectorAll(".fechar").forEach(b=>b.onclick=fecharPaineis);
$("palco").addEventListener("pointerdown",fecharPaineis);
if(matchMedia("(pointer:fine)").matches)$("dica").textContent="Arraste com o mouse para girar, use a rodinha para zoom. Clique duas vezes em um lugar para chegar perto.";
try{const m=JSON.parse(localStorage.getItem("minhaSala"));if(m){$("minha").hidden=false;$("minha").textContent="↩️ Voltar à minha sala "+m.sala;$("minha").onclick=()=>abrir(undefined,m)}}catch(e){}
const ant=sessao();if(ant&&window.Peer)abrir(ant.host?undefined:ant.sala,ant);
