// Criar/entrar na sala, conexão e mestre substituto
// vaga 0 é do mestre; 1 a 3 são dos substitutos, assim um endereço preso não trava a sala
const endereco=v=>PRE+sala+(v?"-"+v:"");
function salvar(){
  if(!host||vice||!mesa)return;const h={...guardado};jog.forEach(j=>{if(j.uid||j.id==="mestre")h[j.uid||"mestre"]={hist:j.hist,ult:j.ult}});
  const v={sala,host:true,mesa,minis,perm,hist:h};gravar(v);guardar("minhaSala",JSON.stringify(v));
}
function novoPeer(id){
  clearTimeout(espSala);const velho=peer;peer=null;velho?.destroy();conns={};link=null;
  const p=id?new Peer(id):new Peer();peer=p;
  p.on("disconnected",()=>{if(p===peer&&!p.destroyed)p.reconnect()});
  return p;
}
const depois=(f,ms)=>{clearTimeout(espSala);espSala=setTimeout(f,ms)};
function abrir(codigo,retomar){
  if(!window.Peer)return msg("Abra o arquivo no Chrome.");
  try{localStorage.setItem("perfil",JSON.stringify(perfil()))}catch(e){}
  if(!history.state?.sala)history.pushState({sala:1},"");
  $("nota").value=$("area").value=$("livre").value="";minis=[];perm={};rel={dur:0,acum:0,ini:0};crel={dur:0,v:0,on:0,base:0};host=!codigo;vice=false;fora=false;mesa=null;jog=[];eu=undefined;vaga=0;mudou=false;
  sala=codigo||retomar?.sala||Math.random().toString(36).slice(2,7).toUpperCase();
  msg("Conectando...");
  if(host){
    if(retomar?.mesa){for(const[k,v]of Object.entries(retomar.mesa)){const el=$(k);if(el)el.value=v}guardado=retomar.hist||{};minis=retomar.minis||[];perm=retomar.perm||{}}
    hospedar(!!retomar);
  }else{
    if(retomar?.mesa){mesa=retomar.mesa;eu=retomar.eu;jog=retomar.jog||[]}
    juntar(!!retomar);
  }
}
function hospedar(voltando){
  const p=novoPeer(endereco(vaga));
  p.on("open",()=>{
    if(p!==peer)return;
    if(vice){
      const meu=jog.find(j=>j.id===eu)||{id:eu||(eu="vice"),a:1,p:perfil()};
      meu.uid=uid;jog=[meu];msg("Mestre ausente. A sala "+sala+" continua aberta.");
    }else{
      eu="mestre";mesa=lerMesa();jog=[{id:eu,a:0,p:perfil(),...guardado.mestre}];msg("Código da sala: "+sala);
    }
    entrar();$("mestre").hidden=vice;sincronizar();
  });
  p.on("error",e=>{
    if(p!==peer)return;
    if(e.type==="unavailable-id"){
      if(vice){vice=false;host=false;juntar(true)}else if(voltando){msg("Retomando a sala...");depois(()=>hospedar(true),3000)}else msg("Tente criar a sala de novo.");
    }else{msg("Falha na conexão ("+e.type+"). Tentando de novo...");depois(()=>hospedar(voltando),3000)}
  });
  p.on("connection",atender);
}
function juntar(conhecida){
  const p=novoPeer();
  p.on("open",()=>{
    if(p!==peer)return;
    const l=p.connect(endereco(vaga),{reliable:true});link=l;
    depois(conhecida?caiu:proxima,7000);
    l.on("open",()=>{
      clearTimeout(espSala);ultimo=Date.now();
      const meu=jog.find(j=>j.id===eu);
      l.send({t:"oi",v:62,uid,p:perfil(),fg:fotoG,a:meu?.a,h:meu?.hist,ult:meu?.ult});
    });
    l.on("data",d=>{if(p===peer){ultimo=Date.now();receber(d)}});
    l.on("close",()=>{if(p===peer)caiu()});
  });
  p.on("error",e=>{
    if(p!==peer)return;
    if(conhecida)return depois(assumir,1000+Math.random()*2000);
    if(e.type==="peer-unavailable")proxima();else msg("Falha na conexão ("+e.type+").");
  });
}
function proxima(){
  if(++vaga>3){vaga=0;gravar(null);const v=peer;peer=null;v?.destroy();return msg("Sala não encontrada.")}
  juntar(false);
}
function caiu(){
  if(fora)return;
  msg("Mestre ausente. Mantendo a sala...");
  const velho=peer;peer=null;link=null;velho?.destroy();
  depois(assumir,500+Math.random()*2500);
}
function assumir(){
  if(fora)return;
  if(!mesa)return juntar(true);
  if(!vice)desde=Date.now();vaga=vaga%3+1;vice=true;host=true;hospedar();
}
// o substituto confere se o mestre voltou e devolve a sala
setInterval(()=>{
  if(!vice||!host||sonda||!peer?.open)return;
  const p=peer,c=p.connect(endereco(0),{reliable:true});sonda=true;
  const fim=setTimeout(()=>{sonda=false;c.close()},6000);
  c.on("open",()=>{
    clearTimeout(fim);if(p!==peer||!vice){sonda=false;return}
    const volta=()=>{todos({t:"voltando"});setTimeout(()=>{sonda=false;vice=false;host=false;mudou=false;vaga=0;juntar(true)},800)};
    if(!mudou)return volta();
    const hist={};jog.forEach(j=>{if(j.uid)hist[j.uid]={hist:j.hist,ult:j.ult}});
    const prazo=setTimeout(()=>{sonda=false;c.close()},10000);
    c.on("data",d=>{if(d?.t==="recebido"&&p===peer&&vice){clearTimeout(prazo);volta()}});
    c.send({t:"entrega",uid,mesa,minis,perm,hist,ha:Date.now()-desde});
  });
},8000);
function atender(c){
  const p=peer;let janela=0,qtd=0;
  c.on("data",d=>{
    if(p!==peer||!d)return;
    if(Date.now()-janela>1000){janela=Date.now();qtd=0}
    if(++qtd>40)return;
    if(d.t==="oi"){
      if(d.v!==62){msg("Alguém tentou entrar com uma versão antiga. Peça para recarregar.");c.close();return}
      const antigo=jog.find(j=>j.uid===d.uid&&j.id!=="mestre"&&j.id!==eu);
      if(antigo){const velho=conns[antigo.id];remover(antigo.id);velho?.close()}
      const volta=guardado[d.uid]||{hist:d.h,ult:d.ult};
      const livre=x=>Number.isInteger(x)&&x>0&&x<mesa.lug&&!jog.some(j=>j.a===x);
      let a=d.a;if(!livre(a)){a=1;while(jog.some(j=>j.a===a))a++}
      if(a>=mesa.lug){c.send({t:"cheia"});return}
      conns[c.peer]=c;if(/^data:image\//.test(d.fg)&&d.fg.length<600000)fotos[c.peer]=d.fg;
      jog.push({id:c.peer,uid:d.uid,a,p:d.p,hist:volta.hist,ult:volta.ult});
      c.send({t:"ola",id:c.peer});sincronizar();
    }else if(d.t==="entrega"){
      if(vice)return;
      if(!Array.isArray(d.minis)||!(guardado[d.uid]||jog.some(j=>j.uid===d.uid)))return c.send({t:"recebido"});
      const t0=Date.now()-(+d.ha||0),meus=new Set([...tocadas].filter(([,q])=>q>t0).map(([i])=>i));
      minis=d.minis.filter(m=>!meus.has(m.id)).map(m=>{const v=minis.find(x=>x.id===m.id);return v?.sec?{...m,nota:v.nota,sec:1}:m}).concat(minis.filter(m=>meus.has(m.id)));perm=d.perm||{};Object.assign(guardado,d.hist);
      for(const[k,v]of Object.entries(d.mesa||{})){const el=$(k);if(el)el.value=v}
      mesa=lerMesa();sincronizar();c.send({t:"recebido"});
    }else if(d.t==="mini"&&conns[c.peer])mini(c.peer,d);
    else if(d.t==="av"&&conns[c.peer]){const j=jog.find(j=>j.id===c.peer);if(j&&Number.isInteger(d.v)&&d.v<2000&&HEROI[d.v%1000]){j.p={...j.p,av:d.v};sincronizar()}}
    else if(d.t==="chat"&&conns[c.peer])todos({t:"chat",id:c.peer,txt:String(d.txt).slice(0,100)});
    else if(d.t==="verfoto"&&conns[c.peer])c.send({t:"foto",id:d.id,url:fotos[d.id]||(d.id==="mestre"?fotoG:"")});
    else if(d.t==="rolar"&&conns[c.peer])rolar(c.peer,d.txt,d.sec);
  });
  c.on("close",()=>{if(p===peer&&conns[c.peer]){remover(c.peer);sincronizar()}});
}
setInterval(()=>{
  if(host)Object.values(conns).forEach(c=>c.open&&c.send({t:"p"}));
  else if(link?.open&&!document.hidden&&Date.now()-ultimo>11000)caiu();
},4000);
addEventListener("visibilitychange",()=>{ultimo=Date.now()});
function entrar(){$("entrada").hidden=true;$("jogo").hidden=false}
function todos(d){Object.values(conns).forEach(c=>c.open&&c.send(d));receber(d)}
function visao(id){return jog.map(({uid,hist,...j})=>({...j,hist:(hist||[]).filter(h=>!h.sec||id==="mestre"||id===j.id)}))}
function sincronizar(){for(const[id,c]of Object.entries(conns))c.open&&c.send({t:"est",alt:mudou,mesa,rel:relAgora(),minis:minis.map(m=>m.sec?{...m,nota:"",sec:0}:m),perm,jog:visao(id)});const completo=jog;receber({t:"est",alt:mudou,mesa,rel:relAgora(),minis,perm,jog:visao(vice?eu:"mestre")});jog=completo;listarMinis();salvar()}
function receber(d){
  if(d.t==="ola"){eu=d.id;entrar();msg("Você entrou na mesa.")}
  if(d.t==="fora"){gravar(null);fora=true;mesa=null;rols={};ambiente();musica();$("jogo").hidden=true;$("entrada").hidden=false;msg("O mestre removeu você. Pode entrar de novo com o código.")}
  if(d.t==="cheia")gravar(null),msg("A mesa está cheia.");
  if(d.t==="voltando"&&!host){vaga=0;const v=peer;peer=null;link=null;v?.destroy();msg("O mestre voltou. Reconectando...");depois(()=>juntar(true),1500)}
  if(d.t==="est"){mesa=d.mesa;jog=d.jog;perm=d.perm||{};mudou=!!d.alt;if(d.rel)crel={...d.rel,base:performance.now()};minis=d.minis||[];desenharMinis();if(!host)gravar({sala,host:false,mesa,eu,jog});historico();if(mesa.clima!==climaSom)ambiente();musica()}
  if(d.t==="chat"){if(d.txt){conversa(d.id,d.txt);falas[d.id]={txt:d.txt,fim:Date.now()+30000};nota(880,0,.15,.08)}else delete falas[d.id]}
  if(d.t==="foto")mostrarFoto(d.id,d.url);
  if(d.t==="rol"){animar(d);if(d.id===eu&&!host)msg("")}
}
