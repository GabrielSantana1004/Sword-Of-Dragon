// js/inimigos/alvos.js
// Vários inimigos com um combate só: o código de golpes, elementos e IA trabalha com as variáveis
// globais do "boneco". Cada alvo guarda a sua cópia; antes de processá-lo a cópia vai para as globais
// (carregarAlvo) e depois volta (salvarAlvo). Estado NOVO de inimigo precisa entrar nas duas funções.

let idAtq=0;                         // sobe a cada golpe do jogador: cada alvo leva no máximo um acerto por golpe
let alvos=[];                        // inimigos do mapa atual
let alvoAtual=null, alvoCine=null, alvoFoco=null;

function novoAlvo(o){
  return { hpB:o.max, MAXB:o.max, atordado:false, atordB:0, tAtord:0, congT:0, degeloT:0, ultDm:0,
    burnT:0, burnTick:0, burnDm:0, burnInt:1, burnRest:0, tSlow:0, lentoF:0.5,
    estB:'espera', tB:1.5, tipoB:'parry', atingiuB:false, tFlash:0, tRevive:0, esqPerf:false,
    atqAcertado:-1, alerta:false, kb:{t:0,T:0.3,dx:0,dz:0,d:0}, ...o };
}
function carregarAlvo(a){
  alvoAtual=a;
  boneco=a.grupo; corpoB=a.corpoB; bracoB=a.bracoB; contornos=a.contornos; matsC=a.matsC;
  onda=a.onda; ondaFill=a.ondaFill; haloAtord=a.halo; blocoG=a.bloco;
  hpB=a.hpB; MAXB=a.MAXB; atordado=a.atordado; atordB=a.atordB; tAtord=a.tAtord; congT=a.congT; degeloT=a.degeloT; ultDm=a.ultDm;
  burnT=a.burnT; burnTick=a.burnTick; burnDm=a.burnDm; burnInt=a.burnInt; burnRest=a.burnRest; tSlow=a.tSlow; lentoF=a.lentoF;
  estB=a.estB; tB=a.tB; tipoB=a.tipoB; atingiuB=a.atingiuB; tFlash=a.tFlash; tRevive=a.tRevive; esqPerf=a.esqPerf;
  acertou=a.atqAcertado===idAtq;
  Object.assign(kbR,a.kb);
}
function salvarAlvo(){
  const a=alvoAtual; if(!a) return;
  a.hpB=hpB; a.atordado=atordado; a.atordB=atordB; a.tAtord=tAtord; a.congT=congT; a.degeloT=degeloT; a.ultDm=ultDm;
  a.burnT=burnT; a.burnTick=burnTick; a.burnDm=burnDm; a.burnInt=burnInt; a.burnRest=burnRest; a.tSlow=tSlow; a.lentoF=lentoF;
  a.estB=estB; a.tB=tB; a.tipoB=tipoB; a.atingiuB=atingiuB; a.tFlash=tFlash; a.tRevive=tRevive; a.esqPerf=esqPerf;
  if(acertou) a.atqAcertado=idAtq;
  Object.assign(a.kb,kbR);
}

// o boneco de treino é o primeiro alvo (e o único na arena)
const alvoBoneco=novoAlvo({grupo:boneco, corpoB, bracoB, contornos, matsC, onda, ondaFill, halo:haloAtord, bloco:blocoG, max:MAXB, lasca:0xc98a4b});
// usado quando não sobra nenhum inimigo vivo
const alvoVazio=novoAlvo({grupo:new THREE.Group(), corpoB:{material:{emissive:new THREE.Color()}}, bracoB:new THREE.Group(), contornos:[], matsC:[],
  onda:new THREE.Mesh(), ondaFill:new THREE.Mesh(), halo:new THREE.Group(), bloco:new THREE.Group(), max:1, lasca:0});
alvoVazio.hpB=0; alvoVazio.grupo.position.set(0,-50,0);
alvoAtual=alvoBoneco;

// no máximo 2 inimigos atacam ao mesmo tempo (senão o grupo mata o herói na hora)
const podeAtacar=()=>alvos.length<2 || alvos.filter(a=>a!==alvoAtual && (a.estB==='aviso'||a.estB==='golpe') && a.hpB>0).length<2;

function mostrarAlvo(a,sim){
  a.grupo.visible=sim;
  if(!sim){ a.onda.visible=a.ondaFill.visible=a.bloco.visible=false; }
}
function removerAlvo(a){
  for(const o of [a.grupo,a.onda,a.ondaFill,a.bloco]) if(o.parent) o.parent.remove(o);
  if(a.material) a.material.dispose();
  if(a.matsC!==alvoBoneco.matsC) for(const m of a.matsC) m.dispose();
}
// troca a lista de inimigos (ao mudar de mapa)
function definirAlvos(lista){
  salvarAlvo();
  for(const a of alvos) if(a!==alvoBoneco) removerAlvo(a);
  alvos=lista; alvoCine=alvoFoco=null;
  const treino=lista.includes(alvoBoneco);
  mostrarAlvo(alvoBoneco,treino);
  if(treino){ Object.assign(alvoBoneco,{hpB:alvoBoneco.MAXB,atordado:false,atordB:0,congT:0,burnT:0,tSlow:0,estB:'espera',tB:1.5,atingiuB:false});
    alvoBoneco.grupo.position.set(0,0,-8); alvoBoneco.grupo.rotation.set(0,0,0); alvoBoneco.kb.t=0; }
  carregarAlvo(lista[0]||alvoVazio);
}

function afastarAlvos(){
  for(let i=0;i<alvos.length;i++) for(let j=i+1;j<alvos.length;j++){
    const a=alvos[i].grupo.position, b=alvos[j].grupo.position, dx=b.x-a.x, dz=b.z-a.z, d=Math.hypot(dx,dz);
    if(d>=1.3 || alvos[i].hpB<=0 || alvos[j].hpB<=0) continue;
    const e=(1.3-d)/2, nx=d>0.001?dx/d:1, nz=d>0.001?dz/d:0;
    a.x=limitar(a.x-nx*e); a.z=limitar(a.z-nz*e); b.x=limitar(b.x+nx*e); b.z=limitar(b.z+nz*e);
  }
}

function atualizarAlvos(dt){
  salvarAlvo();
  tAr=Math.max(0,tAr-dt);               // bônus do Ar é do herói: desconta uma vez por quadro
  const p=heroi.position;
  for(let i=alvos.length-1;i>=0;i--){
    const a=alvos[i], g=a.grupo, d=Math.hypot(p.x-g.position.x,p.z-g.position.z);
    if(a!==alvoBoneco){
      g.visible=d<mapaAtual.alcanceVisao;
      if(!a.alerta && (d<15 || a.hpB<a.MAXB)) a.alerta=true;
      else if(a.alerta && d>35 && a.hpB===a.MAXB) a.alerta=false;
    }
    const ax=g.position.x, az=g.position.z;
    carregarAlvo(a);
    atualizarBoneco(dt);               // inimigos/boneco-ia.js
    salvarAlvo();
    if(a.animar) a.animar(dt,Math.hypot(g.position.x-ax,g.position.z-az));
    if(a!==alvoBoneco && a.hpB<=0 && a.tRevive<=0){ a.sumir(); removerAlvo(a); alvos.splice(i,1); if(alvoFoco===a) alvoFoco=null; if(alvoCine===a) alvoCine=null; }
  }
  afastarAlvos();
  focarAlvo();
  barraJ.style.width=(hpJ/VIDA_MAX*100)+'%';
}
// deixa nas globais o inimigo que a tela acompanha: o do parry, o último acertado ou o mais próximo
function focarAlvo(){
  let f=cineT>0 ? alvoCine : null;
  if(!f && alvoFoco && alvoFoco.hpB>0 && performance.now()<alvoFoco.focoAte) f=alvoFoco;
  if(!f){
    let md=1e9;
    for(const a of alvos){ const d=Math.hypot(a.grupo.position.x-heroi.position.x,a.grupo.position.z-heroi.position.z)+(a.hpB>0?0:1000); if(d<md){ md=d; f=a; } }
  }
  salvarAlvo(); carregarAlvo(f||alvoVazio);
  barraB.style.width=(hpB/MAXB*100)+'%';
  barraAt.style.width=atordB+'%'; caixaAt.classList.toggle('brilho',atordado);
}
alvos=[alvoBoneco];
