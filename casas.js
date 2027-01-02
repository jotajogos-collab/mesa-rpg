// Casas, tendas e ruínas
// casas: nome|largura|fundo|altura|parede|telhado|tipo de telhado|extras
const CASAS={casa:{w:1,d:.8,h:.7,c:"#d8c49a",r:"#9a3f2a",tp:"4"}};
for(const[k,w,h,c,r]of[["cabana",.9,.55,"#7a5230","#5a3a20"],["sobrado",1,1.3,"#e0cfa8","#8a3a2a"],["cpedra",1.1,.75,"#8a857c","#4a4a58"],["taverna",1.5,.9,"#b08850","#6a2a20"],["celeiro",1.4,.85,"#a83a2a","#d8d2c0"],["cneve",1,.7,"#8a6a4a","#eef4fa"],["igreja",.9,1.1,"#d8d4c8","#3a5a9a"],["torre",.8,1.8,"#9a958c","#a8322c"]])CASAS[k]={w,d:.85,h,c,r,tp:"2"};
function casaN(t,{w,d,h,c,r,tp,x}){
  const{p,cx,cil,cone,bola,barra}=t,X=new Set(x),y0=X.has("e")?.45:0,top=y0+h,red=tp==="c"||tp==="u",rh=.25+w*.2;
  const prisma=(cor,l,a,f,y)=>{const g=new THREE.CylinderGeometry(1,1,1,3);g.rotateY(-Math.PI/2);g.rotateZ(-Math.PI/2);g.scale(l,a/1.5,f/1.732);p(g,cor,0,y+a/3,0)};
  if(tp==="t"){cone(c,w*.62,h,0,h/2,0,10);cone(r,w*.33,h*.52,0,h*.76,0,10);cone("#241408",w*.18,h*.45,0,h*.22,w*.52,3);barra("#5a3820",.025,[0,h,0],[0,h+.35,0]);cx(r,.25,.13,.02,.13,h+.28,0);return}
  if(tp==="l"){prisma(c,d,h,w*1.2,0);cx("#241408",.02,.01,.01,0,0,0);cone("#241408",w*.2,h*.6,d/2+.01,h*.3,0,3);for(const s of[-1,1])barra("#5a3820",.03,[s*d/2,0,0],[s*d/2,h+.15,0]);return}
  if(X.has("e"))for(const a of[-1,1])for(const b of[-1,1])cil("#4a2e18",.05,.05,y0,a*w*.42,y0/2,b*d*.42,6);
  if(red)cil(c,w/2,w/2,h,0,y0+h/2,0,16);else cx(c,w,h,d,0,y0+h/2,0);
  const f=red?w/2:d/2;
  cx("#5a3820",.2,.36,.05,-w*.12,y0+.18,f);
  for(let y=y0+.38;y<top;y+=.6)for(const s of[-1,1]){cx("#f4ead8",.22,.22,.03,s*w*.31,y,red?f*.82:f);cx("#5ab0d8",.16,.16,.05,s*w*.31,y,red?f*.82:f)}
  if(X.has("t"))for(let y=y0+.08;y<top;y+=.15)for(const s of[-1,1]){barra("#5a3a20",.045,[-w*.56,y,s*d/2],[w*.56,y,s*d/2])}
  if(X.has("x")){for(const a of[-.5,0,.5])cx("#4a2e18",.06,h,.03,a*w,y0+h/2,d/2+.01);for(const y of[.03,.55,h-.03])cx("#4a2e18",w+.04,.06,.03,0,y0+y,d/2+.01);for(const s of[-1,1])barra("#4a2e18",.025,[s*w*.5,y0,d/2+.03],[0,y0+.55,d/2+.03])}
  if(tp==="2")prisma(r,w+.18,rh,d+.25,top);
  if(tp==="4"){const g=new THREE.ConeGeometry(.72,rh,4);g.rotateY(Math.PI/4);g.scale(w+.15,1,d+.15);p(g,r,0,top+rh/2,0)}
  if(tp==="p"){cx(r,w+.14,.1,d+.14,0,top+.05,0);cx(c,w*.55,.35,d*.6,-w*.18,top+.27,0)}
  if(tp==="b"){prisma(r,w,.22,d,top);cx(c,w+.04,.28,.08,0,top+.14,d/2);cx("#ffffff",w+.1,.06,.12,0,top,d/2);cx("#ffffff",w*.5,.07,.1,0,top+.3,d/2);cone(c,.14,.16,0,top+.41,d/2,4)}
  if(tp==="c")cone(r,w*.72,.45+w*.25,0,top+(.45+w*.25)/2,0,16);
  if(tp==="u"){const m=bola(r,w/2+.03,0,top,0);m.scale.y=.8}
  if(tp==="g")for(let y=y0+Math.min(h,.65),i=0;y<=top+.01;y+=.45,i++){const g=new THREE.ConeGeometry(.8-i*.07,.28,4);g.rotateY(Math.PI/4);g.scale(w+.25,1,d+.25);p(g,r,0,y+.12,0)}
  if(X.has("a")){cx("#8a6a48",w+.1,.07,.42,0,y0+.03,d/2+.2);cx(r,w+.2,.05,.52,0,y0+Math.min(h,.65),d/2+.2).rotation.x=.2;for(const a of[-.5,-.17,.17,.5])cil("#6a4628",.028,.028,Math.min(h,.65),a*w,y0+Math.min(h,.65)/2,d/2+.38,6)}
  if(X.has("o"))for(const a of[-.44,-.22,.22,.44])cil("#f4f0e4",.06,.07,h,a*w,y0+h/2,f+.16,10);
  if(X.has("v")){cx("#6a4628",w*.9,.05,.24,0,y0+h*.52,f+.1);cx("#6a4628",w*.9,.04,.03,0,y0+h*.52+.2,f+.21);for(let a=-2;a<=2;a++)cx("#6a4628",.025,.2,.025,a*w*.22,y0+h*.52+.1,f+.21)}
  if(X.has("h"))cx("#7a4a3a",.15,.55,.15,w*.28,top+rh*.55,-d*.15);
  if(X.has("w")){cil(c,.24,.26,h+.6,w*.55,(h+.6)/2,-d*.3,10);cone(r,.34,.55,w*.55,h+.87,-d*.3,10)}
}
// casa destruída (q=0) ou queimada (q=1): paredes quebradas, telhado caído, vigas e entulho
function ruinaCasa(t,{w,d,h,c,r,tp},q){
  const{p,cx,cil,barra,bola}=t,tom=v=>"#"+new THREE.Color(v).lerp(new THREE.Color("#120e0c"),q?.78:.22).getHexString();
  let n=Math.round(w*37+h*53);const az=()=>(n=(n*73+41)%997)/997;
  cil(q?"#17120f":"#6a5a48",w*.72,w*.75,.02,0,.01,0,14);
  if("tl".includes(tp)){for(let i=0;i<4;i++){const a=i*1.57+.6,X=Math.cos(a)*w*.45,Z=Math.sin(a)*d*.45;barra(tom("#5a3820"),.03,[X,0,Z],[X*az(),h*(.3+az()*.7),Z*az()])}for(let i=0;i<7;i++){const m=cx(tom(i%2?c:r),w*(.2+az()*.3),.03,d*(.2+az()*.3),(az()-.5)*w,.05+az()*.15,(az()-.5)*d);m.rotation.set((az()-.5)*.9,az()*3,(az()-.5)*.9)}}
  else{
    for(const[lado,L,fx,fz,gira]of[[0,w,0,d/2,0],[1,w,0,-d/2,0],[2,d,w/2,0,1],[3,d,-w/2,0,1]]){
      const m=7,l=L/m;
      for(let i=0;i<m;i++){
        if(!lado&&(i===2||i===3))continue;
        const alt=h*(i===0||i===m-1?.65+az()*.35:.12+az()*(q?.7:.5)),u=-L/2+l*(i+.5),X=gira?fx:u,Z=gira?u:fz;
        cx(tom(c),gira?.1:l+.005,alt,gira?l+.005:.1,X,alt/2,Z);
        cx(tom(c),gira?.1:l*.45,.09,gira?l*.45:.1,X+(gira?0:l*(az()-.5)),alt+.04,Z+(gira?l*(az()-.5):0));
      }
    }
    for(let i=0;i<3;i++){const m=cx(tom(r),w*(.3+az()*.25),.05,d*(.35+az()*.2),(az()-.5)*w*.6,.15+az()*h*.3,(az()-.5)*d*.6);m.rotation.set((az()-.5)*1.2,az()*.8,(az()-.5)*1.2)}
    for(let i=0;i<5;i++)barra(tom("#6a4628"),.035,[(az()-.5)*w,.03,(az()-.5)*d],[(az()-.5)*w,h*(.35+az()*.75),i%2?d/2:-d/2]);
  }
  for(let i=0;i<22;i++){const a=az()*6.28,k=.3+az()*.5;p(new THREE.DodecahedronGeometry(.04+az()*.07,0),tom(i%3?c:r),Math.cos(a)*w*k,.06,Math.sin(a)*(d*k+.1))}
  if(q)for(let i=0;i<9;i++)bola(i%2?"#ff6a10":"#ffb020",.025,(az()-.5)*w,.07,(az()-.5)*d,true);
}
const NOVAS=`Cabana de toras|1|.9|.6|#7a5230|#4a3018|2|th
Chalé de madeira|1|.9|.9|#9a6a3a|#5a2a1a|2|tav
Rancho de madeira|1.5|.9|.55|#8a5a30|#6a4a2a|2|ta
Cabana de caçador|.8|.7|.5|#5a3a22|#3a4a2a|4|th
Casa na palafita|1|.9|.55|#a87a48|#b08a3a|4|ea
Casa de fazenda com alpendre|1.5|.9|.65|#f0e8d8|#a8482a|4|ah
Casa com alpendre azul|1.1|.8|.65|#6aa8d0|#a8482a|2|a
Casa nordestina amarela|.9|1|.75|#f2c230|#b0502a|b|
Casa nordestina rosa|.9|1|.75|#e87890|#b0502a|b|
Casa nordestina azul|.9|1|.75|#3a90c8|#b0502a|b|
Casa nordestina verde|.9|1|.75|#4aa870|#b0502a|b|
Sobrado colonial|1|.9|1.4|#e88a40|#a0442a|b|v
Casa de taipa|1|.8|.6|#b07a50|#b89a48|2|
Casa de sertanejo|1.2|.9|.6|#e8dcc0|#b0502a|2|a
Casa de pescador|.9|.8|.55|#58b0b8|#b89a48|4|a
Casarão colonial|2|1.2|1.3|#f4ead0|#a8482a|4|ov
Casarão de fazenda|2.2|1.1|.9|#e8c878|#9a3a22|4|ah
Casarão assombrado|1.6|1.1|1.4|#5a5660|#2a2430|2|whv
Mansão com colunas|2|1.2|1.3|#f8f6f0|#5a6a7a|4|o
Solar com torre|1.5|1|1|#c8b090|#6a3a5a|4|w
Casa enxaimel|1.1|.9|1.1|#efe6d0|#6a3a28|2|xh
Estalagem enxaimel|1.7|1|1.2|#e8d8b0|#3a4a5a|2|xav
Casa moderna|1.4|1|.9|#eeeeee|#444a52|p|v
Casa de adobe|1.1|1|.7|#c88a58|#a86a40|p|t
Casa do deserto com cúpula|1.1|1.1|.65|#e0c090|#f0e0c0|u|
Casa mediterrânea|1|1|1|#f6f4ee|#2a6ac0|u|v
Casa japonesa|1.4|1|.65|#e8e0d0|#33333c|g|a
Pagode|1|1|1.5|#a82a22|#2a4a3a|g|o
Oca indígena|1.5|1.2|.8|#a8884a|#8a6a30|u|
Casa redonda de palha|1|1|.6|#b89868|#c8a040|c|
Casa de mago|.8|.8|1.4|#6a5a8a|#3a2a6a|c|h
Iglu|1.1|1.1|.65|#e8f4ff|#d0e8fa|u|
Casa de anão|1.2|1|.45|#7a756c|#4a6a3a|u|h
Tenda pequena|.8|.8|.7|#d8c8a0|#8a2a2a|t|
Tenda de viajante|.9|1.1|.65|#8a7a5a|#5a4a30|l|
Tenda militar|1.3|1.5|.9|#5a6a3a|#3a4426|l|
Tenda grande|1.8|1.8|1.3|#e8e0c8|#a82a2a|t|
Tenda de circo|2.2|2.2|1.6|#c8302a|#f4f0e0|t|
Tenda do deserto|1.9|1.3|.75|#3a2a24|#a8482a|4|to
Tenda cigana|1.3|1.3|1.1|#7a2a7a|#e8b030|t|`.split("\n");
NOVAS.forEach((l,i)=>{const[nome,w,d,h,c,r,tp,x]=l.split("|"),id="lar"+i,o=CASAS[id]={w:+w,d:+d,h:+h,c,r,tp,x};novo(id,"🏠 "+nome,c,"construções",t=>casaN(t,o),1.6)});
for(const k in CASAS){EXTRA[k+"~d"]=t=>ruinaCasa(t,CASAS[k],0);EXTRA[k+"~q"]=t=>ruinaCasa(t,CASAS[k],1)}
