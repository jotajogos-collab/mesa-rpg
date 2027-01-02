// Dados gerais da sala e do jogador
const $=i=>document.getElementById(i),x=$("c").getContext("2d"),PRE="mesarpg-";
let peer,host,link,eu,mesa,jog=[],conns={},rols={},guardado={},fora=false,n=1,f=20;
let uid=Math.random().toString(36).slice(2);
try{uid=localStorage.getItem("uid")||uid;localStorage.setItem("uid",uid)}catch(e){}
// duas guias no mesmo navegador contam como pessoas diferentes
navigator.locks?.request("uid-"+uid,{ifAvailable:true},l=>{if(l)return new Promise(()=>{});uid=Math.random().toString(36).slice(2);navigator.locks.request("uid-"+uid,()=>new Promise(()=>{}))});
function remover(id){
  const j=jog.find(j=>j.id===id);if(j?.uid)guardado[j.uid]=j;
  jog=jog.filter(j=>j.id!==id);delete conns[id];delete rols[id];
}
function expulsar(id){const c=conns[id];remover(id);if(c){c.send({t:"fora"});setTimeout(()=>c.close(),500)}sincronizar()}
addEventListener("pagehide",e=>{if(!e.persisted)peer?.destroy()});
const lim=(v,a,b)=>Math.max(a,Math.min(b,v|0));
const perfil=()=>({nome:$("pers").value.trim()||$("nome").value.trim()||"Herói",jogador:$("pers").value.trim()?$("nome").value.trim():"",pn:$("pers").value.trim(),jn:$("nome").value.trim(),icone:$("outro").value.trim()||$("icone").value,cd:$("cd").value,cn:$("cn").value,cp:$("cp").value,classe:$("classe").value,moldura:$("moldura").value,mat:$("mat").value,rastro:$("rastro").value,foto,av:(()=>{try{const v=localStorage.getItem("av");return v===null?null:+v}catch(e){return null}})()});
const msg=t=>$("s").textContent=t;
for(let i=2;i<=10;i++)$("lug").add(new Option(i+" lugares",i));
$("lug").value=6;
try{const p=JSON.parse(localStorage.getItem("perfil"));for(const[k,i]of[["jn","nome"],["pn","pers"],["icone","icone"],["cd","cd"],["cn","cn"],["cp","cp"],["classe","classe"],["moldura","moldura"],["mat","mat"],["rastro","rastro"]])$(i).value=p[k]??(i==="nome"?p.nome:"");if(![...$("icone").options].some(o=>o.value===p.icone)){$("outro").value=p.icone;$("icone").value=""}}catch(e){}
let foto="",fichas=[];
try{foto=localStorage.getItem("foto")||"";fichas=JSON.parse(localStorage.getItem("fichas"))||[]}catch(e){}
const guardar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
$("foto").onchange=()=>{const a=$("foto").files[0];if(!a)return;const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=c.height=64;const m=Math.min(i.width,i.height);c.getContext("2d").drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,64,64);foto=c.toDataURL("image/jpeg",.7);guardar("foto",foto);
const k=Math.min(1,640/Math.max(i.width,i.height));c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);fotoG=c.toDataURL("image/jpeg",.8);guardar("fotoG",fotoG);URL.revokeObjectURL(i.src)};i.src=URL.createObjectURL(a)};
const imagens={};
function retrato(u){if(!/^data:image\//.test(u))return;if(!imagens[u]){imagens[u]=new Image();imagens[u].src=u}return imagens[u]}

let ac,ruido,amb=[],climaSom,mudo=false;
