// Conversa, balões e fotos
function mostrarChat(){$("chat").replaceChildren(...msgs.filter(m=>m.sala===sala).map(linhaChat))}
function conversa(id,txt){
  const j=jog.find(j=>j.id===id);if(!j)return;
  const m={sala,h:new Date().toTimeString().slice(0,5),nome:j.p.icone+" "+j.p.nome,txt};
  msgs.push(m);if(msgs.length>100){msgs.shift();$("chat").firstChild?.remove()}
  $("chat").append(linhaChat(m));
  try{sessionStorage.setItem("chat",JSON.stringify(msgs))}catch(e){}
  if(!$("pchat").classList.contains("aberto")&&id!==eu){$("novas").textContent=++naoLidas;$("novas").hidden=false}
}
function falar(){
  const txt=$("fala").value.trim().slice(0,100);if(!txt)return;$("fala").value="";
  if(host)todos({t:"chat",id:eu,txt});else if(link?.open)link.send({t:"chat",txt});
}
$("env").onclick=falar;$("fala").onkeydown=e=>{if(e.key==="Enter")falar()};
function mostrarFoto(id,url){
  const j=jog.find(j=>j.id===id);url=url||j?.p.foto||"";if(!j||!/^data:image\//.test(url))return;
  $("vimg").src=url;$("vnome").textContent=j.p.nome;$("ver").hidden=false;
}
$("ver").onclick=()=>$("ver").hidden=true;
const caixas=[];
$("c").onclick=e=>{
  if(!mesa||andou>8)return;const k=1/esc2,px=e.offsetX*k,py=e.offsetY*k;
  const caixa=caixas.find(q=>px>=q.x&&px<=q.x+q.w&&py>=q.y&&py<=q.y+q.h);
  if(caixa){if(caixa.id!==eu)delete falas[caixa.id];else if(host)todos({t:"chat",id:eu,txt:""});else link.send({t:"chat",txt:""});return}
  const j=jog.find(j=>{const[a,b]=ponto(j.a);return Math.abs(px-a)<60&&py>b-70&&py<b+30});
  if(!j)return;
  if(host)mostrarFoto(j.id,fotos[j.id]||(j.id===eu?fotoG:""));else link.send({t:"verfoto",id:j.id});
};
function baloes(){
  caixas.length=0;x.font="15px Georgia";
  for(const id in falas){
    const j=jog.find(j=>j.id===id),f=falas[id];if(!j||Date.now()>f.fim){delete falas[id];continue}
    const linhas=[""];
    for(let p of f.txt.split(" ")){
      while(p){const i=linhas.length-1,junto=(linhas[i]?linhas[i]+" ":"")+p;
        if(x.measureText(junto).width<=180){linhas[i]=junto;p=""}
        else if(linhas[i])linhas.push("");
        else{let n=1;while(n<p.length&&x.measureText(p.slice(0,n+1)).width<=180)n++;linhas[i]=p.slice(0,n);p=p.slice(n);if(p)linhas.push("")}
      }
    }
    const[a,b]=(!mesa.area&&cartoes[j.id])||ponto(j.a),w=196,h=linhas.length*18+12,px=Math.max(4,Math.min(W/esc2-4-w,a-w/2)),py=Math.max(4,b-h-(mesa.area?34:74));
    x.fillStyle="#fffdf4";x.fillRect(px,py,w,h);x.strokeStyle=j.p.cp;x.lineWidth=3;x.strokeRect(px,py,w,h);
    x.fillStyle="#222";linhas.forEach((l,i)=>x.fillText(l,px+w/2,py+15+i*18));
    caixas.push({id,x:px,y:py,w,h});
  }
}
const lerMesa=()=>({lug:+$("lug").value,forma:$("forma").value,cor:$("cor").value,clima:$("clima").value,musica:$("musica").value,fundo:$("fundo").value,nota:$("nota").value,area:$("area").value,bioma:$("bioma").value,livre:$("livre").value});
let espNota;
$("nota").oninput=()=>{if(!host||vice||!mesa)return;$("nc").textContent=$("nota").value.length+"/500";clearTimeout(espNota);espNota=setTimeout(()=>{mesa=lerMesa();sincronizar()},400)};

const sessao=()=>{try{return JSON.parse(sessionStorage.getItem("sala"))}catch(e){return null}};
const gravar=v=>{try{v?sessionStorage.setItem("sala",JSON.stringify(v)):sessionStorage.removeItem("sala")}catch(e){}};
let desde=0;const tocadas=new Map();
let vice=false,sala="",ultimo=0,espSala,vaga=0,mudou=false,sonda=false;
