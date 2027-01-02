// Mesa, câmera, clima, dados 3D e perfis
function montar(){
  const k=mesa.forma+mesa.lug+mesa.cor+(mesa.fundo==="floresta"),N=mesa.lug;
  if(k!==chaveMesa){
    chaveMesa=k;if(mesa3){cena.remove(mesa3);mesa3.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}mesa3=new THREE.Group();
    const forma=(r,h,y,cor)=>{
      const g=mesa.forma==="r"?new THREE.CylinderGeometry(r,r,h,48):N===2?new THREE.BoxGeometry(r*1.3,h,r*1.9):new THREE.CylinderGeometry(r,r,h,N,1,false,N===4?Math.PI/4:0);
      const m=new THREE.Mesh(g,std({color:cor,flatShading:true,roughness:.9}));m.position.y=y;mesa3.add(m);
    };
    if(mesa.fundo==="floresta"){
      const p=(a,b,h,y,cor)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,22),std({color:cor,flatShading:true,roughness:1}));m.position.y=y;mesa3.add(m)};
      p(5.3,5.6,2.45,-1.26,"#5a3a22");[5,4.1,3.2,2.3,1.4,.6].forEach((r,i)=>p(r,r,.02,-.03+i*.006,i%2?"#a87c4c":"#c9a070"));
      for(let i=0;i<7;i++){const a=i*.9,m=new THREE.Mesh(new THREE.ConeGeometry(.8,3,6),std({color:"#4a2e18"}));m.position.set(Math.cos(a)*5.9,-2.2,Math.sin(a)*5.9);m.rotation.set(Math.sin(a)*1.4,0,-Math.cos(a)*1.4);mesa3.add(m)}
      cena.add(mesa3);
    }else{
    forma(5.3,.5,-.35,"#5a3d22");forma(4.9,.1,-.05,mesa.cor);
    const pe=new THREE.Mesh(new THREE.CylinderGeometry(.7,1.4,2,8),std({color:"#3a2716"}));pe.position.y=-1.5;mesa3.add(pe);cena.add(mesa3);
    }
  }
  mesa3.children.forEach(m=>{if(m.userData.tex)return;m.userData.tex=1;const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry;g.computeVertexNormals();const t=tipoDe(m.material.color)||"grao";caixaUV(g,.35);m.geometry=g;m.material.map=detalhe(t);m.material.needsUpdate=true});
  const lugar=mesa.area?"b:"+(mesa.bioma||"planicie"):mesa.fundo;
  if(lugar!==chaveFundo){chaveFundo=lugar;trocarFundo(chaveFundo)}
  const area=!!mesa.area,f=fundoAtual.raiz;mesa3.visible=!area;$("fundo").hidden=area;$("bioma").hidden=!area;
  const sm=f.getObjectByName("sombraMesa");if(sm)sm.visible=!area;
}
const G={4:new THREE.TetrahedronGeometry(1.2),6:new THREE.BoxGeometry(1.3,1.3,1.3),8:new THREE.OctahedronGeometry(1.1),10:new THREE.SphereGeometry(1.1,5,2),12:new THREE.DodecahedronGeometry(1),20:new THREE.IcosahedronGeometry(1)};
for(const k in G){
  const g=G[k].index?G[k].toNonIndexed():G[k],p=g.attributes.position;g.computeVertexNormals();
  const a=V().fromBufferAttribute(p,0),n=V().fromBufferAttribute(p,1).sub(a).cross(V().fromBufferAttribute(p,2).sub(a)).normalize();
  G[k]={g,q:new THREE.Quaternion().setFromUnitVectors(n,V(0,1,0)),h:Math.abs(n.dot(a))};
}
const mats={},numeros={},dados3=new Map();
function material(p){
  const k=p.cd+p.mat;if(mats[k])return mats[k];
  const o={color:p.cd,flatShading:true,roughness:.45};
  if(p.mat==="metal")Object.assign(o,{metalness:.7,roughness:.25});
  if(p.mat==="cristal")Object.assign(o,{transparent:true,opacity:.6,roughness:.05,emissive:p.cd,emissiveIntensity:.3});
  if(p.mat==="pedra"||p.mat==="galaxia"){
    const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d"),gal=p.mat==="galaxia";
    g.fillStyle=gal?"#3a1670":"#fff";g.fillRect(0,0,128,128);
    for(let i=0;i<400;i++){g.fillStyle=gal?`rgba(255,255,255,${Math.random()})`:"#0004";g.fillRect(Math.random()*128,Math.random()*128,gal?2:4,gal?2:4)}
    o.map=new THREE.CanvasTexture(c);if(gal)o.color="#ffffff";o.roughness=.9;
  }
  return mats[k]=std(o);
}
function numero(v,cor){
  const k=v+cor;if(!numeros[k]){
    if(Object.keys(numeros).length>200)for(const n in numeros){numeros[n].map.dispose();numeros[n].dispose();delete numeros[n]}
    const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d");
    g.font="bold 62px Georgia";g.textAlign="center";g.textBaseline="middle";g.lineWidth=10;g.strokeStyle="#000c";g.strokeText(v,64,64);g.fillStyle=cor;g.fillText(v,64,64);
    numeros[k]=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false});
  }
  return numeros[k];
}
const PN=1800,pos=new Float32Array(PN*3),pg=new THREE.BufferGeometry();
for(let i=0;i<PN;i++)pos.set([Math.random()*48-24,Math.random()*14-2,Math.random()*48-24],i*3);
pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
const nuvem=new THREE.Points(pg,new THREE.PointsMaterial({size:.1,transparent:true,depthWrite:false}));cena.add(nuvem);
// cor, tamanho, queda, vento
const CHUVAS={neve:["#fff",.17,-.025,0],nevasca:["#fff",.2,-.07,.14],chuva:["#8fbcff",.09,-.3,0],sangue:["#c01818",.1,-.25,0],fogo:["#ff8a1a",.28,.04,0],cinzas:["#999",.16,-.03,.02],areia:["#d8b068",.14,-.005,.28],magia:["#c58cff",.17,.03,0],vagalumes:["#d8ff6a",.18,0,0],folhas:["#d8802a",.3,-.035,.07],petalas:["#ff9ac0",.22,-.025,.03],bolhas:["#bfe8ff",.3,.025,0]};
const NEVOAS={nevoa:[0xaab4bf,9,30],nvermelha:[0x7a1414,6,30],nnegra:[0x050507,6,27],nverde:[0x4a6a24,8,30],noite:[0x0a1026,16,90],areia:[0xc09a5a,10,34],nevasca:[0xdde6f0,12,40],cinzas:[0x55504c,14,48],crepusculo:[0xe0784a,14,80]};
const redondo=document.createElement("canvas");redondo.width=redondo.height=32;{const g=redondo.getContext("2d");g.fillStyle="#fff";g.beginPath();g.arc(16,16,14,0,7);g.fill()}
nuvem.material.map=new THREE.CanvasTexture(redondo);nuvem.material.alphaTest=.3;
const ceuN=new THREE.Color();
const nevoa1=new THREE.Fog(0,1,2),ceuF=new THREE.Color();
function clima3(t){
  const vazio=!mesa.area&&(mesa.fundo==="branco"||mesa.fundo==="breu"),c=mesa.clima,dentro=fundoAtual.dentro||vazio;
  const ch=CHUVAS[c],nv=NEVOAS[c];nuvem.visible=!!ch&&!vazio&&(!dentro||c==="magia"||c==="vagalumes");
  let nev=fundoAtual.nevoa;
  if(nv){nevoa1.color.set(nv[0]);nevoa1.near=mesa.area?dist*.55:nv[1];nevoa1.far=mesa.area?dist*1.6+nv[2]:nv[2];nev=nevoa1}
  else if(mesa.area&&nev){nevoa1.color.copy(nev.color);nevoa1.near=nev.near+dist;nevoa1.far=nev.far+dist*1.5;nev=nevoa1}
  cena.fog=nev;
  const k=mesa.area?Math.max(2,dist/14):1;nuvem.scale.set(k,Math.min(k,3),k);nuvem.frustumCulled=false;
  cena.background=nv?ceuN.set(nv[0]):ceuF.set(fundoAtual.ceu);
  chama.intensity=c==="fogo"?1.5+Math.sin(t/70)*.4+Math.random()*.4:0;
  const raio3=(c==="chuva"||c==="raios")&&t%4000<90;
  const escuro=!mesa.area&&mesa.fundo==="escura";sol.intensity=escuro?.15:fundoAtual.dentro?.6:.8;amb3.intensity=escuro?.3:raio3?3:c==="chuva"||c==="nnegra"?.45:.8;
  if(escuro){chama.intensity=.9;chama.color.set("#ffb060");chama.position.set(0,5,0)}else{chama.color.set("#ff6a00");chama.position.set(0,2,0)}
  const noite=c==="noite";sol.color.set(noite?"#7a96ff":"#ffffff");amb3.color.set(noite?"#8a9ae0":"#ffffff");if(noite){sol.intensity=.22;amb3.intensity=.34}
  fundoAtual.raiz.traverse(o=>{if(o.geometry?.type==="CylinderGeometry"&&o.material.map&&!o.material.fog)o.material.color.set(noite?"#2a3458":"#ffffff")});
  const treme=c==="tremor",torce=c==="distorce";
  for(const el of[R3.domElement,$("c")]){
    el.style.opacity=c==="apagao"?0:1;
    el.style.transform=treme?`translate(${(Math.random()-.5)*14}px,${(Math.random()-.5)*14}px) scale(1.04)`:torce&&el===R3.domElement?`scale(1.15) skew(${Math.sin(t/600)*5}deg,${Math.cos(t/800)*4}deg)`:"";
  }
  $("s").style.opacity=$("hist").style.opacity=c==="apagao"?0:1;
  R3.domElement.style.filter=torce?`hue-rotate(${Math.sin(t/900)*60}deg)`:"";
  if(!nuvem.visible)return;
  const[cor,tam,vy,vx]=ch;nuvem.material.color.set(cor);nuvem.material.size=tam*(mesa.area?Math.max(1.3,dist/22):1);
  for(let i=0;i<PN;i++){
    const j=i*3;
    pos[j+1]+=2*(vy*(1+(i%5)*.1)+(vy?0:Math.sin(t/500+i*7)*.006));
    pos[j]+=2*vx+Math.sin(t/700+i)*.015;
    if(pos[j+1]<-2.5)pos[j+1]=12;else if(pos[j+1]>12)pos[j+1]=-2.5;
    if(pos[j]>24)pos[j]-=48;
  }
  pg.attributes.position.needsUpdate=true;
}
const angulo=a=>Math.PI/2+(a-(jog.find(j=>j.id===eu)?.a||0))*2*Math.PI/mesa.lug;
let W=0,H=0,esc2=1;
function medir(){
  const w=$("palco").clientWidth,h=$("palco").clientHeight;if(!w||!h||(w===W&&h===H))return;W=w;H=h;
  const r=Math.min(devicePixelRatio||1,1.25);R3.setPixelRatio(r);R3.setSize(W,H,false);$("c").width=W*r;$("c").height=H*r;
  esc2=Math.max(.6,Math.min(1.1,Math.min(W,H)/600));x.setTransform(r*esc2,0,0,r*esc2,0,0);
  cam.aspect=W/H;cam.fov=Math.min(75,Math.max(45,2*Math.atan(.43/cam.aspect)*180/Math.PI));cam.updateProjectionMatrix();
}
const tela=v=>{const p=v.project(cam);return p.z>1?[-999,-999]:[(p.x+1)*W/2/esc2,(1-p.y)*H/2/esc2]};
const alvo=V(0,-.3,0),raio=new THREE.Raycaster();let toque=0;
function aproximar(e){
  raio.setFromCamera({x:e.offsetX/W*2-1,y:1-e.offsetY/H*2},cam);
  const h=raio.intersectObjects(mesa.area?[lote,fundoAtual.raiz]:[fundoAtual.raiz,mesa3,lote],true)[0];if(!h)return;
  alvo.copy(h.point);
  if(mesa.area){alvo.x=lim3(alvo.x,-LIMITE,LIMITE);alvo.z=lim3(alvo.z,-LIMITE,LIMITE);alt=Math.max(alt,.85);dist=lim3(dist,14,30)}else dist=Math.min(dist,5);
}
const medidas={};
function fora_(p){
  for(const m of visiveis()){
    if(!CAT[m.tipo].startsWith("constru")||/^(ponte|porta|cerca)/.test(m.tipo))continue;
    let c=medidas[m.tipo];if(!c){const b=new THREE.Box3().setFromObject(modelo(m.tipo));c=medidas[m.tipo]={h:b.max.y,r:Math.max(b.max.x,-b.min.x,b.max.z,-b.min.z)}}
    if(p.y<c.h+1.5&&Math.hypot(p.x-m.x,p.z-m.z)<c.r+1)p.y=c.h+1.5;
  }
}
function lancar(rol,qtd,ox,oz,R,rad,lado){
  const al=(a,b)=>a+Math.random()*(b-a),K=2.6;
  const obs=visiveis().filter(m=>CAT[m.tipo]!=="ruas e pisos"&&Math.hypot(m.x-ox,m.z-oz)<R+1).map(m=>{const q=medida(m.tipo);return{x:m.x,z:m.z,r:Math.min(.6,Math.min(q.x,q.z)*.6)}});
  const a0=lado+al(-1,1),ds=Array.from({length:qtd},()=>{
    const a=a0+al(-.6,.6),x=ox+Math.cos(a)*R*al(.6,.95),z=oz+Math.sin(a)*R*al(.6,.95),b=al(0,6.283),d=R*.85*Math.sqrt(Math.random());
    return{x,z,vx:(ox+Math.cos(b)*d-x)*K,vz:(oz+Math.sin(b)*d-z)*K,h:al(1,3.2),saltos:al(2.5,4.5),giro:al(10,24),yaw:al(0,6.283),eixo:V(al(-1,1),al(-1,1),al(-1,1)).normalize()};
  });
  const bate=(p,q,min,fixo)=>{
    const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||.001;if(d>=min)return;
    const nx=dx/d,nz=dz/d,f=(min-d)*(fixo?1:.5);p.x-=nx*f;p.z-=nz*f;if(!fixo){q.x+=nx*f;q.z+=nz*f}
    const v=(p.vx-(fixo?0:q.vx))*nx+(p.vz-(fixo?0:q.vz))*nz;if(v<=0)return;
    const j=v*(fixo?1.6:.85);p.vx-=j*nx;p.vz-=j*nz;if(!fixo){q.vx+=j*nx;q.vz+=j*nz}
  };
  rol.passo=()=>{
    const dt=1/60,freio=Math.exp(-K*dt);
    ds.forEach((p,i)=>{
      p.x+=p.vx*dt;p.z+=p.vz*dt;p.vx*=freio;p.vz*=freio;
      for(let j=i+1;j<ds.length;j++)bate(p,ds[j],rad*2);
      for(const o of obs)bate(p,o,o.r+rad,true);
      const dx=p.x-ox,dz=p.z-oz,d=Math.hypot(dx,dz);
      if(d>R){const nx=dx/d,nz=dz/d,v=p.vx*nx+p.vz*nz;p.x=ox+nx*R;p.z=oz+nz*R;if(v>0){p.vx-=1.6*v*nx;p.vz-=1.6*v*nz}}
    });
  };
  rol.ds=ds;rol.feitos=0;
}
function ponto(a){const g=angulo(a);return tela(V(Math.cos(g)*5.4,.5,Math.sin(g)*5.4))}
let ultimoQuadro=0;
let antes=0;
function quadro(t){
  requestAnimationFrame(quadro);
  caminhar(Math.min(.1,(t-antes)/1000));antes=t;
  if(!mesa||t-ultimoQuadro<31)return;
  ultimoQuadro=t;
  medir();montar();clima3(t);
  cam.position.set(Math.cos(giroCam)*Math.cos(alt)*dist,Math.sin(alt)*dist,Math.sin(giroCam)*Math.cos(alt)*dist).add(alvo);
  const lim2=fundoAtual.dentro?14:28,p=cam.position;
  if(mesa.area){const k=Math.min(1,132/(Math.hypot(p.x,p.z)||1));p.set(p.x*k,lim3(p.y,1,180),p.z*k);fora_(p)}
  else p.set(lim3(p.x,-lim2,lim2),lim3(p.y,-2,fundoAtual.dentro?11:24),lim3(p.z,-lim2,lim2));
  borda.visible=!!mesa.area;nuvem.position.set(mesa.area?alvo.x:0,0,mesa.area?alvo.z:0);
  cam.lookAt(alvo);cam.updateMatrixWorld();
  for(const id in rols)if(t-rols[id].ini>20000||!jog.some(j=>j.id===id))delete rols[id];
  const ativos=Object.entries(rols),varios=ativos.length>1,totais=[],vivos=new Set();
  for(const[id,rol]of ativos){
    const k=Math.min(1,(t-rol.ini)/1600),e=1-(1-k)**3,g=angulo(jog.find(j=>j.id===id).a),p=rol.j.p;
    const esc=(varios?.6:1)*rol.tam/62,area=naArea();
    if(!rol.ds)lancar(rol,Math.min(60,rol.vals.length),(area?alvo.x:0)+(varios?Math.cos(g)*2.2:0),(area?alvo.z:0)+(varios?Math.sin(g)*2.2:0),varios?1.6:3.6,esc*1.15,g);
    for(const fim=Math.min(110,Math.round((t-rol.ini)*.06));rol.feitos<fim;rol.feitos++)rol.passo();
    let mx=0,mz=0;
    rol.ds.forEach((f,i)=>{
      const v=rol.vals[i],chave=id+rol.ini+"_"+i,tipo=G[rol.ls[i]]||G[20];vivos.add(chave);
      let d=dados3.get(chave);
      if(!d){d={m:new THREE.Mesh(tipo.g,material(p)),n:new THREE.Sprite()};d.m.scale.setScalar(esc);d.n.scale.setScalar(esc*2.2);d.n.renderOrder=1;cena.add(d.m,d.n);dados3.set(chave,d)}
      const y=tipo.h*esc+Math.abs(Math.cos(k*Math.PI*f.saltos))*f.h*(1-k)**1.5;
      d.m.position.set(f.x,y,f.z);mx+=f.x;mz+=f.z;
      d.m.quaternion.setFromAxisAngle(f.eixo,(1-e)*f.giro).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),f.yaw)).multiply(tipo.q);
      d.n.position.copy(d.m.position);d.n.position.y+=tipo.h*esc+.1;
      d.n.material=numero(k<1?1+((t/60+i*7|0)%rol.ls[i]):v,p.cn);
    });
    if(k===1)totais.push([rol.total,tela(V(mx/rol.ds.length,varios?1.6:2.6,mz/rol.ds.length)),p.cp]);
  }
  for(const[k,d]of dados3)if(!vivos.has(k)){cena.remove(d.m,d.n);dados3.delete(k)}
  herois();
  R3.render(cena,cam);
  x.clearRect(0,0,W/esc2,H/esc2);x.textAlign="center";x.textBaseline="middle";
  const obst=mesa.area?[]:caixasPecas();
  (mesa.area?[]:jog).forEach(j=>{
    const titulo=j.p.icone+" "+j.p.nome,sub=[j.p.jogador].filter(Boolean).join(" · ");
    x.font="bold 17px Georgia";const w=Math.min(230,Math.max(116,x.measureText(titulo).width+16)),[a,b]=lugarCartao(j,w,obst),e=a-w/2;
    x.fillStyle=j.p.cp;x.fillRect(e,b-27,w,54);x.fillStyle="#fff";x.fillText(titulo,a,b-10,w-10);
    if(j.p.moldura){x.strokeStyle=j.p.moldura;x.lineWidth=4;x.strokeRect(e,b-27,w,54)}
    x.font="italic 12px Georgia";x.fillText(sub,a,b+37,200);
    const im=retrato(j.p.foto||"");if(im?.complete&&im.width){x.save();x.beginPath();x.arc(a,b-48,20,0,7);x.clip();x.drawImage(im,a-20,b-68,40,40);x.restore()}
    x.fillStyle="#fff";
    x.font="15px Georgia";x.fillText(j.ult||"—",a,b+13,110);
  });

  for(const[v,[a,b],cor]of totais){x.font=`bold ${varios?32:46}px Georgia`;x.lineWidth=8;x.strokeStyle=cor;x.strokeText(v,a,b);x.fillStyle="#fff";x.fillText(v,a,b)}
  baloes();
}
