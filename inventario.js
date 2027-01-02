// Inventário salvo no navegador
// inventários: ficam neste navegador e valem para todas as mesas
const invOk=v=>v&&Array.isArray(v.l)&&v.l.length&&v.l.every(i=>typeof i?.nome==="string"&&Array.isArray(i.itens));
let inv={atual:0,l:[{nome:"Minha mochila",itens:[]}]};
try{const v=JSON.parse(localStorage.getItem("inventarios"));if(invOk(v))inv=v}catch(e){}
function abrirInv(){fecharPaineis();desenharInv();$("pinv").classList.add("aberto")}
function mudarInv(){guardar("inventarios",JSON.stringify(inv));desenharInv()}
function desenharInv(){
  if(!inv.l[inv.atual])inv.atual=0;const a=inv.l[inv.atual];
  $("invs").replaceChildren(...inv.l.map((v,i)=>bt((i===inv.atual?"✅ ":"🎒 ")+v.nome,()=>{inv.atual=i;mudarInv()})));
  $("itens").replaceChildren(...a.itens.map((it,i)=>{
    const d=document.createElement("div");d.style.cssText="display:flex;gap:4px;align-items:center;margin:4px 0";
    const s=document.createElement("span");s.textContent=it.n+" ×"+it.q;s.style.cssText="flex:1;overflow-wrap:anywhere";
    d.append(s,bt(it.u?"✋ Usando":"Usar",()=>{it.u=!it.u;mudarInv()}),bt("−",()=>{if(--it.q<1)a.itens.splice(i,1);mudarInv()}),bt("+",()=>{it.q++;mudarInv()}));return d;
  }));
}
$("addItem").onclick=()=>{const n=$("item").value.trim();if(!n)return;inv.l[inv.atual].itens.push({n:n.slice(0,80),q:1});$("item").value="";mudarInv()};
$("novoInv").onclick=async()=>{const n=await perguntar("Nome do inventário:",true);if(n?.trim()){inv.atual=inv.l.push({nome:n.trim().slice(0,40),itens:[]})-1;mudarInv()}};
$("delInv").onclick=async()=>{if(inv.l.length>1&&await perguntar("Apagar o inventário “"+inv.l[inv.atual].nome+"”?")){inv.l.splice(inv.atual,1);inv.atual=0;mudarInv()}};
$("baixarInv").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(inv)],{type:"application/json"}));a.download="inventario.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$("subirInv").onchange=async e=>{try{const v=JSON.parse(await e.target.files[0].text());if(!invOk(v))throw 0;if(await perguntar("Trocar os inventários deste navegador pelos do arquivo?")){inv=v;mudarInv()}}catch(err){perguntar("Esse arquivo não é um inventário.")}e.target.value=""};
$("binv").onclick=abrirInv;
$("bcfg").addEventListener("click",()=>{if($("mestre").hidden)abrirInv()});
// tocar no próprio boneco (ou no próprio perfil) abre o inventário
$("c").addEventListener("pointerup",e=>{
  if(!mesa||mesa.area||andou>=8)return;
  mira(e);const f=figuras.get(eu),r=$("c").getBoundingClientRect(),px=(e.clientX-r.left)/esc2,py=(e.clientY-r.top)/esc2,[a,b]=cartoes[eu]||[-999,-999];
  if((f?.o.visible&&raio.intersectObject(f.o,true).length)||(Math.abs(px-a)<60&&py>b-68&&py<b+44))abrirInv();
});
$("bav").addEventListener("click",listarHerois);
