// Toque no chão, construção e caminhos
function mira(e){const q=$("c").getBoundingClientRect();raio.setFromCamera({x:(e.clientX-q.left)/q.width*2-1,y:1-(e.clientY-q.top)/q.height*2},cam)}
const noChao=()=>raio.ray.intersectPlane(new THREE.Plane(V(0,1,0),0),V(0,0,0));
function pecaNaMira(){
  let melhor=null,nota=9;
  for(const m of visiveis()){
    const piso=CAT[m.tipo]==="ruas e pisos",t=tam(m.tipo),r=(piso?.65:CAT[m.tipo].startsWith("constru")?.8:.5)*t,n=raio.ray.distanceSqToPoint(V(m.x,piso?.05:.6*t,m.z))/(r*r);
    const pt=n+(piso?3:0)+r*.3;if(n<1&&pt<nota){nota=pt;melhor=m}
  }
  return melhor;
}
let traco=null;
function limparTraco(){if(traco){cena.remove(traco.g);traco=null}}
let alinhar=false;
$("balinhar").onclick=()=>{alinhar=!alinhar;$("balinhar").style.outline=alinhar?"3px solid #ffd76a":"";$("balinhar").setAttribute("aria-pressed",alinhar)};
function pintar(e){
  mira(e);
  if(pincel==="andar"){const v=noChao(),u=traco.pts.at(-1);if(v&&traco.pts.length<80&&(!u||Math.hypot(v.x-u[0],v.z-u[1])>(naArea()?1.5:.4))){traco.pts.push([v.x,v.z]);const x=new THREE.Mesh(new THREE.SphereGeometry(naArea()?.25:.09),new THREE.MeshBasicMaterial({color:"#ffd76a",depthTest:false}));x.position.set(v.x,.15,v.z);traco.g.add(x)}return}
  if(pincel==="borracha"){const m=pecaNaMira();if(m&&!traco.ids.includes(m.id)){traco.ids.push(m.id);const x=new THREE.Mesh(new THREE.SphereGeometry(.25),new THREE.MeshBasicMaterial({color:"#ff3030",depthTest:false}));x.position.set(m.x,.6,m.z);traco.g.add(x)}return}
  const v=noChao();if(!v)return;
  const u=traco.pts.at(-1),passo=(PASSO[pincel]||1)*tam(pincel);
  const põe=(x,z,r)=>{if(traco.pts.length>=300)return;traco.pts.push([x,z,r]);const o=modelo(pincel);o.position.set(x,0,z);o.rotation.y=r??Math.atan2(-x,-z);traco.g.add(o)};
  if(alinhar){
    const g=n=>Math.round(n/passo)*passo,reta=CAT[pincel]==="ruas e pisos"||["parede","ruina","cerca","ponte","tronco"].includes(pincel);
    if(!u){põe(g(v.x),g(v.z),0);return}
    const ax=v.x-u[0],az=v.z-u[1];
    if(traco.eixo===undefined){if(Math.hypot(ax,az)<passo)return;traco.eixo=Math.abs(ax)>=Math.abs(az)?0:1}
    else if(Math.abs(traco.eixo?ax:az)>passo*2.5)traco.eixo^=1;
    const d=traco.eixo?az:ax,sinal=Math.sign(d),rot=reta&&traco.eixo?Math.PI/2:0;
    if(traco.pts.length===1&&Math.abs(d)>=passo){u[2]=rot;traco.g.children[0].rotation.y=rot}
    for(let k=1;k*passo<=Math.abs(d)+.001;k++)põe(u[0]+(traco.eixo?0:sinal*passo*k),u[1]+(traco.eixo?sinal*passo*k:0),rot);
    return;
  }
  if(!u){põe(v.x,v.z);return}
  let dx=v.x-u[0],dz=v.z-u[1],d=Math.hypot(dx,dz);if(d<passo)return;
  const r=Math.atan2(-dz,dx),reto=CAT[pincel]==="ruas e pisos"||["parede","ruina","cerca","ponte","tronco"].includes(pincel);
  dx/=d;dz/=d;
  if(reto&&traco.pts.length===1){u[2]=r;traco.g.children[0].rotation.y=r}
  for(let k=1;k*passo<=d;k++)põe(u[0]+dx*passo*k,u[1]+dz*passo*k,reto?r:undefined);
}
$("palco").addEventListener("pointerdown",e=>{
  if(traco){dedos.set(traco.e.pointerId,traco.e);limparTraco();andou=9;return}
  if(!editando||arrasto||dedos.size)return;
  if(pincel){e.stopPropagation();andou=9;fecharPaineis();traco={e,pts:[],ids:[],g:new THREE.Group()};cena.add(traco.g);$("c").setPointerCapture(e.pointerId);pintar(e);return}
  mira(e);const m=pecaNaMira();if(!m){escolhida=null;barraPeca();return}
  escolhida=m.id;barraPeca();if(!posso(m))return;
  e.stopPropagation();andou=9;fecharPaineis();arrasto={id:m.id,m,p:e.pointerId,x:e.clientX,y:e.clientY,andou:false};$("c").setPointerCapture(e.pointerId);
},true);
$("palco").addEventListener("pointermove",e=>{
  if(traco&&e.pointerId===traco.e.pointerId){e.stopPropagation();pintar(e);return}
  if(e.pointerId!==arrasto?.p)return;e.stopPropagation();
  if(!arrasto.andou){if(Math.hypot(e.clientX-arrasto.x,e.clientY-arrasto.y)<9)return;arrasto.andou=true;arrasto.o=modelo(arrasto.m.tipo);arrasto.o.rotation.y=virado(arrasto.m);cena.add(arrasto.o);desenharMinis()}
  mira(e);const v=noChao();if(v)arrasto.o.position.set(v.x,.25,v.z);
},true);
for(const ev of["pointerup","pointercancel"])$("palco").addEventListener(ev,e=>{
  if(traco&&e.pointerId===traco.e.pointerId){
    e.stopPropagation();const{pts,ids}=traco,traco0=traco.g;limparTraco();
    if(ev==="pointerup"){if(pincel==="borracha"){if(ids.length)pedirMini({op:"del",ids})}else if(pincel==="andar"){if(pts.length){if(esperar)enfileirar(escolhida,pts,traco0);else pedirMini({op:"anda",id:escolhida,pts,vel})}pincel=null;barraPincel();barraPeca()}else if(pts.length)pedirMini({op:"add",tipo:pincel,pts})}
    return;
  }
  if(e.pointerId!==arrasto?.p)return;e.stopPropagation();
  const{id,o}=arrasto;arrasto=null;if(!o)return;cena.remove(o);assinatura="";pedirMini({op:"mv",id,x:o.position.x,z:o.position.z});desenharMinis();
},true);
const sem=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const seletores=[...document.querySelectorAll("select")].map(sel=>{
  const b=document.createElement("button");b.type="button";b.className="abre";sel.after(b);sel.style.display="none";
  b.onclick=()=>{
    const listar=()=>$("opcoes").replaceChildren(...[...sel.options].filter(o=>!o.disabled&&sem(o.text).includes(sem($("busca").value))).map(o=>{const i=document.createElement("button");i.type="button";i.textContent=(o.value===sel.value?"✔ ":"")+o.text;i.onclick=()=>{sel.value=o.value;sel.dispatchEvent(new Event("change"));$("esc").hidden=true;rotulos()};return i}));
    $("busca").value="";$("busca").oninput=listar;listar();$("esc").hidden=false;
  };
  return[sel,b];
});
