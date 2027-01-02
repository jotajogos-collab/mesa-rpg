// Fundos, salas, biomas e texturas
function textura(nome){
  const c=document.createElement("canvas");c.width=c.height=600;const g=c.getContext("2d");
  const al=m=>Math.random()*m,ret=(cor,a,b,w,h)=>{g.fillStyle=cor;g.fillRect(a,b,w,h)};
  ret({preto:"#0d0b10",pedra:"#26262b",madeira:"#3a2416",grama:"#1f3d1c",estrelas:"#070b1f",perg:"#c9b48a"}[nome],0,0,600,600);
  if(nome==="pedra")for(let y=0;y<600;y+=50)for(let a=y%100?-40:0;a<600;a+=80)ret(`hsl(240 6% ${22+al(12)}%)`,a+2,y+2,76,46);
  if(nome==="madeira")for(let a=0;a<600;a+=60){ret(`hsl(24 45% ${17+al(9)}%)`,a,0,58,600);for(let i=0;i<30;i++)ret("#0003",a+al(56),al(600),1,al(90))}
  if(nome==="grama")for(let i=0;i<5000;i++)ret(`hsl(${90+al(40)} 45% ${16+al(22)}%)`,al(600),al(600),2,3+al(8));
  if(nome==="estrelas")for(let i=0;i<350;i++)ret(`rgba(255,255,255,${al(1)})`,al(600),al(600),1+al(2),1+al(2));
  if(nome==="perg")for(let i=0;i<2500;i++)ret("#6b4a1f14",al(600),al(600),al(14),al(14));
  if(nome!=="estrelas")for(let i=0;i<140;i++){g.fillStyle=nome==="grama"&&i%4===0?"#6b4a2440":i%2?"#0000001c":"#ffffff0d";g.beginPath();g.arc(40+al(520),40+al(520),6+al(34),0,7);g.fill()}
  return c;
}
const R3=new THREE.WebGLRenderer({canvas:$("g"),antialias:true});
const cena=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.3,900),V=(a,b,c)=>new THREE.Vector3(a,b,c);
const amb3=new THREE.HemisphereLight(0xffffff,0x332a40,.8),sol=new THREE.DirectionalLight(0xffffff,.8),chama=new THREE.PointLight(0xff6a00,0,20);
sol.position.set(4,10,3);chama.position.set(0,2,0);cena.add(amb3,sol,chama);
let giroCam=Math.PI/2,alt=.45,dist=18;
const std=o=>new THREE.MeshStandardMaterial(o);
const fundos={};
function panorama(camadas,haze,y0,h){
  const W=2048,H=512,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  camadas.forEach(([cor,base,amp,tipo],n)=>{
    const y=u=>{const a=u/W*6.2832;return H*base-amp*H*(Math.abs(Math.sin(a*(3+n)+n*2))*.6+Math.abs(Math.sin(a*(8+n*3)+n))*.3+Math.sin(a*23+n*5)*.06)};
    g.fillStyle=cor;g.beginPath();g.moveTo(0,H);for(let u=0;u<=W;u+=8)g.lineTo(u,y(u));g.lineTo(W,H);g.fill();
    if(tipo)for(let u=6;u<W-6;u+=9){const t=12+(u*7%17),b=y(u)+6;g.beginPath();g.moveTo(u-6,b);g.lineTo(u,b-t);g.lineTo(u+6,b);g.fill()}
    g.globalCompositeOperation="source-atop";
    for(let i=0;i<700;i++){const u=Math.random()*W,v=y(u)+Math.random()*60;g.fillStyle=i%2?"#ffffff12":"#00000016";g.beginPath();g.moveTo(u,v);g.lineTo(u+5+Math.random()*9,v+18+Math.random()*34);g.lineTo(u-5,v+22);g.fill()}
    if(!n){g.fillStyle="#ffffff70";g.fillRect(0,0,W,H*(base-amp*.62))}
    g.globalCompositeOperation="source-over";
  });
  const d=g.createLinearGradient(0,H*.8,0,H);d.addColorStop(0,haze+"00");d.addColorStop(1,haze);g.fillStyle=d;g.fillRect(0,H*.8,W,H*.2);
  const m=new THREE.Mesh(new THREE.CylinderGeometry(95,95,h,64,1,true),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.BackSide,transparent:true,fog:false}));
  m.position.y=y0+h/2;return m;
}
const HORIZONTE={
  grama:["#b9d6e6",[["#9dbbd0",.62,.34],["#7a9fae",.74,.22],["#4f7d68",.85,.12,1],["#2f5c3a",.93,.07,1]]],
  floresta:["#1d3a2c",[["#24463c",.55,.28],["#1b3a2c",.68,.14,1],["#143022",.8,.12,1],["#0e2418",.92,.1,1]]],
  lago:["#c4e0f2",[["#a9c4dc",.66,.38],["#7d9fbd",.78,.24],["#4f7f74",.89,.08,1],["#376a48",.95,.04,1]]],
  estrelas:["#111c36",[["#1c2850",.66,.36],["#15203f",.77,.22],["#0f1b2c",.87,.1,1],["#0a1418",.94,.06,1]]],
  pe:["#e9c9a8",[["#c3a9b8",.55,.42],["#9786a6",.7,.32],["#66708a",.82,.2],["#46604f",.93,.08,1]]],
  topo:["#f3dcc0",[["#c9b2c4",.62,.3],["#9d91b4",.72,.28],["#72789c",.84,.22]]]
};
function cenario(nome){
  const raiz=new THREE.Group(),lados=[],M=new Map();
  const mat=(c,luz)=>{const k=c+!!luz;if(!M.has(k))M.set(k,luz?new THREE.MeshBasicMaterial({color:c}):std({color:c,flatShading:true,roughness:.9}));return M.get(k)};
  const poe=(p,g,c,x,y,z,luz)=>{const m=new THREE.Mesh(g,mat(c,luz));m.position.set(x,y,z);p.add(m);return m};
  const cx=(p,c,w,h,d,x,y,z,l)=>poe(p,new THREE.BoxGeometry(w,h,d),c,x,y,z,l);
  const cil=(p,c,r1,r2,h,x,y,z,n=10,l)=>poe(p,new THREE.CylinderGeometry(r1,r2,h,n),c,x,y,z,l);
  const bola=(p,c,r,x,y,z,l)=>poe(p,new THREE.SphereGeometry(r,8,6),c,x,y,z,l);
  const grupo=(p,x,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);return g};
  const barril=(p,x,z)=>{cil(p,"#7a4a26",.6,.6,1.4,x,-1.8,z);for(const y of[-2.25,-1.35])cil(p,"#333",.63,.63,.1,x,y,z)};
  const vela=(p,x,y,z)=>{cil(p,"#eee2c0",.08,.08,.4,x,y,z);bola(p,"#ffb02e",.1,x,y+.3,z,true)};
  const bau=(p,x,z)=>{cx(p,"#6b3f1d",1.6,.8,1,x,-2.1,z);cx(p,"#8a5428",1.7,.3,1.1,x,-1.55,z);cx(p,"#e0b23c",.25,.35,.1,x,-1.8,z+.55)};
  const estante=(p,x,z)=>{cx(p,"#3b2414",3,3.6,.3,x,-.7,z);for(let a=0;a<4;a++){const y=-2.3+a*.85;cx(p,"#5a3a20",3,.1,.8,x,y,z+.3);for(let i=0;i<11;i++){const h=.4+((i*7+a*3)%4)*.08;cx(p,["#8e2f3c","#2f5d8e","#3d7a4a","#b08a2e","#6a3d8a"][(i+a*2)%5],.2,h,.5,x-1.25+i*.25,y+.05+h/2,z+.35)}}};
  const quadroP=(p,x,y,z,c)=>{cx(p,"#c9a23a",2,1.5,.1,x,y,z);cx(p,c,1.75,1.25,.12,x,y,z+.02);const m=poe(p,new THREE.ConeGeometry(.55,.7,4),"#e8e0cc",x-.2,y-.2,z+.1);m.scale.z=.15;bola(p,"#ffd76a",.16,x+.5,y+.3,z+.1,true)};
  const estandarte=(p,x,z,c)=>{cil(p,"#222",.06,.06,1.6,x,1.8,z+.1).rotation.z=Math.PI/2;cx(p,c,1.3,2.4,.05,x,.55,z+.1);bola(p,"#e0b23c",.28,x,.8,z+.12).scale.z=.3};
  const tocha=(p,x,z)=>{cil(p,"#3a2716",.1,.06,.9,x,.4,z+.25);const f=poe(p,new THREE.ConeGeometry(.22,.6,6),"#ff8a1a",x,1.15,z+.25,true);bola(p,"#ffd23a",.13,x,1,z+.25,true)};
  const arvore=(p,x,z,s,t=1)=>{if(["grama","estrelas","floresta"].includes(nome))sombra(raiz,x,z,2.6*s);const g=grupo(p,x,z,x*7+z);g.scale.setScalar(s);g.position.y=2.5*(s-1);cil(g,"#4a2e18",.45*t,.7*t,2.8,0,-1.1,0);for(let i=0;i<4;i++)poe(g,new THREE.ConeGeometry(2.1-i*.4,1.8,9),["#1c5228","#23612f","#2b7036","#347f3e"][i],0,.5+i*.95,0);return g};
  const pedra=(p,x,z,r,k=0)=>{const g=new THREE.DodecahedronGeometry(r,0),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i),v=a.getY(i),w=a.getZ(i),f=1+.3*Math.sin(u*9/r+v*5/r+w*7/r+k*3);a.setXYZ(i,u*f,v*f,w*f)}if(p===raiz&&nome!=="topo")sombra(raiz,x,z,r*1.8,-2.46);const m=poe(p,g,["#77756c","#8d8a80","#63655f","#9a9284"][k%4],x,-2.5+r*.25,z);m.scale.set(1+(k%3)*.3,.45+(k%4)*.14,1+(k%2)*.35);m.rotation.set((k%3)*.15,k*1.7,(k%5)*.1);return m};
  const fogueira=(p,x,z)=>{for(let i=0;i<8;i++)pedra(p,x+Math.cos(i*.785)*.85,z+Math.sin(i*.785)*.85,.24+(i%3)*.05,i);for(let i=0;i<3;i++){const t=cil(p,"#5a3820",.12,.12,1.3,x,-2.3,z);t.rotation.z=Math.PI/2;t.rotation.y=i}poe(p,new THREE.ConeGeometry(.45,1.1,7),"#ff7a18",x,-1.7,z,true);poe(p,new THREE.ConeGeometry(.22,.7,6),"#ffd23a",x+.1,-1.8,z+.15,true)};
  const piso=new THREE.CanvasTexture(textura({preto:"madeira",estrelas:"grama",lago:"grama",floresta:"grama",medieval:"madeira",moderno:"madeira",escura:"madeira",pe:"pedra",topo:"pedra"}[nome]||nome));
  piso.wrapS=piso.wrapT=THREE.RepeatWrapping;
  const vazio=nome==="branco"||nome==="breu",fora=vazio||["grama","estrelas","lago","floresta","pe","topo"].includes(nome),lado=fora?190:32.4;piso.repeat.set(lado/8,lado/8);
  const ch=new THREE.Mesh(fora&&!vazio?new THREE.CircleGeometry(95,64):new THREE.PlaneGeometry(lado,lado),std({map:piso}));ch.rotation.x=-Math.PI/2;ch.position.y=-2.5;if(nome==="estrelas")ch.material.color.set("#667799");if(nome==="perg")ch.material.color.set("#8a7a60");if(nome==="floresta")ch.material.color.set("#8a9a70");if(!vazio&&nome!=="topo")raiz.add(ch);
  if(!vazio&&nome!=="lago"){sombra(raiz,0,0,8.5,-2.4);raiz.children.at(-1).name="sombraMesa"}
  const tapete=(c1,c2)=>{cil(raiz,c1,7.4,7.4,.04,0,-2.47,0,40);cil(raiz,c2,6.7,6.7,.04,0,-2.45,0,40)};
  if(!fora){
    const cor={preto:"#2b2340",pedra:"#45454e",madeira:"#6a4428",perg:"#8a6a45",medieval:"#6e6257",moderno:"#cfd3da",escura:"#141218",pe:"#55505a",topo:"#55505a"}[nome];
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2,g=grupo(raiz,-Math.sin(a)*15,-Math.cos(a)*15,a);g.scale.setScalar(1.5);g.position.y=1.25;
      cx(g,cor,21.4,nome==="topo"?11:7,.2,0,nome==="topo"?-1:1,-.15);cx(g,cor,21.4,2.8,.2,0,5.85,-.15);cx(g,"#1c120b",21,.5,.3,0,-2.4,0);
      if(nome==="preto"){
        if(i%2){quadroP(g,-5,.8,0,"#2f5d8e");quadroP(g,0,1.2,0,"#8e2f3c");quadroP(g,5,.8,0,"#3d7a4a");cx(g,"#5b2b4a",5,.9,1.6,0,-1.9,1);cx(g,"#6e355a",5,1.4,.5,0,-1.2,.35);for(const x of[-2.6,2.6])cx(g,"#6e355a",.5,1.3,1.6,x,-1.7,1);cx(g,"#e0b23c",1,.8,.3,-1.3,-1.1,.8);cx(g,"#3d8a8a",1,.8,.3,1.3,-1.1,.8)}
        else{estante(g,-4,.2);estante(g,4,.2);quadroP(g,0,1.1,0,"#4a2f6a");cx(g,"#5a3a20",3,.15,1.2,0,-1.2,.7);for(const x of[-1.3,1.3])cx(g,"#3b2414",.2,1.2,1,x,-1.9,.7);bola(g,"#c58cff",.35,-.7,-.75,.7,true);vela(g,.8,-.9,.7)}
        for(let k=0;k<16;k++)bola(g,["#ffd76a","#ff6b8a","#6bd5ff"][k%3],.09,-7.5+k,2.6-Math.abs(Math.sin(k*.8))*.35,.1,true);
      }else if(nome==="pedra"){
        for(let y=0;y<6;y++)for(let k=0;k<10;k++)cx(g,["#55555f","#4b4b54","#606069"][(k+y)%3],1.85,.7,.12,-9+k*2+(y%2?.5:-.3),-1.9+y*.8,0);
        for(const x of[-8,-2.8,2.8,8]){cil(g,"#6a6a72",.55,.55,5.5,x,.2,.6);cx(g,"#777780",1.4,.4,1.4,x,-2.3,.6)}
        tocha(g,-5.4,0);tocha(g,5.4,0);
        if(i%2){cx(g,"#0b0b0d",3,3.4,.15,0,-.8,.1);for(let k=-3;k<=3;k++)cil(g,"#8a8a8a",.07,.07,3.4,k*.4,-.8,.25);for(const y of[-1.6,0])cx(g,"#8a8a8a",3,.12,.1,0,y,.3)}
        else{estandarte(g,0,0,i?"#2f4a8e":"#8e2f3c");bau(g,0,1.3);for(let k=0;k<20;k++)cil(g,"#f0c040",.18,.18,.06,1.3+(k%5)*.25,-2.45+(k%3)*.06,1.4+(k%4)*.25)}
        bola(g,"#e8e0cc",.3,-6.5,-2.2,1.5);for(const x of[-.11,.11])bola(g,"#111",.07,-6.5+x,-2.17,1.77);
      }else if(nome==="madeira"){
        for(const x of[-9,-3,3,9])cx(g,"#3b2414",.5,7,.35,x,1,0);cx(g,"#3b2414",20,.4,.4,0,2.4,0);
        if(i===0){cx(g,"#777068",4,3.2,.8,0,-.9,.3);cx(g,"#120a06",2.4,1.9,.2,0,-1.55,.72);fogueira(g,0,1);cx(g,"#4a2e18",4.6,.3,1.1,0,.8,.4);for(const x of[-1.5,1.5])vela(g,x,1.2,.6);quadroP(g,-6,.8,0,"#3d7a4a");barril(g,6,1.2);barril(g,7.3,1.4)}
        else if(i===2){cx(g,"#5a3a20",9,1.6,1,0,-1.7,2);cx(g,"#8a5a30",9.4,.2,1.3,0,-.85,2);for(let k=0;k<6;k++){const x=-3.5+k*1.4;cil(g,"#c9a23a",.22,.22,.5,x,-.5,2);cil(g,"#fff8e0",.23,.23,.12,x,-.2,2)}for(const y of[0,1.2]){cx(g,"#4a2e18",8,.12,.6,0,y,.3);for(let k=0;k<14;k++){const x=-3.6+k*.55;cil(g,["#3d7a4a","#8e2f3c","#b08a2e","#2f5d8e"][k%4],.16,.16,.6,x,y+.36,.3);cil(g,"#222",.05,.05,.25,x,y+.78,.3)}}}
        else{for(const[x,z]of[[-7,1],[-5.7,1],[-6.3,2.2]])barril(g,x,z);estandarte(g,0,0,"#2f6b3a");quadroP(g,-5,.9,0,"#8e2f3c");const s=grupo(g,5,1.6);cil(s,"#7a4a26",1.1,1.1,.15,0,-1.2,0,14);cil(s,"#3b2414",.15,.3,1.2,0,-1.9,0);vela(s,0,-.9,0);for(const x of[-1.5,1.5])cil(s,"#5a3a20",.45,.4,.9,x,-2.05,0)}
      }else if(nome==="medieval"){
        for(const x of[-9.5,-3.5,3.5,9.5])cx(g,"#3b2414",.6,7,.4,x,1,0);
        if(i===0){cx(g,"#4a2e18",5,.8,3.4,0,-2.1,1.8);cx(g,"#e8e0cc",4.7,.3,3.1,0,-1.55,1.8);cx(g,"#8e2f3c",4.8,.25,2.1,0,-1.35,2.3);cx(g,"#fff",1.6,.3,.7,-1,-1.3,.7);cx(g,"#fff",1.6,.3,.7,1,-1.3,.7);for(const x of[-2.6,2.6]){cil(g,"#3b2414",.14,.14,4.4,x,-.3,.3);cil(g,"#3b2414",.14,.14,3,x,-1,3.5)}cx(g,"#5b2b4a",5.6,.3,1.2,0,1.9,.6);for(const x of[-6,6]){cx(g,"#4a2e18",1.3,1.2,1.2,x,-1.9,.8);vela(g,x,-1.1,.8)}}
        else if(i===2){cx(g,"#222a4a",2.6,3,.1,0,.4,0,true);for(const x of[-1.4,0,1.4])cx(g,"#3b2414",.18,3.2,.2,x,.4,.1);cx(g,"#3b2414",3,.2,.3,0,.4,.1);for(const x of[-2.3,2.3])cx(g,"#8e2f3c",1.2,3.8,.2,x,.3,.25);bau(g,-6,1.2);barril(g,7,1.2);tocha(g,-4.5,0);tocha(g,4.5,0)}
        else{estandarte(g,-6,0,"#2f4a8e");estandarte(g,6,0,"#8e2f3c");cx(g,"#5a3a20",4,.2,1.6,0,-1.2,1);for(const x of[-1.8,1.8])cx(g,"#3b2414",.25,1.2,1.3,x,-1.9,1);vela(g,-1.3,-.9,1);cx(g,"#e2cfa0",1.2,.05,.9,.4,-1.07,1);for(const x of[-.5,.5]){const e=cx(g,"#c0c4cc",.18,3,.1,x*.8,1,.15);e.rotation.z=x;}quadroP(g,0,-.1,.1,"#3d7a4a")}
      }else if(nome==="moderno"){
        if(i===0){cx(g,"#8a5a30",5,.6,3.4,0,-2.2,1.8);cx(g,"#fff",4.8,.5,3.2,0,-1.7,1.8);cx(g,"#3d6ab0",4.9,.3,2.2,0,-1.4,2.3);cx(g,"#eee",1.5,.35,.7,-1.1,-1.35,.7);cx(g,"#eee",1.5,.35,.7,1.1,-1.35,.7);for(const x of[-2,0,2])quadroP(g,x,.9,0,"#d8704a")}
        else if(i===2){cx(g,"#bfe3ff",5,2.8,.1,0,.5,0,true);for(const x of[-2.5,0,2.5])cx(g,"#fff",.15,2.9,.2,x,.5,.1);for(const x of[-3.3,3.3])cx(g,"#4a7a8a",1.4,4,.2,x,.2,.25);cil(g,"#b5623a",.6,.45,.9,-7,-2.05,1);for(let k=0;k<6;k++)bola(g,"#2f7a3a",.55,-7+Math.sin(k*2)*.45,-1.2+k*.22,1+Math.cos(k*2)*.35);estante(g,6,.2)}
        else if(i===1){cx(g,"#eee",5,.2,1.8,0,-1.1,1.1);for(const x of[-2.3,2.3])cx(g,"#444",.15,1.3,1.5,x,-1.8,1.1);cx(g,"#111",2.6,1.5,.15,0,-.1,.8);cx(g,"#4ac8ff",2.35,1.25,.05,0,-.1,.9,true);cx(g,"#222",.3,.3,.2,0,-.95,.8);cx(g,"#333",1.6,.08,.6,0,-.96,1.6);cx(g,"#c0392b",1.3,.3,1.3,0,-1.7,3);cx(g,"#c0392b",1.3,1.6,.3,0,-.9,3.6);quadroP(g,-6,.8,0,"#2f5d8e")}
        else{for(const x of[-4,0,4]){cx(g,"#e8e4da",3.6,4.6,1,x,-.2,.4);cx(g,"#888",.1,1,.1,x+.4,-.2,.95)}for(const[x,c]of[[-7.5,"#e0b23c"],[7.5,"#2fa58a"]])bola(g,c,1,x,-2,1.5).scale.y=.6}
      }else if(nome==="escura"){
        for(const x of[-7,7]){vela(g,x,-1.6,.8);cx(g,"#1c1810",.9,.6,.9,x,-2.2,.8)}
        if(i===0){cx(g,"#050506",3,4.8,.1,0,-.1,0);for(const x of[-.35,.35])bola(g,"#ff3030",.07,x,.4,.1,true)}else quadroP(g,0,.8,0,"#1a1420")
      }else{
        if(i%2){estante(g,-6,.2);estante(g,-2.9,.2);estante(g,2.9,.2);estante(g,6,.2);cil(g,"#5a3a20",.06,.06,3,0,-1,.7).rotation.z=.25;vela(g,0,.6,.7)}
        else{cx(g,"#e2cfa0",8,3.8,.1,0,.3,0);for(let k=0;k<9;k++)bola(g,k<6?"#8aa05a":"#6a9ac0",.35+(k%3)*.2,-2.8+k*.7,.3+Math.sin(k*2)*.9,.02).scale.z=.15;for(let k=0;k<10;k++)cx(g,"#8e2f3c",.25,.08,.05,-2.5+k*.5,Math.sin(k*.7)*.7,.2);for(const y of[2.25,-1.65])cil(g,"#6b3f1d",.18,.18,8.6,0,y,.1).rotation.z=Math.PI/2;estante(g,-7,.2);estante(g,7,.2);const gl=bola(g,"#3a7ab0",.9,i?4.5:-4.5,-.9,1.6);bola(g,"#5a9a4a",.55,gl.position.x+.35,-.6,2);cil(g,"#c9a23a",.1,.5,.8,gl.position.x,-2.1,1.6);bau(g,i?-4:4,1.4)}
      }
    }
    if(nome==="preto")tapete("#c9a23a","#5b2b4a");
    if(nome==="madeira")tapete("#2a170d","#7a2c24");
    if(nome==="perg")tapete("#c9a23a","#1d2f5e");
    if(nome==="pedra")tapete("#24242a","#4a1c22");
    const teto=new THREE.Mesh(new THREE.PlaneGeometry(32.4,32.4),std({color:{preto:"#1d1830",pedra:"#2c2c33",madeira:"#4a2e1a",perg:"#5a4430",medieval:"#4a3826",moderno:"#e8e8ee",escura:"#0a090d",pe:"#34303a",topo:"#34303a"}[nome]}));teto.rotation.x=Math.PI/2;teto.position.y=11.7;raiz.add(teto);
    if(nome!=="moderno")for(const z of[-10,-5,0,5,10])cx(raiz,"#241608",30,.35,.5,0,11.5,z);
    cil(raiz,"#222",.05,.05,2,0,10.7,0);bola(raiz,nome==="escura"?"#8a5a20":"#ffe2a0",.5,0,9.6,0,true);if(nome!=="moderno")poe(raiz,new THREE.TorusGeometry(1.6,.12,6,20),"#3a2a14",0,9.6,0).rotation.x=Math.PI/2;
    if(nome==="medieval")tapete("#c9a23a","#2f4a5e");
    if(nome==="moderno")tapete("#8a93a8","#b8bfd0");
    if(nome!=="escura")for(const x of[-12,12])for(const z of[-12,12]){cil(raiz,"#2a2a2a",.12,.45,3.6,x,-.7,z);vela(raiz,x,1.3,z)}
  }else if(vazio){
  }else if(nome==="floresta"){
    for(let i=0;i<90;i++){const a=i*2.4,r=20+(i*7)%27,z=Math.sin(a)*r;if(z<6||r>29)arvore(raiz,Math.cos(a)*r,z,2.4+(i%5)*.4,1.7)}
    for(let i=0;i<30;i++){const a=i*1.3,r=6.5+(i*11)%30/10,x=Math.cos(a)*r,z=Math.sin(a)*r;cil(raiz,"#e8e0cc",.1,.13,.4,x,-2.3,z);poe(raiz,new THREE.ConeGeometry(.3,.25,8),i%3?"#c0392b":"#c98a3a",x,-2,z)}
    for(let i=0;i<6;i++){const a=i*1.05+.5;cil(raiz,"#6a4628",.7,.8,1.1,Math.cos(a)*7.2,-1.95,Math.sin(a)*7.2);cil(raiz,"#c9a070",.68,.68,.05,Math.cos(a)*7.2,-1.38,Math.sin(a)*7.2)}
    for(let i=0;i<40;i++)bola(raiz,"#d8ff6a",.05,Math.cos(i*2.1)*(6+i%7),-1+(i%9)*.5,Math.sin(i*2.1)*(6+i%7),true);
  }else if(nome==="lago"){
    cil(raiz,"#c9b080",58.5,58.5,.04,0,-2.48,-66,96).scale.x=1.6;cil(raiz,"#2f7ab0",57,57,.04,0,-2.45,-66,96).scale.x=1.6;
    for(let i=0;i<150;i++){const x=Math.sin(i*7.3)*55,z=-13-(i*37%80);cx(raiz,i%3?"#5a9fd0":"#bfe6ff",1+(i%4)*.7,.02,.1,x,-2.41,z)}
    for(let i=0;i<30;i++){const x=(i%2?1:-1)*(5+(i*5)%17),z=-12-(i*7)%13;cil(raiz,"#3d8a4a",.55,.55,.03,x,-2.39,z);if(!(i%5))bola(raiz,"#ffb0d0",.18,x,-2.25,z)}
    for(let k=0;k<11;k++)cx(raiz,k%2?"#8a5a30":"#7a4a26",2.4,.2,.7,0,-2.25,-8.2-k*.75);
    for(const z of[-8.5,-12,-15.5])for(const x of[-1.2,1.2])cil(raiz,"#3b2414",.15,.15,1.2,x,-2,z);
    for(const[x,z]of[[-7,-17],[-8.2,-19],[9,-24]]){bola(raiz,"#ffd83a",.45,x,-2.1,z);bola(raiz,"#ffd83a",.26,x+.35,-1.65,z);cx(raiz,"#ff8a1a",.28,.1,.16,x+.65,-1.67,z)}
    for(const[x,z,r]of[[-30,-48,7],[26,-62,10],[-6,-80,5]]){cil(raiz,"#4f7a45",r*.7,r,1.4,x,-2,z,14);for(let k=0;k<6;k++)arvore(raiz,x+Math.sin(k*2.4)*r*.5,z+Math.cos(k*2.4)*r*.4,.8+(k%3)*.3)}
    for(const[x,z]of[[13,-32],[-18,-27]]){cx(raiz,"#7a4a26",3,.6,1.2,x,-2.15,z);cil(raiz,"#3b2414",.07,.07,3.4,x,-.3,z);poe(raiz,new THREE.ConeGeometry(1.2,2.6,3),"#f4ecd8",x+.5,-.1,z).scale.z=.1}
    for(let i=0;i<60;i++){const x=(i%2?1:-1)*(5+(i*13)%34),z=-66+57*Math.sqrt(1-(x/91.2)**2);cil(raiz,"#4a7a2a",.05,.08,.8+(i%4)*.35,x,-2,z)}
    for(let i=0;i<60;i++){const a=i*2.4,r=18+(i*7)%24,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>-3&&(z<8||Math.abs(x)>22||r>30))arvore(raiz,x,z,1.8+(i%4)*.35,1.3)}
    for(let i=0;i<9;i++)pedra(raiz,(i%2?1:-1)*(6.5+i),-7+(i%3),.4+(i%4)*.25,i);
    fogueira(raiz,11,4);barril(raiz,-8.5,2);
  }else if(nome==="grama"){
    for(let i=0;i<70;i++){const a=i*2.4,r=21+(i*7)%28,z=Math.sin(a)*r;if(z<6||r>31)arvore(raiz,Math.cos(a)*r,z,1.9+(i%4)*.4,1.4)}
    for(let i=0;i<70;i++){const a=i*1.7,r=6.8+(i*13)%40/10;bola(raiz,["#ffe14a","#ff7ab0","#fff","#b58aff"][i%4],.11,Math.cos(a)*r,-2.35,Math.sin(a)*r)}
    for(const[x,z,r]of[[-11,3,1.5],[12,-2,1.1],[-3,-12,1.7],[9,8,.8],[-9,9,1.2],[15,-13,2.2]]){const k=Math.abs(x*3+z|0);pedra(raiz,x,z,r,k);pedra(raiz,x+r*1.3,z+r*.5,r*.45,k+1);pedra(raiz,x-r,z+r*.9,r*.25,k+2)}
    const t=grupo(raiz,-9,-7,.8);poe(t,new THREE.ConeGeometry(2.6,3.2,4),"#c8553d",0,-.9,0);poe(t,new THREE.ConeGeometry(.8,1.7,4),"#2a140e",0,-1.65,1.2);
    fogueira(raiz,10.5,-8);for(const x of[9,12]){cil(raiz,"#5a3820",.35,.35,2,x,-2.15,-6).rotation.z=Math.PI/2}
    bau(raiz,-8,3);barril(raiz,8,2.5);
  }else if(nome==="estrelas"){
    for(let i=0;i<500;i++){const a=i*2.4,y=8+(i*37%200)/3.5,r=110;bola(raiz,i%9?"#fff":"#9fc4ff",.12+(i%5)*.05,Math.cos(a)*r,y,Math.sin(a)*r,true)}
    bola(raiz,"#f4f0d0",5,-30,28,-92,true);
    for(let i=0;i<60;i++){const a=i*2.4,r=21+(i*7)%27,z=Math.sin(a)*r;if(z<6||r>30)arvore(raiz,Math.cos(a)*r,z,1.8+(i%4)*.4,1.4)}
    fogueira(raiz,-11,-7);fogueira(raiz,11,7);
    for(let i=0;i<8;i++)pedra(raiz,Math.cos(i*.9)*(12+i%3*2),Math.sin(i*.9)*(12+i%3*2),.35+(i%4)*.3,i);
    for(const[x,z,c,r]of[[6.5,-9,"#3b4a78",-.7],[-9,4,"#6a3d8a",2]]){const t=grupo(raiz,x,z,r);poe(t,new THREE.ConeGeometry(2.2,2.7,4),c,0,-1.15,0);bola(t,"#ffd76a",.25,0,-1.7,1.3,true)}
    for(let i=0;i<8;i++){const a=i*.785+.4,x=Math.cos(a)*7.8,z=Math.sin(a)*7.8;cil(raiz,"#3a2716",.07,.07,1.6,x,-1.7,z);bola(raiz,"#ffd76a",.22,x,-.8,z,true)}
    const l=cil(raiz,"#c9a23a",.3,.18,2,-4,-.9,-10.5);l.rotation.z=.9;cil(raiz,"#444",.06,.25,1.5,-4,-1.8,-10.5);
  }else{
    const sobe=nome==="pe",N=sobe?70:75,dy=sobe?.45:-.32,dz=sobe?.8:1.1,z0=sobe?-10:-10;
    for(let k=0;k<N;k++){
      const z=z0-k*dz,y=-2.5+dy*(k+1),alto=sobe?y+2.5:1.6,cy=y-alto/2;
      cx(raiz,k%2?"#b4aaa0":"#978d86",10,alto,dz,0,cy,z);cx(raiz,"#a8322c",2.8,.06,dz,0,y+.03,z);
      for(const x of[-5.6,5.6]){cx(raiz,"#6e6660",1.2,alto+.7,dz,x,cy+.35,z);if(!(k%7)){cil(raiz,"#8e2f22",.22,.26,2.6,x,y+1.6,z);cx(raiz,"#c9a23a",.9,.22,.9,x,y+3,z);bola(raiz,"#ffb640",.4,x,y+3.5,z,true)}}
    }
    const fim=-2.5+dy*N,zf=z0-N*dz,portal=(y,z)=>{for(const x of[-5,5])cil(raiz,"#a8322c",.5,.55,8,x,y+4,z);cx(raiz,"#a8322c",12,.7,.8,0,y+6.4,z);cx(raiz,"#2f5a4a",15,.9,2,0,y+8.3,z);cx(raiz,"#c9a23a",16,.3,2.4,0,y+8.9,z);cx(raiz,"#c9a23a",2.4,1.3,.3,0,y+7.3,z+.3)};
    portal(fim,zf);
    for(let i=0;i<14;i++){const lado=i%2?1:-1,k=(i>>1)*11,h=14+(i%5)*4,x=lado*(17+(i%3)*5),z=z0-k*dz,topoY=sobe?-2.5+dy*k+4:-4+dy*k;poe(raiz,new THREE.CylinderGeometry(2,8,h+30,7),["#6f7a72","#7d776f","#5f6e68"][i%3],x,topoY-(h+30)/2,z);arvore(raiz,x,z,.9).position.y+=topoY+2.5}
    if(sobe){
      for(const x of[-13,13])for(const z of[-6,6]){arvore(raiz,x*1.6,z,2,1.3)}
      tapete("#c9a23a","#7a2c24");for(const x of[-9,9]){cil(raiz,"#8a8580",.7,.9,1.6,x,-1.7,-9);bola(raiz,"#a09a92",.9,x,-.3,-9)}
    }else{
      cil(raiz,"#7d776f",12,18,32,0,-18.55,0,10);cil(raiz,"#a8a098",11.6,11.6,.06,0,-2.52,0,32);tapete("#c9a23a","#2f4a8e");
      for(let i=0;i<24;i++){const a=i*.2618;if(Math.sin(a)>-.85){cil(raiz,"#8e2f22",.16,.18,1.4,Math.cos(a)*11.2,-1.8,Math.sin(a)*11.2);bola(raiz,"#c9a23a",.22,Math.cos(a)*11.2,-.95,Math.sin(a)*11.2)}}
      const mar=cil(raiz,"#f2e6da",95,95,.1,0,-31,0,48);
      for(let i=0;i<45;i++){const a=i*2.4,r=24+(i*11)%55;bola(raiz,i%2?"#fff6ea":"#eadbd4",3+i%4,Math.cos(a)*r,-31,Math.sin(a)*r).scale.y=.4}
    }
  }
  const hz=fora&&!vazio?HORIZONTE[nome]:null;
  if(hz)raiz.add(nome==="topo"?panorama(hz[1],hz[0],-32,58):panorama(hz[1],hz[0],-2.5,nome==="pe"?52:40));
  juntarPecas(raiz,ch);
  return{raiz,lados,dentro:!fora,nevoa:hz?new THREE.Fog(hz[0],45,nome==="estrelas"?260:175):null,ceu:{branco:"#ffffff",breu:"#000000",lago:"#8ac4ee",floresta:"#355a4a",medieval:"#1a120a",moderno:"#202830",escura:"#000000",pe:"#8fb4dc",topo:"#86b0e0",preto:"#0b0812",pedra:"#08080a",madeira:"#140c07",grama:"#7fb6e0",estrelas:"#050a1e",perg:"#1a120a"}[nome]};
}
let fundoAtual;
const TEX={};
function detalhe(tipo){
  if(TEX[tipo])return TEX[tipo];
  const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d"),al=m=>Math.random()*m;
  const r=(cor,a,b,w,h)=>{g.fillStyle=cor;for(const i of[0,-256])for(const j of[0,-256])g.fillRect(a+i,b+j,w,h)};
  const cinza=(a,b)=>{const v=a+al(b)|0;return`rgb(${v},${v},${v})`};
  r("#e4e4e4",0,0,256,256);
  if(tipo==="madeira"){for(let i=0;i<90;i++)r(cinza(150,105),al(256),al(256),2+al(5),40+al(160));for(let i=0;i<6;i++)r("#666",al(256),al(256),7,13)}
  else if(tipo==="folha")for(let i=0;i<1100;i++)r(cinza(135,120),al(256),al(256),3+al(6),5+al(9));
  else if(tipo==="pedra"){for(let i=0;i<500;i++)r(cinza(165,90),al(256),al(256),4+al(22),4+al(16));for(let i=0;i<40;i++)r("#777",al(256),al(256),1+al(30),2)}
  else if(tipo==="agua")for(let i=0;i<350;i++)r(cinza(175,80),al(256),al(256),12+al(40),2+al(3));
  else for(let i=0;i<2600;i++)r(cinza(190,65),al(256),al(256),2,2);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return TEX[tipo]=t;
}
function tipoDe(cor){
  const h={};cor.getHSL(h);const a=h.h*360;
  if(h.l>.85)return"";
  if(a>185&&a<215&&h.s>.45&&h.l<.6)return"agua";
  if(h.s<.2)return"pedra";
  if(a>70&&a<165)return"folha";
  if(a>12&&a<45&&h.l<.45)return"madeira";
  return"grao";
}
function caixaUV(g,esc){
  const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));
    uv[i*2]=(b>=a&&b>=c?x:a>=c?z:x)*esc;uv[i*2+1]=(b>=a&&b>=c?z:y)*esc;
  }
  g.setAttribute("uv",new THREE.BufferAttribute(uv,2));
}
let texSombra;
function sombra(p,x,z,r,y=-2.47){
  if(!texSombra){const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d"),d=g.createRadialGradient(32,32,6,32,32,32);d.addColorStop(0,"#000a");d.addColorStop(1,"#0000");g.fillStyle=d;g.fillRect(0,0,64,64);texSombra=new THREE.CanvasTexture(c)}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:texSombra,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);p.add(m);
}
function juntarPecas(raiz,piso){
  raiz.updateMatrixWorld(true);
  const grupos=new Map(),velhas=[];
  raiz.traverse(m=>{
    if(!m.isMesh||m===piso||m.material.map||m.geometry.type==="PlaneGeometry")return;
    const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.computeVertexNormals();g.applyMatrix4(m.matrixWorld);
    const luz=!!m.material.isMeshBasicMaterial,k=m.material.color.getHexString()+luz;
    if(!grupos.has(k))grupos.set(k,{cor:m.material.color,luz,gs:[]});
    grupos.get(k).gs.push(g);velhas.push(m);
  });
  velhas.forEach(m=>{m.parent.remove(m);m.geometry.dispose()});
  for(const{cor,luz,gs}of grupos.values()){
    const g=new THREE.BufferGeometry();
    for(const nome of["position","normal"]){
      const v=new Float32Array(gs.reduce((t,a)=>t+a.attributes[nome].array.length,0));let i=0;
      for(const a of gs){v.set(a.attributes[nome].array,i);i+=a.attributes[nome].array.length}
      g.setAttribute(nome,new THREE.BufferAttribute(v,3));
    }
    const tipo=luz?"":tipoDe(cor);if(tipo)caixaUV(g,tipo==="agua"?.08:.45);
    raiz.add(new THREE.Mesh(g,new(luz?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)(tipo?{color:cor,map:detalhe(tipo)}:{color:cor})));
  }
}
const BIOMAS={planicie:["#5a9440","#8ab858","#9ccbee","#cfe4f0",0.1],floresta:["#2f5c30","#4a7a38","#8ab8c8","#b8d4c8",0.18],selva:["#24522a","#3f7a30","#7ab0a0","#a0c8b0",0.22],montanha:["#7a7a70","#a8a498","#8ab4e0","#c8d8e8",0.42],neve:["#e8f0f8","#c4d4e4","#b8d0e8","#e4eef6",0.3],tundra:["#9aa498","#d8e0e4","#a8b8c8","#d0d8e0",0.18],savana:["#c0a050","#8a7a30","#f0c888","#f4dcb0",0.12],deserto:["#dcb874","#c89c58","#a8d0f0","#f0deb8",0.2],canion:["#b0643a","#8a4424","#e8b890","#f0c8a0",0.4],pantano:["#3e4a2c","#22301c","#7a8a6a","#8a9a7a",0.14],caverna:["#4a444c","#2e2a32","#0c0a0e","#1c181f",0.7],praia:["#e4cc92","#c8ac74","#8ad0f4","#a8e0f0",0.03],mar:["#2a6a9a","#9ad0f0","#90c8f0","#c0e0f4",0.02],vulcao:["#2a2224","#e0521a","#4a1a14","#6a2a1a",0.45],noite:["#1e3a28","#2e5a38","#0b1028","#18203c",0.2],sombria:["#2c2830","#46384e","#241c30","#3a2c44",0.3],pedra:["#8a867e","#6a665e","#a8c4e0","#ccd8e4",0.08],liso:["#6a6a72","#74747c","#2a2a32","#3a3a42",0]};
const escurecer=(c,k)=>"#"+new THREE.Color(c).multiplyScalar(k).getHexString();
function bioma(id){
  const[chao,det,ceu,haze,amp]=BIOMAS[id]||BIOMAS.planicie,raiz=new THREE.Group();
  const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");g.fillStyle=chao;g.fillRect(0,0,256,256);
  const n=id==="liso"?0:id==="vulcao"?60:700;
  for(let i=0;i<n;i++){g.fillStyle=i%3?det+"90":"#00000018";g.fillRect(Math.random()*250,Math.random()*250,2+Math.random()*(id==="pedra"?30:6),id==="mar"?2:2+Math.random()*6)}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(32,32);t.anisotropy=4;
  const m=new THREE.Mesh(new THREE.CircleGeometry(95,64),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.y=-.06;raiz.add(m);
  m.scale.setScalar(1.46);
  if(amp){const pano=panorama([[escurecer(haze,.82),.8-amp*.4,amp],[escurecer(haze,.64),.85,amp*.5],[escurecer(chao,.75),.94,amp*.2]],haze,-.1,id==="caverna"?70:40);pano.scale.setScalar(1.46);raiz.add(pano)}
  return{raiz,lados:[],dentro:false,nevoa:new THREE.Fog(haze,id==="caverna"||id==="pantano"?50:130,id==="caverna"||id==="pantano"?180:330),ceu};
}
function trocarFundo(nome){
  if(fundoAtual)cena.remove(fundoAtual.raiz);
  fundoAtual=fundos[nome]||(fundos[nome]=nome.startsWith("b:")?bioma(nome.slice(2)):cenario(nome));
  cena.add(fundoAtual.raiz);delete fundos[nome];fundos[nome]=fundoAtual;
  for(const k of Object.keys(fundos).slice(0,-3)){fundos[k].raiz.traverse(o=>{o.geometry?.dispose();for(const m of[].concat(o.material||[])){m.map?.dispose();m.dispose()}});delete fundos[k]}
  if(nome==="pe")alt=.3;cena.background=new THREE.Color(fundoAtual.ceu);
}
let mesa3,chaveMesa="",chaveFundo="";
