// Pôr, mover, caminhar, permissões e contador
function molde(chave,m){
  let md=moldes.get(chave);
  if(!md){const g=new THREE.Group();g.add(colocar({...m,x:0,z:0,r:0}));juntarPecas(g);md={partes:g.children.filter(c=>c.isMesh),inst:[],cap:0};moldes.set(chave,md)}
  return md;
}
function desenharMinis(){
  for(const m of visiveis()){
    if(m.anda&&!vistos.has(m.anda.n)){
      vistos.add(m.anda.n);const velho=andando.get(m.id);if(velho)cena.remove(velho.o);
      const o=colocar({...m,x:m.anda.p[0][0],z:m.anda.p[0][1]});cena.add(o);andando.set(m.id,{o,p:m.anda.p,v:m.anda.v,i:1,t:0});
    }
    if(m.anim&&!vistosAnim.has(m.anim)){
      vistosAnim.add(m.anim);const velho=animando.get(m.id);if(velho)cena.remove(velho.o);
      const o=colocar(m);cena.add(o);animando.set(m.id,{o,ini:performance.now(),y0:o.position.y,s0:o.scale.clone()});
    }
  }
  const ver=visiveis().filter(m=>!andando.has(m.id)&&!animando.has(m.id)&&!(arrasto?.andou&&arrasto.id===m.id)),sig=naArea()+JSON.stringify(ver);
  if(sig!==assin){
    assin=sig;const grupos=new Map();
    for(const m of ver){const k=m.tipo+"|"+(m.d?1:0)+"|"+(naArea()?1:0);if(!grupos.has(k))grupos.set(k,[]);grupos.get(k).push(m)}
    for(const[k,ms]of grupos)molde(k,ms[0]);
    for(const[k,md]of moldes){
      const ms=grupos.get(k)||[];
      if(ms.length>md.cap){md.inst.forEach(i=>{lote.remove(i);i.dispose?.()});md.cap=Math.ceil(ms.length*1.5);md.inst=md.partes.map(p=>{const i=new THREE.InstancedMesh(p.geometry,p.material,md.cap);i.frustumCulled=false;lote.add(i);return i})}
      for(const i of md.inst){i.count=ms.length;ms.forEach((m,n)=>i.setMatrixAt(n,M4.compose(V(m.x,0,m.z),Q.setFromAxisAngle(V(0,1,0),virado(m)),UM)));i.instanceMatrix.needsUpdate=true}
    }
  }
  listarMinis();
}
function caminhar(dt){
  for(const[id,a]of andando){
    let passo=a.v*dt;const p=a.o.position;a.t=(a.t||0)+dt*10;
    while(passo>0&&a.i<a.p.length){
      const[x,z]=a.p[a.i],dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);
      if(d>.001)a.o.rotation.y=Math.atan2(dx,dz);
      if(d<=passo){p.x=x;p.z=z;passo-=d;a.i++}else{p.x+=dx/d*passo;p.z+=dz/d*passo;passo=0}
    }
    animarPartes(a.o,a.t,"andar",1);
    const m=minis.find(m=>m.id===id);
    if(a.i>=a.p.length||!m||!!m.a!==naArea()){cena.remove(a.o);andando.delete(id);desenharMinis()}
  }
  const agora=performance.now();
  for(const[id,an]of animando){
    const m=minis.find(m=>m.id===id),k=(agora-an.ini)/2200;
    if(k>=1||!m||!!m.a!==naArea()){cena.remove(an.o);animando.delete(id);if(m)delete m.anim;desenharMinis();continue}
    const amp=Math.sin(k*Math.PI),fase=k*Math.PI*6;
    animarPartes(an.o,fase,"acao",amp);
    an.o.position.y=an.y0+Math.abs(Math.sin(fase))*.12*tam(m.tipo)*amp;
    if(!an.o.children.some(c=>c.userData?.parte)){
      an.o.scale.set(an.s0.x*(1+Math.sin(fase)*.12*amp),an.s0.y*(1-Math.sin(fase)*.12*amp),an.s0.z*(1+Math.sin(fase)*.12*amp));
    }
  }
}
// lugar vazio para o dado
function vago(x,z){
  const ver=visiveis(),R=naArea()?LIMITE:3.8;let melhor=[x,z],nota=-1;
  for(let i=0;i<120;i++){
    const a=i*2.4,r=Math.sqrt(i)*(naArea()?.8:.38),px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;if(Math.hypot(px,pz)>R)continue;
    let livre=9;for(const m of ver){const q=medida(m.tipo);livre=Math.min(livre,Math.hypot(px-m.x,pz-m.z)-Math.min(q.x,q.z))}
    if(livre>.7)return[px,pz];if(livre>nota){nota=livre;melhor=[px,pz]}
  }
  return melhor;
}
// caminho que desvia dos obstáculos
function rota(m,pts,saem){
  const area=naArea(),c=area?.7:.22,R=area?LIMITE:4.4,folga=area?15:9,todos=[[m.x,m.z],...pts];
  const x0=Math.max(-R,Math.min(...todos.map(p=>p[0]))-folga),z0=Math.max(-R,Math.min(...todos.map(p=>p[1]))-folga);
  const W=Math.ceil((Math.min(R,Math.max(...todos.map(p=>p[0]))+folga)-x0)/c)+1,H=Math.ceil((Math.min(R,Math.max(...todos.map(p=>p[1]))+folga)-z0)/c)+1,g=new Uint8Array(W*H),infla=Math.max(area?.3:.16,c*.6);
  const cel=(x,z)=>[lim3(Math.round((x-x0)/c),0,W-1),lim3(Math.round((z-z0)/c),0,H-1)];
  for(const o of visiveis()){
    if(o===m||saem?.has(o.id)||CAT[o.tipo]==="ruas e pisos"||/^(ponte|porta)/.test(o.tipo))continue;
    let{x:hx,z:hz}=medida(o.tipo);if(["pessoas","monstros","animais"].includes(CAT[o.tipo]))hx=hz=.28*tam(o.tipo);
    hx+=infla;hz+=infla;const co=Math.cos(virado(o)),se=Math.sin(virado(o)),raio_=Math.hypot(hx,hz),[a,b]=cel(o.x-raio_,o.z-raio_),[d,e]=cel(o.x+raio_,o.z+raio_);
    for(let j=b;j<=e;j++)for(let i=a;i<=d;i++){const dx=x0+i*c-o.x,dz=z0+j*c-o.z;if(Math.abs(dx*co-dz*se)<=hx&&Math.abs(dx*se+dz*co)<=hz)g[j*W+i]=1}
  }
  let[ci,cj]=cel(m.x,m.z),at=cj*W+ci;const saida=[[m.x,m.z]];
  for(let n=0;n<pts.length;n++){
    const[ti,tj]=cel(...pts[n]),alvoC=tj*W+ti,ultimo=n===pts.length-1;if(g[alvoC]&&!ultimo)continue;
    const de=new Int32Array(W*H).fill(-1),fila=[at];de[at]=at;let perto=at,dp=1e9;
    for(let h=0;h<fila.length;h++){
      const q=fila[h],i=q%W,j=q/W|0,d=Math.hypot(i-ti,j-tj);if(d<dp){dp=d;perto=q}if(q===alvoC)break;
      for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
        const a=i+u,b=j+v,k=b*W+a;if(a<0||b<0||a>=W||b>=H||de[k]>=0||g[k]||(u&&v&&(g[j*W+a]||g[b*W+i])))continue;de[k]=q;fila.push(k);
      }
    }
    const trecho=[];for(let q=perto;q!==at;q=de[q])trecho.push([x0+(q%W)*c,z0+(q/W|0)*c]);saida.push(...trecho.reverse());at=perto;
    if(perto!==alvoC&&!g[alvoC])break;
  }
  return saida.filter((p,i)=>{const a=saida[i-1],b=saida[i+1];return!a||!b||Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))>.001}).map(p=>p.map(v=>+v.toFixed(2)));
}
const medidas2={};
function medida(tipo){
  const k=tipo+naArea();
  return medidas2[k]||(medidas2[k]=(()=>{const b=new THREE.Box3().setFromObject(modelo(tipo));return{x:Math.max(b.max.x,-b.min.x),z:Math.max(b.max.z,-b.min.z)}})());
}
let rel={dur:0,acum:0,ini:0},crel={dur:0,v:0,on:0,base:0},tocou=true;
const passou=()=>rel.acum+(rel.ini?performance.now()-rel.ini:0),relAgora=()=>({dur:rel.dur,v:passou(),on:rel.ini?1:0});
const marcar=f=>{if(!host||vice)return;f();sincronizar()};
document.querySelectorAll("#prel [data-s]").forEach(b=>b.onclick=()=>marcar(()=>rel={dur:b.dataset.s*1000,acum:0,ini:performance.now()}));
$("relMin").onchange=()=>marcar(()=>rel={dur:Math.max(0,+$("relMin").value||0)*60000,acum:0,ini:performance.now()});
$("relGo").onclick=()=>marcar(()=>{const fim=rel.dur&&passou()>=rel.dur;if(rel.ini&&!fim){rel.acum=passou();rel.ini=0}else{if(fim)rel.acum=0;rel.ini=performance.now()}});
$("relZ").onclick=()=>marcar(()=>rel={dur:0,acum:0,ini:0});
function mostrarRelogio(){
  const v=crel.v+(crel.on?performance.now()-crel.base:0),ms=crel.dur?Math.max(0,crel.dur-v):v,seg=crel.dur?Math.ceil(ms/1000):ms/1000|0,el=$("relv");
  el.hidden=!(crel.on||v)||!!crel.dur&&v>crel.dur+5000;el.textContent=(crel.dur?"⏳ ":"⏱️ ")+(seg/60|0)+":"+String(seg%60).padStart(2,"0");el.style.color=crel.dur&&seg<=10?"#ff6a5a":"#fff";
  $("relCtl").hidden=!host||vice;$("relAviso").textContent=host&&!vice?"":"Só o mestre controla o relógio.";
  if(crel.dur&&!ms){if(!tocou&&typeof ac!=="undefined"&&ac){const o=ac.createOscillator();o.frequency.value=880;o.connect(ac.destination);o.start();o.stop(ac.currentTime+.6)}tocou=true}else tocou=false;
}
setInterval(mostrarRelogio,200);
const LIMITE=100,borda=new THREE.Group();cena.add(borda);
{
  const fora=new THREE.Mesh(new THREE.RingGeometry(LIMITE,140,96),new THREE.MeshBasicMaterial({color:"#000000",transparent:true,opacity:.2,depthWrite:false}));fora.rotation.x=-Math.PI/2;fora.position.y=.01;
  const pedras=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.6,0),new THREE.MeshLambertMaterial({color:"#8a857a"}),420),o=new THREE.Object3D();
  for(let i=0;i<420;i++){const a=i/420*6.2832,r=LIMITE+1+Math.sin(i*7)*.8;o.position.set(Math.cos(a)*r,.1,Math.sin(a)*r);o.rotation.set(i,i*2,0);o.scale.setScalar(.4+(i*7%10)/10);o.updateMatrix();pedras.setMatrixAt(i,o.matrix)}
  borda.add(fora,pedras);
}
const bt=(txt,f)=>{const b=document.createElement("button");b.textContent=txt;b.onclick=f;return b};
function listarMinis(){
  if(!mesa)return;
  const mestre=host&&!vice,passes=perm[dona()]||0,area=naArea();
  const cat=$("cat").value,q=sem($("acha").value);
  const pode=k=>mestre||(area?!!mesa.livre:passes||LIVRE(k));
  if($("novaMini").offsetParent)$("novaMini").replaceChildren(...Object.keys(TIPOS).filter(k=>pode(k)&&(!cat||CAT[k]===cat)&&sem(TIPOS[k][0]).includes(q)).map(k=>bt(TIPOS[k][0],()=>{
    if(area){editando=true;pincel=k;fecharPaineis();barraPincel()}else{editando=true;pedirMini({op:"add",tipo:k})}})));
  {const q=visiveis().length;$("conta").textContent="♟️ "+(area?q+(q===1?" miniatura na área":" miniaturas na área"):q+"/60 na mesa")}
  $("avisoPerm").textContent=area?(pode()?"Escolha uma peça: toque no chão para pôr uma, arraste para construir várias.":"O mestre ainda não liberou os jogadores para construir."):mestre?"Toque num jogador para liberar 1 peça:":passes?`Você tem ${passes} permissão(ões).`:"Heróis e NPCs são livres. O resto pede permissão.";
  $("permitir").replaceChildren(...(mestre&&!area?jog.filter(j=>j.id!==eu).map(j=>{const k=curto(j.uid);return bt("🎟️ "+j.p.nome+(perm[k]?" ("+perm[k]+")":""),()=>{perm[k]=(perm[k]||0)+1;sincronizar()})}):[]));
  $("liv").hidden=!mestre;$("liv").textContent=mesa.livre?"🔓 Jogadores liberados (tocar para travar)":"🔒 Liberar jogadores para mover e construir";
  $("arq").hidden=!(mestre&&area);$("bmapa").hidden=!mestre;$("bmapa").textContent=area?"🎲":"🗺️";
  if(!area&&pincel){pincel=null}
  barraPincel();barraPeca();marcarEdicao();filaUI();
}
let editando=false;
function marcarEdicao(){$("balinhar").hidden=!naArea();$("bedit").textContent=editando?"✏️":"✋";$("bedit").style.outline=editando?"3px solid #ffd76a":"";$("borracha").hidden=!(area_()&&(host&&!vice||mesa?.livre))}
const area_=()=>!!mesa?.area;
$("bedit").onclick=()=>{editando=!editando;if(!editando){pincel=escolhida=null;barraPincel();barraPeca()}marcarEdicao()};
function barraPincel(){
  $("pint").hidden=!pincel;if(!pincel)return;$("esp").hidden=pincel!=="andar";$("esp").textContent=esperar?"⏸️ Esperar: sim":"⏸️ Esperar: não";$("vel").hidden=pincel!=="andar";$("vel").textContent=["🐢 Devagar","🚶 Normal","🏃 Correndo"][vel];$("pintNome").textContent=pincel==="andar"?"Desenhe o caminho":pincel==="borracha"?"🧽 Apagando":"🖌️ "+TIPOS[pincel][0];
}
function barraPeca(){
  const m=visiveis().find(m=>m.id===escolhida),mestre=host&&!vice,b=$("sel");b.hidden=!m||!!pincel;if(!m)return;
  const meu=mestre||m.dono===dona(),ed=editando;
  $("selNome").textContent=TIPOS[m.tipo][0];$("selNota").textContent=m.nota?(m.sec?"🔒 ":"📝 ")+m.nota:"";
  $("girar").hidden=$("girar2").hidden=$("deitar").hidden=$("andar").hidden=!(ed&&posso(m));$("animar_").hidden=!(ed&&posso(m)&&TEM_ANIM(m.tipo));$("deitar").textContent=m.d?"🧍 Levantar":"🛌 Deitar";
  $("anotar_").hidden=!(ed&&meu);$("tirar").hidden=!(ed&&meu);$("pegar").hidden=!ed||naArea()||meu||!perm[dona()];
}
let vel=1,toqueNota=null,esperar=false;const fila=new Map();
function filaUI(){
  for(const[id,f]of fila)if(!visiveis().some(m=>m.id===id)){cena.remove(f.g);fila.delete(id)}
  $("fila").hidden=!fila.size;$("irTodos").textContent="▶️ Mover todos ("+fila.size+")";
}
function limparFila(){for(const f of fila.values())cena.remove(f.g);fila.clear();filaUI()}
function enfileirar(id,pts,g){
  const m=visiveis().find(m=>m.id===id);if(!m)return;
  const velho=fila.get(id);if(velho)cena.remove(velho.g);
  const s=naArea()?2.5:1,seta=new THREE.Mesh(new THREE.ConeGeometry(.16*s,.35*s,8),new THREE.MeshBasicMaterial({color:"#ffd76a",depthTest:false}));
  seta.rotation.x=Math.PI;seta.position.set(m.x,1.6*s,m.z);g.add(seta);cena.add(g);
  fila.set(id,{pts,vel,g});filaUI();
}
$("esp").onclick=()=>{esperar=!esperar;barraPincel()};
$("irTodos").onclick=()=>{pedirMini({op:"grupo",l:[...fila].map(([id,f])=>({id,pts:f.pts,vel:f.vel}))});limparFila()};
$("noFila").onclick=limparFila;
$("andar").onclick=()=>{pincel="andar";barraPincel();barraPeca()};$("animar_").onclick=()=>pedirMini({op:"anim",id:escolhida});
$("vel").onclick=()=>{vel=(vel+1)%3;barraPincel()};
$("anotar_").onclick=()=>{const m=minis.find(m=>m.id===escolhida);if(!m)return;$("txtNota").value=m.nota||"";$("secNota").checked=!!m.sec;$("secL").hidden=!host||vice;$("enota").hidden=false};
$("okNota").onclick=()=>{pedirMini({op:"nota",id:escolhida,texto:$("txtNota").value,sec:$("secNota").checked});$("enota").hidden=true};
$("noNota").onclick=()=>$("enota").hidden=true;
document.body.append($("enota"));
$("palco").addEventListener("pointerdown",e=>toqueNota=editando?null:[e.clientX,e.clientY],true);
$("palco").addEventListener("pointerup",e=>{
  if(!toqueNota||Math.hypot(e.clientX-toqueNota[0],e.clientY-toqueNota[1])>9)return;toqueNota=null;mira(e);
  const m=pecaNaMira();escolhida=m?.nota?m.id:null;barraPeca();
},true);
document.querySelector('[data-p="pminis"]').addEventListener("click",()=>setTimeout(listarMinis,30));
const mudaMesa=(id,v)=>{$(id).value=v;mesa=lerMesa();sincronizar()};
$("bmapa").onclick=()=>{if(!host||vice)return;pincel=escolhida=null;fecharPaineis();mudaMesa("area",naArea()?"":"1");$("centro").onclick()};
$("liv").onclick=()=>mudaMesa("livre",mesa.livre?"":"1");
$("cat").onchange=$("acha").oninput=listarMinis;
$("borracha").onclick=()=>{editando=true;pincel="borracha";fecharPaineis();barraPincel()};
$("parar").onclick=()=>{pincel=null;barraPincel();barraPeca()};
$("salvarArea").onclick=()=>{
  const dados={mesaRPG:1,mesa:{bioma:mesa.bioma,fundo:mesa.fundo,clima:mesa.clima,musica:mesa.musica,nota:mesa.nota},pecas:minis.filter(m=>m.a).map(m=>[m.tipo,+m.x.toFixed(2),+m.z.toFixed(2),+virado(m).toFixed(2),m.d?1:0,m.nota||"",m.sec?1:0])};
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(dados)],{type:"application/json"}));a.download="area-rpg.json";document.body.append(a);a.click();a.remove();
};
$("abrirArea").onchange=async e=>{
  const f=e.target.files[0];e.target.value="";if(!f||!host||vice)return;
  try{
    const d=JSON.parse(await f.text());if(d.mesaRPG!==1||!Array.isArray(d.pecas))throw 0;
    minis=minis.filter(m=>!m.a).concat(d.pecas.filter(p=>Object.hasOwn(TIPOS,p[0])&&p.slice(1,4).every(Number.isFinite)).map(([tipo,x,z,r,d,nota,sec])=>({d:d?1:0,nota:typeof nota==="string"?nota.slice(0,300):"",sec:sec?1:0,id:Math.random().toString(36).slice(2,8),tipo,dono:"mestre",x,z,r,a:1})));
    for(const k of["bioma","fundo","clima","musica","nota"])if(typeof d.mesa?.[k]==="string")$(k).value=d.mesa[k].slice(0,500);
    mesa=lerMesa();sincronizar();
  }catch{perguntar("Esse arquivo não é uma área válida.")}
};
const girar=a=>{const m=minis.find(m=>m.id===escolhida);if(m)pedirMini({op:"rot",id:escolhida,r:virado(m)+a})};
$("girar").onclick=()=>girar(Math.PI/4);$("girar2").onclick=()=>girar(-Math.PI/4);
$("deitar").onclick=()=>pedirMini({op:"deita",id:escolhida});
$("tirar").onclick=()=>{pedirMini({op:"del",id:escolhida});escolhida=null;barraPeca()};
$("pegar").onclick=()=>pedirMini({op:"pegar",id:escolhida});
$("solta").onclick=()=>{escolhida=null;barraPeca()};
function pedirMini(d){d.t="mini";if(host)mini(eu,d);else if(link?.open)link.send(d)}
function andarPeca(m,d,lim,area,saem){
  const pts=d.pts.slice(0,80).filter(p=>Number.isFinite(p?.[0])&&Number.isFinite(p?.[1])).map(p=>{const q=lim(p[0],p[1]);return[q.x,q.z]});if(!pts.length)return;
  const p=rota(m,pts,saem);if(p.length<2)return;const[a,b]=p.slice(-2);
  m.x=b[0];m.z=b[1];m.r=Math.atan2(b[0]-a[0],b[1]-a[1]);const n=Math.random().toString(36).slice(2,8);m.anda={n,p,v:([1,2.2,5][d.vel]||2.2)*(area?1.6:.7)};setTimeout(()=>{if(m.anda?.n===n)delete m.anda},1500);
}
function mini(de,d){
  if(vice)mudou=true;
  const mestre=de===eu&&!vice,j=jog.find(j=>j.id===de),dono=mestre?"mestre":curto(de===eu?uid:j?.uid),area=naArea();
  const R=area?LIMITE:4.4,lim=(x,z)=>{const k=Math.min(1,R/(Math.hypot(x,z)||1));return{x:x*k,z:z*k}};
  const antes=mestre&&new Set(minis.map(m=>m.id));
  const m=minis.find(m=>m.id===d.id&&!!m.a===area),meu=m&&(mestre||m.dono===dono),move=meu||(m&&(mesa.livre||Object.hasOwn(NPC,m.tipo)));
  if(d.op==="add"&&Object.hasOwn(TIPOS,d.tipo)){
    if(area&&!mestre&&!mesa.livre)return;
    const pts=Array.isArray(d.pts)?d.pts.slice(0,300):[[Math.random()*5-2.5,Math.random()*5-2.5]];
    for(const[x,z,r]of pts){
      if(!Number.isFinite(x)||!Number.isFinite(z)||(!area&&visiveis().length>=60))break;
      if(!area&&!mestre){const livre=LIVRE(d.tipo)&&minis.filter(m=>!m.a&&m.dono===dono&&LIVRE(m.tipo)).length<3;if(!livre){if(!(perm[dono]>0))break;perm[dono]--}}
      minis.push({id:Math.random().toString(36).slice(2,8),tipo:d.tipo,dono,...lim(x,z),...(Number.isFinite(r)?{r}:{}),...(area?{a:1}:{})});
    }
  }else if(d.op==="del"){const ids=(Array.isArray(d.ids)?d.ids:[d.id]).slice(0,2000);minis=minis.filter(x=>!(ids.includes(x.id)&&!!x.a===area&&(mestre||x.dono===dono)))}
  else if(d.op==="pegar"&&m&&!meu&&!area&&perm[dono]>0){perm[dono]--;m.dono=dono}
  else if(d.op==="nota"&&meu&&(mestre||!m.sec)){m.nota=String(d.texto||"").slice(0,300);if(mestre)m.sec=d.sec?1:0}
  else if(d.op==="anda"&&move&&Array.isArray(d.pts))andarPeca(m,d,lim,area);
  else if(d.op==="grupo"&&Array.isArray(d.l)){
    const saem=new Set(d.l.slice(0,60).map(i=>i?.id));
    for(const i of d.l.slice(0,60)){
      const p=minis.find(m=>m.id===i?.id&&!!m.a===area);saem.delete(i?.id);
      if(p&&Array.isArray(i.pts)&&(mestre||p.dono===dono||mesa.livre||Object.hasOwn(NPC,p.tipo)))andarPeca(p,i,lim,area,saem);
    }
  }
  else if(d.op==="deita"&&move)m.d=m.d?0:1;
  else if(d.op==="anim"&&move&&TEM_ANIM(m.tipo)){const n=Math.random().toString(36).slice(2,8);m.anim=n;setTimeout(()=>{if(m.anim===n)delete m.anim},2400)}
  else if(d.op==="rot"&&move&&Number.isFinite(d.r))m.r=d.r;
  else if(d.op==="mv"&&move&&Number.isFinite(d.x)&&Number.isFinite(d.z))Object.assign(m,lim(d.x,d.z));
  if(mestre)for(const i of[d.id,...(d.ids||[]),...(d.l||[]).map(p=>p?.id),...minis.filter(m=>!antes.has(m.id)).map(m=>m.id)])i&&tocadas.set(i,Date.now());
  sincronizar();
}
