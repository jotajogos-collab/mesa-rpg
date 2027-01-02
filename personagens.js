// Bonecos dos jogadores e a escolha deles
// bonecos dos jogadores: nome|roupa|detalhe|pele|cabelo|traços
const HEROI=`Paladino|#d9dde6|#d4a62a|#e0ac80|#e8c060|longo halo martelo escudo capa
Bárbaro|#6b4a2a|#c9b99a|#c68a5a|#3a1c0c|moicano barba machado robusto
Ladino|#2c2c34|#7a1f2a|#d9a070|#1a1a1a|curto capuz mascara adagas capa
Druida|#3f6b34|#a07840|#a8764e|#6a4a20|longo chifres cajado manto barba
Necromante|#231a30|#5fd08a|#cfd0c4|#e8e8e8|longo capuz orbe manto
Samurai|#8a1c1c|#1c1c22|#e0b088|#111111|coque elmo espada robusto
Ninja|#17171f|#b02a2a|#d9a070|#111111|curto faixa mascara adagas
Pirata|#7a2030|#d4a62a|#c89064|#2a1408|longo tricornio tapaolho barba rapieira
Viking|#4a5a6a|#b08a50|#e0ac80|#c8641c|longo chifres barba machado escudo capa
Cavaleiro Negro|#1c1c24|#a01c1c|#b89080|#111111|careca elmo espadona capa robusto
Elfo Lunar|#5a6ab0|#d8e0f0|#f0d0b0|#e8ecf4|longo orelhas tiara arco aljava
Anão Guardião|#7a4a20|#c0c4cc|#d89a70|#b0401c|curto barba elmo martelo escudo baixo robusto
Tiefling|#3a1c4a|#d4a62a|#c04a4a|#1a0c20|longo chifres cauda rapieira capa
Guerreiro Alado|#9aa8c0|#e8c040|#e8bc94|#f0d070|coque asas lanca escudo saia
Alquimista|#5a6a3a|#c87a2a|#e0ac80|#8a3a1a|curto oculos frasco mochila
Caçador de monstros|#4a3424|#8a8f9a|#b87c52|#1c1008|coque chapeu adagas capa aljava
Gladiador|#a8642a|#d8c090|#a06a44|#1a1008|moicano lanca escudo robusto
Mago do Gelo|#5ab0d8|#f0f8ff|#f0d8c8|#d8f0ff|longo pontudo cajado saia
Piromante|#c04a14|#ffd040|#c89064|#e02a10|moicano orbe manto
Inventor|#8a6a3a|#5ac0c0|#d9a070|#d8d8d8|curto oculos martelo mochila
Guardião do Sol|#e8b830|#fff4d0|#8a5a3a|#1a1008|coque halo espada capa saia
Assassino|#3a1420|#c0c4cc|#e0b090|#111111|longo capuz adagas mascara
Xamã|#7a5a3a|#30a090|#a8764e|#e0e0e0|longo faixa chifres cajado capa
Mosqueteiro|#1e3a7a|#e8e8f0|#e0ac80|#5a3418|longo chapeu rapieira capa
Faraó|#e8e0c8|#1c6aa0|#a06a44|#111111|careca nemes cajado saia
Vidente|#6a2a7a|#f0b030|#b87c52|#1c1008|longo turbante orbe saia
Draconato|#8a6a20|#d8c090|#3a8a5a|#2a5a3a|careca chifres focinho cauda espadona robusto
Felino Errante|#2a6a6a|#e8c060|#d89840|#7a4a18|careca gato focinho cauda adagas
Autômato|#8a8f98|#40e0ff|#a8864a|#5a5a62|careca antena lanterna escudo robusto
Bardo Estelar|#b02a6a|#40d0c0|#e0ac80|#7a3ab0|longo chapeu livro capa
Plebeu|#8a7a5a|#5a4a3a|#e0ac80|#5a3418|curto
Morador da cidade|#3a6a8a|#d8d8d8|#c89064|#1a1008|curto
Viajante|#6a5a3a|#3a6a4a|#a8764e|#2a1408|curto mochila capa
Jovem aventureiro|#c8503a|#f0d890|#f0c8a0|#c8641c|curto mochila
Idoso|#6a6a78|#c0a878|#e0b090|#e8e8e8|curto oculos bengala
Gordo alto|#7a3a5a|#e8c060|#e0ac80|#3a1c0c|curto gordo alto barba
Gordo baixo|#3a7a4a|#d8b060|#c89064|#1a1a1a|curto gordo baixo
Corcunda|#4a4436|#8a7a50|#d0a888|#5a5a52|longo corcunda bengala
Corcunda sineiro|#5a2a22|#c8a040|#c89878|#2a1c10|curto corcunda lanterna robusto
Mendigo|#6a5c48|#8a7050|#b88a68|#6a6058|longo barba magro trapos bengala
Pedinte magro|#55503f|#7a6a4a|#c8987a|#3a2a18|curto magro trapos
Magrelo|#d87a30|#3a4a7a|#f0c8a0|#a0501c|curto magro alto
Lorde das Sombras|#121018|#8a30d8|#8a8090|#050505|careca elmo chifres capa espadona trevas
Lorde das Chamas|#2a0c08|#ff5a10|#6a2a20|#ff8a20|moicano chifres capa machado trevas robusto
Lorde do Gelo Negro|#14222e|#60d8ff|#a8c0d0|#e0f0ff|longo coroa capa cajado trevas
Lorde Lich|#1c2418|#60ff80|#d8d8c0|#c0c0b0|careca coroa capuz orbe manto trevas magro
Lorde Vampiro|#1a0810|#c01028|#e8e0e0|#0a0a0a|longo capa rapieira trevas
Lorde do Abismo|#08080c|#d01818|#30242c|#000000|careca chifres asas cauda tridente trevas
Lorde da Peste|#2a2c14|#b0c030|#8a9a6a|#3a3a20|careca capuz mascara frasco manto trevas gordo
Lorde do Vazio|#0c0a20|#4050ff|#201c38|#101030|careca halo manto orbe trevas alto
Lorde das Feras|#2a1c10|#d8a030|#7a5a48|#1a0c04|longo chifres barba lanca capa trevas robusto
Lorde Mecânico|#22242a|#ff3020|#6a6a72|#222222|careca antena elmo martelo trevas robusto
Anjo|#f4f4ff|#ffd860|#f0d0b0|#ffe890|longo halo asas manto luz
Espírito solar|#ffe070|#ffffff|#fff0b0|#ffb020|longo halo orbe manto luz
Espírito lunar|#b8d8ff|#ffffff|#e0f0ff|#ffffff|longo tiara cajado manto luz
Ser de cristal|#90f0e0|#e0ffff|#c0fff4|#60d8ff|careca antena asas luz
Soldado|#5a6a4a|#c0c4cc|#c89064|#3a2414|curto elmo lanca escudo
Espadachim|#2a4a8a|#c0c4cc|#e0ac80|#1a1008|coque espada escudo
Lutador musculoso|#a83a2a|#e8c060|#c68a5a|#1a1008|careca musculoso faixa
Gigante de academia|#2a2a34|#30b0d0|#8a5a3a|#0a0a0a|curto musculoso alto
Cadeirante|#3a6aa0|#e8e8e8|#e0ac80|#3a1c0c|curto cadeira
Arquimago cadeirante|#4a2a7a|#f0c840|#c89064|#e0e0e0|longo cadeira pontudo cajado barba
Cavaleiro cadeirante|#8a2a2a|#d4a62a|#a8764e|#1a1008|curto cadeira elmo espada escudo
Caçador|#4a5a2a|#8a6a3a|#b87c52|#2a1408|curto chapeu arco aljava barba
Pescador|#3a7a8a|#d8c890|#c89064|#5a4a3a|curto chapeu lanca
Médico|#e8ecf0|#d02830|#e0ac80|#3a2414|curto oculos livro manto
Cozinheiro|#f4f4f4|#d0482a|#e0ac80|#5a3418|curto cozinha gordo
Minerador|#7a5a30|#f0c020|#b87c52|#1a1008|curto elmo machado lanterna
Lenhador|#a82a22|#2a1a10|#c89064|#8a3a1a|curto barba machado musculoso
Escriba|#5a4a6a|#c8a860|#e8c0a0|#2a1c10|coque oculos livro saia
Lobo|#4a4a58|#8a2a2a|#8a8a92|#555560|careca gato focinho cauda
Urso|#6a3a1a|#d8b060|#7a5030|#5a3820|careca urso focinho gordo alto
Raposa|#2a5a4a|#e8d8b0|#d8701c|#a04a10|careca gato focinho cauda magro
Coelho|#8a6ab0|#f0d0e0|#e8e4e0|#ffffff|careca coelho focinho baixo
Leão|#8a2a20|#f0c040|#d89a40|#8a4a14|careca urso juba focinho cauda musculoso
Tigre|#2a2a3a|#e8a030|#e07820|#1a0c04|careca gato focinho cauda listras
Coruja|#5a4a7a|#f0b020|#9a7a58|#6a5238|careca gato bico oculos manto baixo
Sapo|#c8a030|#6a3a8a|#5aa040|#3a7a28|careca sapo baixo gordo
Touro|#3a3a44|#c8a050|#6a4430|#2a1a10|careca chifres focinho machado musculoso
Panda|#3a6a3a|#e8e8e8|#f0f0ec|#141414|careca urso focinho gordo panda
Monge cego|#c8782a|#5a2a1a|#c89064|#1a1008|careca cego cajado manto
Andarilho cego|#4a5a6a|#a89060|#e0ac80|#8a8a8a|longo cego bengala capa
Oráculo cego|#d8d0e8|#8a5ac0|#a8764e|#f0f0f0|longo cego halo orbe saia`.split("\n").map(l=>l.split("|"));
function heroi(i,anel){
  const[,roupa,det,pele,cabelo,tr]=HEROI[i%1000],t=new Set(tr.split(" ")),g=new THREE.Group(),fem=i>=1000;
  if(fem){t.delete("barba");if(!t.has("careca")){t.delete("curto");t.add("longo")}}
  const w=t.has("musculoso")?1.4:t.has("gordo")||t.has("robusto")?1.25:t.has("magro")?.72:fem?.9:1,braco=t.has("musculoso")?1.75:t.has("magro")?.65:1,luz=t.has("luz"),senta=t.has("cadeira");
  const p=(geo,c,x,y,z,pai=g,luz)=>{const m=new THREE.Mesh(geo,new(luz||(t.has("luz")&&(c===pele||c===roupa))?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({color:c}));m.position.set(x,y,z);pai.add(m);return m};
  const cx=(c,a,b,d,x,y,z)=>p(new THREE.BoxGeometry(a,b,d),c,x,y,z),cil=(c,a,b,h,x,y,z,n=12)=>p(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z),bola=(c,r,x,y,z,luz)=>p(new THREE.SphereGeometry(r,12,10),c,x,y,z,g,luz),cone=(c,r,h,x,y,z,n=10)=>p(new THREE.ConeGeometry(r,h,n),c,x,y,z),aro=(c,r,e,x,y,z,arc=Math.PI*2)=>p(new THREE.TorusGeometry(r,e,6,20,arc),c,x,y,z,g,true);
  cil("#4a3422",.16,.2,2.6,0,-1.4,0);cil("#2b2b33",.48,.54,.14,0,-.03,0,20);aro(anel,.5,.035,0,.04,0).rotation.x=Math.PI/2;
  for(const l of[-1,1]){
    if(senta){cx("#33281f",.15,.14,.38,l*.13,.6,.16);cil("#33281f",.075,.07,.38,l*.13,.4,.33);cx("#241810",.16,.08,.24,l*.13,.18,.39);aro("#22222a",.33,.04,l*.37,.38,-.08).rotation.y=Math.PI/2;aro(det,.24,.015,l*.39,.38,-.08).rotation.y=Math.PI/2;cil("#c0c4cc",.02,.02,.66,l*.33,.38,-.08).rotation.x=Math.PI/2;cil("#22222a",.07,.07,.05,l*.25,.12,.35).rotation.z=Math.PI/2}
    else{cil("#33281f",.085,.075,.42,l*.13,.36,0);cil("#241810",.1,.1,.2,l*.13,.17,0);cil(det,.108,.108,.05,l*.13,.27,0);cx("#241810",.17,.09,.26,l*.13,.09,.05)}
    const br=cil(t.has("musculoso")?pele:roupa,.075*braco,.062*braco,.42,l*.31*w,.83,.02);br.rotation.z=l*.3;cil(det,.072,.072,.09,l*.365*w,.66,.02).rotation.z=l*.3;bola(pele,.07,l*.39*w,.59,.04);bola(det,.11*braco,l*.25*w,1.03,0).scale.y=.7;
  }
  if(senta){cx("#22222a",.5,.06,.42,0,.52,-.02);cx("#22222a",.48,.46,.05,0,.82,-.25)}
  if(t.has("gordo"))bola(roupa,.33,0,.78,.04).scale.set(1.1,.95,.95);
  if(fem&&!senta)cil(roupa,.19*w,.31,.32,0,.53,0,14);
  if(t.has("trapos"))for(let k=0;k<6;k++)cx(k%2?det:"#3a3428",.1,.11,.03,Math.sin(k*2.4)*.15,.66+(k%3)*.14,.18).rotation.z=k;
  if(t.has("cozinha")){cx("#ffffff",.28,.42,.04,0,.7,.26);cil("#ffffff",.23,.17,.26,0,1.66,-.02)}
  if(t.has("saia")||t.has("manto"))cil(roupa,.22*w,.38,t.has("manto")?.68:.46,0,t.has("manto")?.43:.52,0,14);
  cil(roupa,.25*w,.18*w,.5,0,.84,0).scale.z=.72;cil("#3a2414",.2*w,.2*w,.08,0,.62,0).scale.z=.78;cx(det,.09,.07,.04,0,.62,.16*w);cx(det,.06,.34,.03,0,.87,.18*w);aro(det,.11,.022,0,1.09,0).rotation.x=Math.PI/2;
  cil(pele,.07,.08,.1,0,1.12,0);bola(pele,.22,0,1.33,0);
  for(const l of[-1,1]){bola("#ffffff",.043,l*.08,1.36,.19).scale.z=.6;bola("#1a1410",.022,l*.08,1.36,.222);cx(cabelo,.085,.022,.03,l*.08,1.42,.205).rotation.z=l*.12;bola(pele,.045,l*.215,1.33,0);
    if(t.has("orelhas"))cone(pele,.045,.24,l*.28,1.39,0,6).rotation.z=-l*1.1;
    if(t.has("gato")){cone(pele,.085,.18,l*.13,1.55,0,4);cone("#e8909a",.04,.1,l*.13,1.54,.045,4)}
    if(t.has("chifres"))cone("#e8dcc0",.055,.32,l*.2,1.57,0,7).rotation.z=-l*.6}
  cone(pele,.032,.09,0,1.31,.235,6).rotation.x=Math.PI/2;cx("#7a3a34",.09,.018,.02,0,1.23,.205);
  if(!t.has("careca")){const h=bola(cabelo,.232,0,1.4,-.04);h.scale.y=.8;
    if(t.has("longo"))cil(cabelo,.2,.25,.42,0,1.2,-.11).scale.z=.55;
    if(t.has("coque"))bola(cabelo,.11,0,1.6,-.08);
    if(t.has("moicano"))for(let k=0;k<5;k++)cone(cabelo,.06,.2,0,1.6-Math.abs(k-2)*.035,.14-k*.075,5)}
  if(t.has("barba"))cone(cabelo,.15,.34,0,1.08,.16,10).rotation.x=Math.PI;
  if(t.has("focinho")){cx(pele,.16,.11,.14,0,1.27,.23);bola("#1a1410",.03,0,1.31,.31)}
  if(t.has("mascara"))cx(det,.34,.13,.08,0,1.24,.19);
  if(t.has("tapaolho")){cx("#111111",.1,.09,.03,.08,1.36,.235);cx("#111111",.44,.022,.03,0,1.41,.21)}
  if(t.has("oculos"))for(const l of[-1,1])aro(det,.06,.017,l*.08,1.36,.235);
  if(t.has("faixa"))cil(det,.228,.228,.06,0,1.47,0,16);
  if(t.has("tiara")){cil(det,.215,.23,.04,0,1.48,0,16);bola("#8ae0ff",.04,0,1.49,.23,true)}
  if(t.has("halo"))aro("#ffe27a",.2,.022,0,1.75,0).rotation.x=Math.PI/2;
  if(t.has("capuz")){const h=bola(roupa,.25,0,1.39,-.08);h.scale.y=1.05;cone(roupa,.15,.3,0,1.6,-.13).rotation.x=-.6}
  if(t.has("elmo")){cil("#b8bcc6",.15,.245,.2,0,1.52,0);cx("#b8bcc6",.04,.17,.04,0,1.42,.23);cone(det,.07,.22,0,1.71,0)}
  if(t.has("chapeu")||t.has("tricornio")){const n=t.has("tricornio")?3:18;cil(roupa,.38,.38,.035,0,1.51,0,n);cil(roupa,.17,.2,.18,0,1.61,0);cil(det,.205,.205,.04,0,1.54,0);cone(det,.05,.34,.22,1.68,-.05,5).rotation.z=-.7}
  if(t.has("pontudo")){cil(roupa,.36,.36,.035,0,1.51,0,18);cone(roupa,.2,.52,0,1.78,0);cil(det,.19,.2,.05,0,1.55,0)}
  if(t.has("turbante")){bola(det,.24,0,1.52,-.02).scale.y=.65;bola("#d0205a",.05,0,1.54,.22)}
  if(t.has("nemes")){for(let k=0;k<4;k++)cx(k%2?det:"#e8b830",.5+k*.03,.07,.3,0,1.54-k*.08,-.1);cil("#e8b830",.17,.23,.1,0,1.53,0)}
  if(t.has("antena")){cil("#555555",.015,.015,.22,0,1.64,0);bola(det,.05,0,1.77,0,true);cx(det,.3,.07,.04,0,1.36,.21)}
  if(t.has("capa")){cx(det,.48*w,.82,.04,0,.69,-.24).rotation.x=.16;cx(det,.4*w,.08,.12,0,1.07,-.16)}
  if(t.has("asas"))for(const l of[-1,1])for(let k=0;k<4;k++)cx("#f4f6fa",.44-k*.07,.09,.03,l*(.42-k*.035),1.08-k*.12,-.24).rotation.z=l*(.5-k*.14);
  if(t.has("mochila")){cx("#7a5230",.34,.4,.2,0,.86,-.3);cil(det,.07,.07,.36,0,1.12,-.3).rotation.z=Math.PI/2}
  if(t.has("aljava")){cil("#6a4628",.08,.07,.5,-.1,.95,-.28).rotation.z=.45;for(let k=0;k<3;k++)cone("#eeeeee",.035,.1,-.27+k*.05,1.26,-.28,4)}
  if(t.has("cauda"))for(let k=0;k<6;k++)bola(pele,.085-k*.008,Math.sin(k*.6)*.16,.55-k*.07,-.22-k*.08);
  if(fem){for(const l of[-1,1]){cx("#1a1014",.08,.014,.02,l*.085,1.403,.228).rotation.z=l*.25;bola(det,.028,l*.24,1.27,0,true)}cx("#c03a50",.085,.032,.022,0,1.232,.21)}
  if(t.has("cego")){cx(det,.4,.09,.06,0,1.36,.22);cx(det,.44,.08,.3,0,1.36,.04)}
  if(t.has("urso"))for(const l of[-1,1]){bola(t.has("panda")?cabelo:pele,.085,l*.17,1.53,0);if(t.has("panda"))bola(cabelo,.07,l*.08,1.36,.17)}
  if(t.has("coelho"))for(const l of[-1,1]){cil(pele,.045,.06,.4,l*.1,1.7,0).rotation.z=-l*.18;cil("#e8909a",.02,.03,.3,l*.1,1.7,.045).rotation.z=-l*.18}
  if(t.has("juba"))for(let k=0;k<14;k++)bola(cabelo,.09,Math.sin(k*.449)*.26,1.33+Math.cos(k*.449)*.26,-.03);
  if(t.has("bico"))cone("#f0a020",.055,.14,0,1.29,.27,4).rotation.x=Math.PI/2+.3;
  if(t.has("sapo"))for(const l of[-1,1]){bola(pele,.09,l*.12,1.53,.06);bola("#111111",.04,l*.12,1.55,.14)}
  if(t.has("listras"))for(const y of[.72,.86,1,1.47])cx("#141008",.16,.035,.03,.09*(y>1?0:1),y,y>1?.19:.2*w);
  if(t.has("coroa")){cil("#f2c53d",.17,.16,.1,0,1.58,0);for(let k=0;k<5;k++)cone("#f2c53d",.04,.15,Math.sin(k*1.26)*.14,1.69,Math.cos(k*1.26)*.14,4)}
  if(t.has("trevas")){for(const l of[-1,1]){bola("#ff2a2a",.028,l*.08,1.36,.232,true);cone(det,.07,.3,l*.34*w,1.18,0,5).rotation.z=-l*.7}for(let k=0;k<8;k++)cone(det,.04,.2,Math.sin(k*.785)*.44,.12,Math.cos(k*.785)*.44,4)}
  if(luz){aro("#fff6c0",.44,.018,0,1.1,-.3);for(let k=0;k<10;k++)bola("#fffbe0",.03,Math.sin(k*1.9)*.52,.2+k*.18,Math.cos(k*1.9)*.52,true)}
  if(t.has("corcunda")){for(const m of g.children)if(m.position.y>1.15){m.position.y-=.16;m.position.z+=.17}bola(roupa,.27,0,1.05,-.19).scale.set(1.1,1,.9)}
  const X=.43*w,aco="#d4d8e0",cabo="#6a4628";
  if(t.has("bengala")||t.has("cego")){const branca=t.has("cego")?"#f4f4f4":cabo;cil(branca,.022,.022,.75,X,.34,.22).rotation.x=-.4;aro(branca,.06,.022,X,.7,.07,Math.PI)}
  if(t.has("tridente")){cil(cabo,.028,.028,1.5,X,.82,.08);cx(det,.28,.05,.05,X,1.55,.08);for(const a of[-.12,0,.12])cone(det,.035,.24,X+a,1.69,.08,5)}
  const lamina=(x,h,l)=>{cx(aco,l,h,.03,x,.66+h/2,.08);cx(det,l+.14,.05,.08,x,.65,.08);cil(cabo,.028,.028,.15,x,.56,.08)};
  const haste=()=>cil(cabo,.028,.028,1.5,X,.82,.08);
  if(t.has("espada"))lamina(X,.62,.07);if(t.has("espadona"))lamina(X,.95,.13);if(t.has("rapieira")){lamina(X,.7,.03);aro(det,.09,.015,X,.6,.08)}
  if(t.has("adagas"))for(const l of[-1,1])lamina(l*X,.28,.055);
  if(t.has("machado")){haste();for(const l of[-1,1])cone(aco,.16,.22,X+l*.13,1.44,.08,4).rotation.z=l*Math.PI/2}
  if(t.has("martelo")){haste();cx(aco,.38,.2,.2,X,1.55,.08);cx(det,.08,.22,.22,X,1.55,.08)}
  if(t.has("lanca")){haste();cone(aco,.08,.28,X,1.7,.08,4);cone(det,.09,.14,X,1.5,.08,6).rotation.x=Math.PI}
  if(t.has("cajado")){haste();bola(det,.11,X,1.66,.08,true);aro(cabo,.15,.025,X,1.66,.08,Math.PI*1.4)}
  if(t.has("arco")){aro("#8a5a30",.52,.028,X-.3,.75,.1,Math.PI*.8).rotation.z=-Math.PI*.4;cil("#eeeeee",.006,.006,.98,X-.14,.75,.1)}
  if(t.has("orbe")){bola(det,.14,X,.82,.16,true);aro(det,.2,.012,X,.82,.16).rotation.x=1.2}
  if(t.has("frasco")){cone("#50e070",.13,.24,X,.72,.12,12);cil("#cfe8f0",.04,.04,.1,X,.89,.12)}
  if(t.has("livro")){cx("#5a2a7a",.28,.34,.08,X,.68,.12);cx("#f4ecd8",.25,.3,.085,X+.02,.68,.12);cx(det,.06,.06,.1,X,.68,.13)}
  if(t.has("lanterna")){cx("#33333a",.18,.24,.18,X,.4,.08);bola("#ffd860",.075,X,.4,.18,true)}
  if(t.has("escudo")){cil(det,.27,.27,.06,-X,.72,.17,18).rotation.x=Math.PI/2;cil(roupa,.2,.2,.08,-X,.72,.18,18).rotation.x=Math.PI/2;bola(det,.07,-X,.72,.23)}
  juntarPecas(g);g.scale.set(1.3,t.has("baixo")?1.02:t.has("alto")?1.58:1.3,1.3);return g;
}
const avDe=j=>Number.isInteger(j.p.av)&&j.p.av<2000&&HEROI[j.p.av%1000]?j.p.av:(j.a*7)%HEROI.length;
const figuras=new Map(),alturas={},cartoes={};
function herois(){
  const vivos=new Set();
  for(const j of mesa.area?[]:jog){
    const i=avDe(j),sig=i+j.p.cp+j.a+"|"+mesa.lug+"|"+eu;vivos.add(j.id);
    let f=figuras.get(j.id);
    if(!f||f.sig!==sig){
      if(f)soltar(f);
      const o=heroi(i,j.p.cp),a=angulo(j.a);o.position.set(Math.cos(a)*6.1,j.id===eu?-.9:0,Math.sin(a)*6.1);o.rotation.y=Math.atan2(-o.position.x,-o.position.z);
      cena.add(o);figuras.set(j.id,f={o,sig});
    }
    f.o.visible=cam.position.distanceTo(f.o.position)>5;
  }
  for(const[id,f]of figuras)if(!vivos.has(id)){soltar(f);figuras.delete(id)}
}
function soltar(f){cena.remove(f.o);f.o.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})}
// caixas na tela das miniaturas da mesa, para o perfil não ficar por cima delas
function caixasPecas(){
  return visiveis().map(m=>{
    const h=m.d?.6:(alturas[m.tipo]??=new THREE.Box3().setFromObject(modelo(m.tipo)).max.y);
    const[a,b]=tela(V(m.x,0,m.z)),[,t]=tela(V(m.x,h,m.z)),[r]=tela(V(m.x,0,m.z).add(V(.55,0,0).applyQuaternion(cam.quaternion)));
    const l=Math.abs(r-a);return{x1:a-l,x2:a+l,y1:t,y2:b+6};
  });
}
function lugarCartao(j,w,obst){
  const f=figuras.get(j.id);if(!f)return ponto(j.a);
  const[a,topo]=tela(V(f.o.position.x,f.o.position.y+2.45,f.o.position.z));
  let b=topo-48;
  for(let k=0;k<obst.length;k++){
    const bate=obst.find(o=>a+w/2>o.x1&&a-w/2<o.x2&&b+44>o.y1&&b-68<o.y2);
    if(!bate)break;b=bate.y1-46;
  }
  b=Math.max(72,b);
  if(topo-(b+44)>12){x.strokeStyle=j.p.cp;x.lineWidth=2;x.beginPath();x.moveTo(a,b+44);x.lineTo(a,topo);x.stroke()}
  cartoes[j.id]=[a,b];return[a,b];
}
function escolherBoneco(i){
  guardar("av",String(i));
  if(host){const j=jog.find(j=>j.id===eu);if(j){j.p={...j.p,av:i};sincronizar()}}else if(link?.open)link.send({t:"av",v:i});
  fecharPaineis();
}
const perguntar=(txt,campo)=>new Promise(ok=>{
  const d=document.createElement("dialog"),p=document.createElement("p"),i=document.createElement("input");
  d.style.cssText="background:#000;color:#fff;border:1px solid #fff4;border-radius:14px;max-width:80vw";p.textContent=txt;i.maxLength=40;
  const fim=v=>{d.close();d.remove();ok(v)};
  d.append(p,...(campo?[i]:[]),bt("OK",()=>fim(campo?i.value:true)),bt("Cancelar",()=>fim(null)));
  d.oncancel=e=>{e.preventDefault();fim(null)};document.body.append(d);d.showModal();
});
let femininas=false;
function listarHerois(){
  const meu=jog.find(j=>j.id===eu),q=$("achaH").value.toLowerCase();
  $("genero").textContent=femininas?"♀ Femininas (tocar para masculinas)":"♂ Masculinas (tocar para femininas)";
  $("herois").replaceChildren(...HEROI.map((h,i)=>[h,i+(femininas?1000:0)]).filter(([h])=>h[0].toLowerCase().includes(q)).map(([h,v])=>{const b=bt((meu&&avDe(meu)===v?"✅ ":"")+h[0]+(femininas?" ♀":""),()=>escolherBoneco(v));b.style.borderLeft="8px solid "+h[1];return b}));
}
$("genero").onclick=()=>{femininas=!femininas;listarHerois()};$("achaH").oninput=listarHerois;
