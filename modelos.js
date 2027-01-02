// Desenho 3D e animação das miniaturas
// versões nevadas, destruídas e queimadas
const VERSOES={n:["nevada","construções nevadas"],d:["destruída","construções destruídas"],q:["queimada","construções queimadas"]};
for(const k of Object.keys(TIPOS).filter(k=>CAT[k]==="construções"))for(const[v,[nome,cat]]of Object.entries(VERSOES)){
  const id=k+"~"+v;TIPOS[id]=[TIPOS[k][0]+" "+nome,TIPOS[k][1]];CAT[id]=cat;if(PASSO[k])PASSO[id]=PASSO[k];
}
function versao(o,v){
  o.updateMatrixWorld(true);
  const topo=new THREE.Box3().setFromObject(o).max.y,g=new THREE.Group(),pecas=[];o.traverse(m=>m.isMesh&&pecas.push(m));
  const junta=(pos,mat)=>{if(!pos.length)return;const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));geo.computeVertexNormals();g.add(new THREE.Mesh(geo,mat))};
  pecas.forEach((m,i)=>{
    const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();geo.applyMatrix4(m.matrixWorld);geo.computeBoundingBox();
    const a=geo.attributes.position.array,alto=(geo.boundingBox.min.y+geo.boundingBox.max.y)/2>topo*.55,mat=m.material.clone();
    if(v==="d"){if(alto&&i%3)return;for(let j=0;j<a.length;j+=3)if(a[j+1]>topo*.25)a[j+1]*=.45+.55*Math.abs(Math.sin(a[j]*7+a[j+2]*11))}
    if(v==="q"){if(alto&&i%4===1)return;mat.color.lerp(new THREE.Color("#14100e"),.8)}
    if(v!=="n"){junta(Array.from(a),mat);return}
    const neve=[],resto=[],u=new THREE.Vector3(),w=new THREE.Vector3();
    for(let j=0;j<a.length;j+=9){u.set(a[j+3]-a[j],a[j+4]-a[j+1],a[j+5]-a[j+2]);w.set(a[j+6]-a[j],a[j+7]-a[j+1],a[j+8]-a[j+2]);(u.cross(w).normalize().y>.35?neve:resto).push(...a.slice(j,j+9))}
    junta(resto,mat);junta(neve,new THREE.MeshLambertMaterial({color:"#f4f9ff"}));
  });
  for(let i=0;i<7;i++){const a=i*.9+.3,m=new THREE.Mesh(new THREE.DodecahedronGeometry(.08+(i%3)*.03,0),new(v==="q"&&i%3===0?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({color:v==="n"?"#eef5fc":v==="d"?"#807a70":i%3?"#1a1512":"#ff6a10"}));m.position.set(Math.cos(a)*.75,.07,Math.sin(a)*.62);g.add(m)}
  return g;
}
let minis=[],perm={},arrasto=null,escolhida=null,pincel=null;
let lote=new THREE.Group(),assinatura="";cena.add(lote);const proto={};
const curto=t=>{let h=7;for(const c of String(t))h=Math.imul(h,31)+c.charCodeAt(0)|0;return h.toString(36)};
const dona=()=>host&&!vice?"mestre":curto(uid);
const posso=m=>(host&&!vice)||!!mesa?.livre||m.dono===dona()||Object.hasOwn(NPC,m.tipo);
const TEM_ANIM=k=>["pessoas","monstros","animais"].includes(CAT[raizDe(k)])||["neve","balao","fogueira"].includes(raizDe(k));
function boneco(tipo){
  const g=new THREE.Group(),cor=TIPOS[tipo][1];
  const piv=(nome,x,y,z)=>{const pv=new THREE.Group();pv.position.set(x,y,z);pv.userData.parte=nome;g.add(pv);return pv};
  const p=(geo,c,x,y,z,luz,pai=g)=>{const m=new THREE.Mesh(geo,new(luz?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({color:c}));m.position.set(x,y,z);pai.add(m);return m};
  const cx=(c,w,h,d,x,y,z,pai=g)=>p(new THREE.BoxGeometry(w,h,d),c,x,y,z,false,pai),cil=(c,a,b,h,x,y,z,n=10,pai=g)=>p(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z,false,pai),bola=(c,r,x,y,z,l,pai=g)=>p(new THREE.SphereGeometry(r,10,8),c,x,y,z,l,pai),cone=(c,r,h,x,y,z,n=8,pai=g)=>p(new THREE.ConeGeometry(r,h,n),c,x,y,z,false,pai);
  const barra=(c,r,a,b,pai=g)=>{const u=V(...a),v=V(...b),d=v.clone().sub(u),m=cil(c,r,r,d.length(),0,0,0,6,pai);m.position.copy(u).add(v).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m};
  const olhos=(x,y,z,c="#1a1410",r=.032,pai=g)=>{bola(c,r,-x,y,z,false,pai);bola(c,r,x,y,z,false,pai)};
  const base=c=>{cil(c,.4,.44,.08,0,.04,0,18).userData.base=1};
  const gente=o=>{
    const pele=o.pele||"#e0ac80",calca=o.calca||"#3b3040";
    const cab=piv("cabeca",0,.95,0);
    for(const l of[-1,1]){
      const perna=piv(l<0?"pernaE":"pernaD",l*.11,.5,0);
      barra(calca,.07,[0,0,0],[l*.02,-.38,0],perna);cx("#2a1c12",.13,.09,.2,l*.02,-.38,.04,perna);
      const braco=piv(l<0?"bracoE":"bracoD",l*.2,.88,0);
      barra(cor,.055,[0,0,0],[l*.14,-.3,.05],braco);bola(pele,.065,l*.15,-.34,.06,false,braco);
    }
    if(o.saia)cil(cor,.17,.33,.55,0,.47,0);
    cil(cor,.2,.15,.44,0,.71,0).scale.z=.7;cx("#3a2414",.34,.07,.23,0,.52,0);
    bola(pele,.19,0,.17,0,false,cab);olhos(.07,.19,.175,"#1a1410",.032,cab);
    if(o.cabelo){const h=bola(o.cabelo,.205,0,.23,-.035,false,cab);h.scale.y=.85}
    if(o.barba)cone(o.barba,.13,.26,0,.01,.13,8,cab).rotation.x=Math.PI;
    if(o.capa)cx(o.capa,.4,.66,.04,0,.66,-.19).rotation.x=.14;
    if(o.coroa){cil("#f2c53d",.14,.13,.1,0,.38,0,10,cab);for(let i=0;i<5;i++)cone("#f2c53d",.035,.1,Math.sin(i*1.26)*.12,.47,Math.cos(i*1.26)*.12,5,cab)}
    if(o.elmo){cil("#b8bcc6",.14,.22,.16,0,.33,0,10,cab);cone("#a8322c",.05,.16,0,.48,0,8,cab)}
  };
  const arma=(x,c="#cfd3da")=>{const b=g.children.find(ch=>ch.userData.parte===(x>0?"bracoD":"bracoE"))||g;const oy=b===g?0:-.88,ox=b===g?0:-.2;barra("#6a4628",.025,[x+ox,.35+oy,.08],[x+ox,1.25+oy,.08],b);cone(c,.07,.2,x+ox,1.33+oy,.08,4,b)};
  const bicho=(c,comp,alt,gr)=>{bola(c,gr,0,alt,0).scale.z=comp;for(const x of[-1,1])for(const z of[-1,1]){const p=piv((z>0?"pataF":"pataT")+(x<0?"E":"D"),x*gr*.6,alt,z*gr*comp*.6);barra(c,gr*.28,[0,0,0],[x*gr*.05,.08-alt,z*gr*comp*.05],p)}};
  if(LIVRE(tipo)||["goblin","esqueleto","neve","gigante","dragao","lobo","gato","galinha"].includes(tipo))base(HEROIS.includes(tipo)?"#e0b23c":Object.hasOwn(NPC,tipo)?"#8a8f9a":"#7a1f1f");
  const OPC={aldeao:{cabelo:"#6a4020"},aldea:{saia:1,cabelo:"#a85a20"},ferreiro:{barba:"#2a1a10",calca:"#2a2a30"},taverneiro:{cabelo:"#4a2a14",barba:"#4a2a14"},mercador:{capa:"#a87a2a",cabelo:"#222222"},rei:{coroa:1,barba:"#d8d8d8",capa:"#6a1420"},rainha:{coroa:1,saia:1,cabelo:"#e0b040",capa:"#4a1a5a"},clerigo:{saia:1,cabelo:"#8a6a40"},crianca:{cabelo:"#c87a20"},anciao:{saia:1,barba:"#eeeeee",cabelo:"#cccccc"}};
  const pt=n=>g.children.find(ch=>ch.userData.parte===n)||g;
  if(OPC[tipo]){gente(OPC[tipo]);
    const bd=pt("bracoD");
    if(tipo==="ferreiro"){cx("#5a3a20",.25,.42,.03,0,.62,.16);barra("#6a4628",.03,[.16,-.48,.1],[.16,-.03,.1],bd);cx("#555a62",.24,.14,.14,.16,.02,.1,bd)}
    if(tipo==="taverneiro"){cx("#eeeade",.26,.4,.03,0,.6,.16);cil("#c98a2a",.08,.08,.16,.18,-.28,.1,10,bd)}
    if(tipo==="mercador")bola("#c9a060",.17,-.28,.6,-.2);
    if(tipo==="clerigo"){cx("#c9a23a",.05,.22,.02,0,.74,.16);cx("#c9a23a",.15,.05,.02,0,.78,.16)}
    if(tipo==="anciao")barra("#6a4628",.03,[.18,-.8,.1],[.16,.12,.1],bd);
    if(tipo==="crianca")g.children.slice(1).forEach(m=>{m.position.multiplyScalar(.72);m.scale.multiplyScalar(.72)});
  }else if(tipo==="guerreiro"){gente({elmo:1,capa:"#a8322c"});const bd=pt("bracoD"),be=pt("bracoE");cx("#dfe3ea",.07,.7,.03,.18,.04,.1,bd);cx("#c9a23a",.22,.05,.07,.18,-.3,.1,bd);cil("#b8bcc6",.23,.23,.06,-.16,-.22,.14,14,be).rotation.x=Math.PI/2;bola("#c9a23a",.07,-.16,-.22,.19,false,be)}
  else if(tipo==="guarda"){gente({elmo:1,calca:"#2a2a40"});arma(.38);cx("#c9a23a",.14,.16,.02,0,.75,.16)}
  else if(tipo==="mago"){gente({saia:1,barba:"#dddddd"});const cb=pt("cabeca"),bd=pt("bracoD");cil(cor,.3,.3,.04,0,.32,0,16,cb);cone(cor,.2,.48,0,.57,0,8,cb);barra("#6a4628",.028,[.18,-.78,.1],[.16,.42,.1],bd);bola("#8ae0ff",.1,.16,.5,.1,true,bd)}
  else if(tipo==="arqueiro"){gente({cabelo:"#5a3a1a",capa:"#24502f"});const cb=pt("cabeca"),bd=pt("bracoD");cone("#24502f",.22,.28,0,.41,-.03,8,cb);p(new THREE.TorusGeometry(.4,.025,5,16,Math.PI),"#8a5a30",.16,-.23,.08,false,bd).rotation.z=-Math.PI/2;barra("#eeeeee",.008,[.16,.17,.08],[.16,-.63,.08],bd);cil("#6a4628",.08,.08,.4,-.1,.85,-.24).rotation.z=.4}
  else if(tipo==="goblin"){gente({pele:"#7fae45",calca:"#4a3a20"});const cb=pt("cabeca");for(const l of[-1,1])cone("#7fae45",.07,.3,l*.3,.22,0,8,cb).rotation.z=-l*1.35;olhos(.07,.19,.18,"#ff3020",.032,cb);arma(.38,"#888888")}
  else if(tipo==="gigante"){gente({pele:"#c99a70",barba:"#5a3a1a",cabelo:"#5a3a1a"});const bd=pt("bracoD");barra("#6a4628",.09,[.2,-.38,.1],[.35,.47,.1],bd);bola("#5a3820",.17,.36,.52,.1,false,bd);}
  else if(tipo==="esqueleto"){const o="#ece6d4";
    for(const l of[-1,1]){
      const perna=piv(l<0?"pernaE":"pernaD",l*.1,.52,0);
      barra(o,.035,[0,0,0],[l*.05,-.22,.04],perna);barra(o,.03,[l*.05,-.22,.04],[l*.06,-.42,0],perna);cx(o,.1,.04,.18,l*.06,-.42,.05,perna);
      const braco=piv(l<0?"bracoE":"bracoD",l*.2,.9,0);
      barra(o,.028,[0,0,0],[l*.13,-.2,0],braco);barra(o,.025,[l*.13,-.2,0],[l*.16,-.4,.14],braco);bola(o,.05,l*.16,-.42,.15,false,braco);bola(o,.05,0,0,0,false,braco);
    }
    cx(o,.25,.09,.12,0,.54,0);barra(o,.03,[0,.55,-.03],[0,.98,-.03]);
    for(let i=0;i<4;i++){const r=p(new THREE.TorusGeometry(.17-i*.015,.02,5,14),o,0,.88-i*.08,0);r.rotation.x=Math.PI/2;r.scale.y=.65}
    const cb=piv("cabeca",0,.98,0);
    bola(o,.19,0,.18,0,false,cb);cx(o,.17,.09,.14,0,.02,.05,cb);olhos(.07,.19,.165,"#0a0a0a",.052,cb);cone("#0a0a0a",.022,.05,0,.11,.19,3,cb);arma(.38,"#8a8f96")}
  else if(tipo==="dragao"){bicho(cor,1.5,.5,.3);const cb=piv("cabeca",0,.6,.3);barra(cor,.13,[0,0,0],[0,.5,.25],cb);bola(cor,.18,0,.58,.3,false,cb);cx(cor,.2,.14,.28,0,.54,.5,cb);olhos(.09,.65,.44,"#ffd020",.032,cb);for(const l of[-1,1]){cone("#e8c070",.05,.25,l*.1,.78,.22,8,cb);const asa=piv(l<0?"asaE":"asaD",l*.2,.7,0);barra(cor,.035,[0,0,0],[l*.65,.55,-.2],asa);const a=cone("#7a1f1f",.4,.8,l*.4,.2,-.15,3,asa);a.rotation.z=-l*1.1;a.scale.z=.1}const cauda=piv("cauda",0,.45,-.4);barra(cor,.09,[0,0,0],[0,-.25,-.45],cauda);cone("#e8c070",.09,.2,0,-.25,-.52,4,cauda).rotation.x=-1.7}
  else if(tipo==="lobo"||tipo==="gato"){const L=tipo==="lobo",k=L?1:.72,y=.46*k;bicho(cor,1.65,y,.22*k);const hz=.4*k,hy=y+.22*k,cb=piv("cabeca",0,hy,hz);bola(cor,.18*k,0,0,0,false,cb);cx(cor,.12*k,.1*k,(L?.22:.08)*k,0,-.04*k,.2*k,cb);bola("#111111",.035*k,0,0,(L?.32:.25)*k,false,cb);olhos(.08*k,.05*k,.15*k,L?"#ffd020":"#2a7a2a",.028,cb);for(const l of[-1,1])cone(cor,.065*k,.17*k,l*.11*k,.2*k,0,4,cb);const cauda=piv("cauda",0,y+.03,-.33*k);barra(cor,.05*k,[0,0,0],[0,(L?.07:.47)*k,-.32*k],cauda)}
  else if(tipo==="galinha"){bola(cor,.23,0,.42,0).scale.z=1.2;const cb=piv("cabeca",0,.6,.14);bola(cor,.13,0,.1,.06,false,cb);cone("#f0a020",.05,.13,0,.09,.22,4,cb).rotation.x=Math.PI/2;for(let i=0;i<3;i++)bola("#d82a20",.045,0,.23-i*.015,.1-i*.06,false,cb);olhos(.07,.13,.16,"#111111",.022,cb);cone(cor,.13,.32,0,.58,-.3,5).rotation.x=-.8;for(const l of[-1,1]){const p=piv(l<0?"pernaE":"pernaD",l*.09,.25,0);barra("#f0a020",.022,[0,0,0],[0,-.16,0],p);const asa=piv(l<0?"asaE":"asaD",l*.18,.44,-.02);bola(cor,.12,0,0,0,false,asa).scale.set(.45,1,1.4)}}
  else if(tipo==="neve"){bola(cor,.32,0,.38,0);bola(cor,.23,0,.8,0);const cb=piv("cabeca",0,.98,0);bola(cor,.17,0,.14,0,false,cb);olhos(.06,.18,.16,"#1a1410",.032,cb);cone("#f07a1a",.035,.22,0,.12,.25,8,cb).rotation.x=Math.PI/2;cil("#222222",.2,.2,.03,0,.29,0,10,cb);cil("#222222",.12,.13,.2,0,.4,0,10,cb);cil("#c02a2a",.18,.19,.07,0,.97,0);for(const y of[.72,.82])bola("#222222",.03,0,y,.23);for(const l of[-1,1]){const b=piv(l<0?"bracoE":"bracoD",l*.2,.84,0);barra("#5a3a20",.022,[0,0,0],[l*.32,.18,0],b)}}
  else if(tipo==="castelo"){cx(cor,1.2,.6,1.2,0,.3,0);cx("#3a2414",.3,.38,.04,0,.19,.61);for(const x of[-.65,.65])for(const z of[-.65,.65]){cil(cor,.22,.25,1.15,x,.57,z);cone("#3a5a9a",.31,.45,x,1.37,z)}cx(cor,.55,.6,.55,0,.9,0);cone("#a8322c",.45,.55,0,1.47,0,4).rotation.y=Math.PI/4;barra("#444444",.015,[0,1.6,0],[0,2.05,0]);cx("#f2c53d",.25,.14,.02,.13,1.97,0);for(let i=-2;i<=2;i++)for(const z of[-.57,.57])cx(cor,.13,.13,.1,i*.22,.66,z)}
  else if(tipo==="casa"){cx(cor,1,.7,.8,0,.35,0);const t=cone("#9a3f2a",.82,.6,0,1,0,4);t.rotation.y=Math.PI/4;cx("#5a3820",.22,.4,.04,-.15,.2,.41);cx("#8ac8e8",.2,.2,.04,.25,.42,.41);cx("#7a4a3a",.15,.4,.15,.3,1.1,-.1);for(const x of[-.5,.5])cx("#6a4628",.06,.72,.06,x,.36,.4)}
  else if(tipo==="masmorra"){for(const[x,y,r]of[[-.55,.35,.42],[.55,.35,.42],[-.4,.8,.36],[.4,.8,.36],[0,1.05,.4],[0,.5,-.45],[-.75,.15,.25],[.75,.15,.25]])p(new THREE.DodecahedronGeometry(r,0),cor,x,y,0).rotation.set(x,y,r);const b=p(new THREE.CircleGeometry(.42,18),"#050505",0,.42,.1,true);b.scale.y=1.35;cx("#55524c",.7,.06,.25,0,.03,.45)}
  else if(tipo==="buraco"){cil("#050505",.75,.75,.02,0,.015,0,20).material=new THREE.MeshBasicMaterial({color:"#050505"});for(let i=0;i<14;i++)p(new THREE.DodecahedronGeometry(.13+(i%3)*.04,0),"#77756c",Math.cos(i*.45)*.8,.07,Math.sin(i*.45)*.8);for(let i=0;i<3;i++)cx("#3a3530",.5-i*.1,.04,.14,0,.04,.35-i*.22)}
  else if(tipo==="balao"){const b=bola(cor,.55,0,1.75,0);b.scale.y=1.15;cil("#f2c53d",.555,.555,.14,0,1.75,0,16);cone(cor,.35,.4,0,1.12,0,10).rotation.x=Math.PI;cil("#7a5230",.22,.18,.28,0,.4,0);for(const x of[-.15,.15])for(const z of[-.15,.15])barra("#333333",.01,[x,.52,z],[x*1.6,1.15,z*1.6])}
  else if(tipo==="cama"){cx("#6a4628",.75,.2,1.35,0,.2,0);cx("#eeeade",.68,.14,1.25,0,.35,0);cx(cor,.72,.1,.85,0,.43,.22);cx("#ffffff",.45,.12,.25,0,.47,-.42);cx("#5a3820",.8,.7,.1,0,.4,-.7);cx("#5a3820",.8,.35,.1,0,.22,.7)}
  else if(tipo==="pedrap"||tipo==="pedrag"){const r=tipo==="pedrag"?.75:.25;const m=p(new THREE.DodecahedronGeometry(r,0),cor,0,r*.6,0);m.scale.set(1.25,.75,1);m.rotation.y=.7;p(new THREE.DodecahedronGeometry(r*.5,0),"#9a9284",r*1.1,r*.25,r*.5)}
  else if(tipo==="parede"||tipo==="ruina"){const alt=tipo==="parede"?[5,5,5,5]:[4,2,3,1];alt.forEach((h,i)=>{for(let k=0;k<h;k++)cx(k%2?cor:"#76716a",.36,.2,.26,-.57+i*.38+(k%2)*.03,.1+k*.21,0)});if(tipo==="ruina")for(let i=0;i<5;i++)cx(cor,.18,.12,.14,-.5+i*.27,.06,.28+(i%2)*.15).rotation.y=i}
  else if(tipo==="porta"){for(const x of[-.38,.38])cx("#8a857c",.16,1.15,.22,x,.57,0);cx("#8a857c",.92,.18,.24,0,1.22,0);cx(cor,.6,1.1,.08,0,.55,0);bola("#f2c53d",.04,.18,.55,.07)}
  else if(tipo==="arvore"){cil("#4a2e18",.12,.18,.6,0,.3,0);for(let i=0;i<3;i++)cone(cor,.6-i*.13,.6,0,.75+i*.36,0,9)}
  else if(tipo==="bau"){cx(cor,.7,.35,.45,0,.18,0);cil("#8a5a30",.22,.22,.7,0,.36,0).rotation.z=Math.PI/2;for(const x of[-.22,.22])cx("#c9a23a",.07,.5,.47,x,.27,0)}
  else if(tipo==="barril"){cil(cor,.27,.27,.65,0,.33,0,12);for(const y of[.14,.52])cil("#333333",.285,.285,.06,0,y,0,12)}
  else if(tipo==="mesinha"){cx(cor,.9,.08,.55,0,.55,0);for(const x of[-.38,.38])for(const z of[-.2,.2])barra("#6a4628",.035,[x,0,z],[x,.52,z]);cx(cor,.8,.06,.2,0,.3,.5);for(const x of[-.3,.3])cx("#6a4628",.07,.28,.15,x,.14,.5);cil("#c98a2a",.07,.07,.14,.15,.66,0)}
  else if(tipo==="fogueira"){for(let i=0;i<8;i++)p(new THREE.DodecahedronGeometry(.11,0),"#77756c",Math.cos(i*.785)*.4,.07,Math.sin(i*.785)*.4);for(let i=0;i<3;i++)barra("#5a3820",.05,[Math.cos(i*2.1)*.3,.06,Math.sin(i*2.1)*.3],[0,.22,0]);cone(cor,.2,.55,0,.4,0).material=new THREE.MeshBasicMaterial({color:cor});cone("#ffd83a",.11,.35,0,.32,.1).material=new THREE.MeshBasicMaterial({color:"#ffd83a"})}
  else if(tipo==="ponte"){for(let i=0;i<7;i++){const u=i/6*2-1;cx(cor,.22,.07,.7,u*.7,.32-u*u*.25,0)}for(const z of[-.35,.35]){for(const x of[-.7,0,.7])barra("#5a3820",.03,[x,0,z],[x,x?.4:.65,z]);barra("#5a3820",.025,[-.7,.4,z],[0,.65,z]);barra("#5a3820",.025,[0,.65,z],[.7,.4,z])}}
  else EXTRA[tipo]?.({p,cx,cil,bola,cone,barra,olhos,base,gente,arma,bicho,piv});
  if(tipo==="gigante")g.scale.setScalar(1.9);return g;
}
const ESCALA={castelo:10,torre:3.5,igreja:3.5,casa:3,cabana:3,sobrado:3,cpedra:3,taverna:3,celeiro:3,cneve:3,masmorra:2.6,balao:3.5,pinheiro:3,pinneve:3,carvalho:3,outono:3,cerejeira:3,macieira:2.6,seca:2.8,palmeira:3,arvore:3,ponte:2.5,parede:2,ruina:2,porta:1.7,pedrag:2.5,dragao:3,golem:1.8,ogro:1.5,gigante:1.35,cavalo:1.3,vaca:1.3,urso:1.3,poco:1.3,pocot:1.5,feira:1.8,carroca:1.5,poste:1.8,mpedra:1.3,feno:1.2};
for(const k in CAT)if(CAT[k]==="ruas e pisos")ESCALA[k]=1.6;
for(const k in CASAS)ESCALA[k]??=/^Tenda (pequena|de viaj)/.test(TIPOS[k][0].slice(3))?1.6:3;
const raizDe=k=>k.split("~")[0],tam=k=>mesa?.area&&ESCALA[raizDe(k)]||1,prontos={};
function modelo(tipo){
  const[k,ver]=tipo.split("~"),v=/_[gm]$/.test(k),base=v?k.slice(0,-2):k;
  let m=proto[base]||(proto[base]=boneco(base));
  if(ver)m=CASAS[base]&&ver!=="n"?proto[tipo]||(proto[tipo]=boneco(tipo)):prontos[tipo]||(prontos[tipo]=versao(m,ver));
  const o=m.clone();
  if(v){const l=k.endsWith("g")?1.45:.72;o.scale.x*=l;o.scale.z*=l}
  o.scale.multiplyScalar(tam(tipo));return o;
}
function colocar(m){
  const o=modelo(m.tipo);o.position.set(m.x,0,m.z);o.rotation.order="YXZ";o.rotation.y=virado(m);
  if(m.d){o.children.filter(c=>c.userData.base).forEach(c=>o.remove(c));o.rotation.x=-Math.PI/2;o.position.y=.2*tam(m.tipo)}
  return o;
}
const naArea=()=>!!mesa?.area,visiveis=()=>minis.filter(m=>!!m.a===naArea());
const virado=m=>m.r??Math.atan2(-m.x,-m.z);
const moldes=new Map(),andando=new Map(),animando=new Map(),vistos=new Set(),vistosAnim=new Set(),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),UM=new THREE.Vector3(1,1,1);
let assin="";
function animarPartes(o,fase,modo,amp=1){
  const s=Math.sin(fase),c=Math.cos(fase);
  o.traverse(ch=>{
    const pt=ch.userData?.parte;if(!pt)return;
    if(modo==="andar"){
      if(pt==="pernaE"||pt==="pataFE"||pt==="pataTD")ch.rotation.x=s*.65*amp;
      else if(pt==="pernaD"||pt==="pataFD"||pt==="pataTE")ch.rotation.x=-s*.65*amp;
      else if(pt==="bracoE")ch.rotation.x=-s*.55*amp;
      else if(pt==="bracoD")ch.rotation.x=s*.55*amp;
      else if(pt==="cabeca")ch.rotation.y=s*.15*amp;
      else if(pt==="asaE")ch.rotation.z=s*.5*amp;
      else if(pt==="asaD")ch.rotation.z=-s*.5*amp;
      else if(pt==="cauda")ch.rotation.y=s*.4*amp;
    }else{
      if(pt==="cabeca"){ch.rotation.y=Math.sin(fase*1.3)*.45*amp;ch.rotation.x=Math.sin(fase*2)*.18*amp}
      else if(pt==="bracoD"){ch.rotation.x=(-1.2+Math.sin(fase*2.5)*.65)*amp;ch.rotation.z=-.25*amp}
      else if(pt==="bracoE"){ch.rotation.x=Math.sin(fase*1.5)*.45*amp;ch.rotation.z=.2*amp}
      else if(pt==="pernaE"||pt==="pataFE"||pt==="pataTD")ch.rotation.x=s*.35*amp;
      else if(pt==="pernaD"||pt==="pataFD"||pt==="pataTE")ch.rotation.x=-s*.35*amp;
      else if(pt==="asaE")ch.rotation.z=(.35+Math.sin(fase*3)*.65)*amp;
      else if(pt==="asaD")ch.rotation.z=(-.35-Math.sin(fase*3)*.65)*amp;
      else if(pt==="cauda")ch.rotation.y=Math.sin(fase*2.5)*.65*amp;
    }
  });
}
