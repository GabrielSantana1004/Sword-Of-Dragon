// js/personagem/movimento.js
// Movimento do herói: pulo, dash, esquiva perfeita, gravidade.

let travado=false, velDash=22.5, tsPulo=-1e9, tsEsq=-1e9, vy=0, tEsq=0, tRec=0, tAtq=0, dirEsq={x:0,z:1}, entrada={x:0,z:0,n:0};
const limitar = v => Math.max(-LIMITE+1,Math.min(LIMITE-1,v));
function temEnergia(custo){
  if(energia>=custo) return true;
  info.textContent='Sem energia!'; return false;
}
function gastarEnergia(custo){ energia=Math.max(0,energia-custo); tEnergia=ENERGIA_ESPERA; }
function recuperarEnergia(dt){
  if(tEnergia>0) tEnergia-=dt; else energia=Math.min(ENERGIA_MAX,energia+ENERGIA_VOLTA*dt);
}
function turboPulo(){ vy=7; velDash=28; tEsq=0.34; }
function esquivaPerfeita(){
  esqPerf=true; tPerfeita=2*arvore.esquiva;
  info.textContent='Esquiva perfeita!';
  tela.style.filter='grayscale(1) contrast(1.15)';
}
// Encerra na hora a câmera lenta e o preto e branco (ex.: quando um inimigo toma dano).
function encerrarEsquivaPerfeita(){
  if(tPerfeita<=0) return;
  tPerfeita=0;
  tela.style.transition='none'; tela.style.filter=''; void tela.offsetWidth; tela.style.transition='';
}
function pular(){
  const agora=performance.now(); tsPulo=agora;
  if(parede){ if(arvore.escalar>=3) quicar(); return; }
  if(heroi.position.y-pisoEm(heroi.position)>0.001){
    // pulos no ar: os da árvore SOMAM com os da runa de Ar (saltos conta o pulo do chão, por isso o -1)
    const extras=arvore.pulo+(arOn?magia('ar').saltos-1:0);
    if(saltosAr<extras && temEnergia(CUSTO_PULO_AR)){ gastarEnergia(CUSTO_PULO_AR); saltosAr++; vy=12; const q=heroi.position; anelAr(q.x,q.y,q.z); aneisDePoeira(q.x,q.z,6,2); if(arOn) for(let i=0;i<6;i++) pElemAr(q.x,q.y,q.z); }
    return;
  }
  if(tEsq>0){ if(agora-tsEsq<=100){ turboPulo(); } return; }
  vy=13;
}
function esquivar(){
  // dashes seguidos: os da árvore SOMAM com os da fusão Raio
  const max=(arvore.dash>=3?3:arvore.dash?1:0)+(raioOn?magia('raio').dashes:0), recarga=arvore.dash>=2?0.35:0.7;
  if(!max || !temEnergia(CUSTO_DASH)) return;
  if(max>1){
    if(dashRaio>=max){ if(tRec>0) return; dashRaio=0; }
    else if(performance.now()-tsEsq>1500) dashRaio=0;
    dashRaio++; tRec = dashRaio>=max ? recarga : 0;
  } else { if(tRec>0) return; tRec=recarga; }
  gastarEnergia(CUSTO_DASH);
  parede=null; tQuique=0;
  const f = entrada.n>0.05 ? Math.hypot(entrada.x,entrada.z) : 1;
  dirEsq = entrada.n>0.05 ? {x:entrada.x/f, z:entrada.z/f} : {x:-Math.sin(heroi.rotation.y), z:-Math.cos(heroi.rotation.y)};
  if(!travado && entrada.n>0.05) heroi.rotation.y = Math.atan2(dirEsq.x,dirEsq.z);
  tEsq=0.28; velDash=22.5;
  if(raioOn) for(let i=0;i<10;i++) pRaio(heroi.position.x+(Math.random()-0.5)*0.8,0.3+Math.random()*1.6+heroi.position.y,heroi.position.z+(Math.random()-0.5)*0.8,-dirEsq.x*4+(Math.random()-0.5)*3,(Math.random()-0.5)*3,-dirEsq.z*4+(Math.random()-0.5)*3,0.3);
  if(arvore.esquiva>0){
    salvarAlvo(); const foco=alvoAtual;
    for(const a of alvos){
      const bpD=a.grupo.position, dd=Math.hypot(bpD.x-heroi.position.x,bpD.z-heroi.position.z), durG0=a.tipoB==='area'?0.35:0.5;
      if(a.hpB>0 && !a.atordado && dd<4.6 && ((a.estB==='aviso' && a.tB<=0.3) || (a.estB==='golpe' && !a.atingiuB && a.tB>=durG0-0.3))){ carregarAlvo(a); esquivaPerfeita(); salvarAlvo(); }
    }
    carregarAlvo(foco);
  }
  const agora=performance.now(); tsEsq=agora;
  if(agora-tsPulo<=100) turboPulo();
}
function atualizarMovimento(Q){
  const {dt}=Q;
  let x = tem(cfg.bind.dir,'ArrowRight')-tem(cfg.bind.esq,'ArrowLeft')+toque.x;
  let y = tem(cfg.bind.frente,'ArrowUp')-tem(cfg.bind.tras,'ArrowDown')+toque.y;
  const n = Math.hypot(x,y);
  if(n>1){x/=n; y/=n;}
  const s=Math.sin(yaw), c=Math.cos(yaw);
  const vx = c*x - s*y, vz = -s*x - c*y; // movimento relativo à câmera
  entrada = {x:vx, z:vz, n};
  const p = heroi.position;
  tEsq=Math.max(0,tEsq-dt); tRec=Math.max(0,tRec-dt);
  recuperarEnergia(dt);
  let vel=VEL*(raioOn?1+magia('raio').vel/100:1), dx=vx, dz=vz;
  if(tEsq>0){ vel=velDash; dx=dirEsq.x; dz=dirEsq.z; }
  tQuique=Math.max(0,tQuique-dt);
  if(tQuique>0 && tEsq<=0){ p.x=limitar(p.x+quique.x*10*dt); p.z=limitar(p.z+quique.z*10*dt); }
  else if(tEsq>0 || n>0.05){
    p.x = limitar(p.x+dx*vel*dt);
    p.z = limitar(p.z+dz*vel*dt);
    if(tEsq<=0 && !travado && !(tAtq>0 && mirandoAssist)){
      const alvo = Math.atan2(vx,vz);
      const dif = Math.atan2(Math.sin(alvo-heroi.rotation.y),Math.cos(alvo-heroi.rotation.y));
      heroi.rotation.y += dif*Math.min(1,dt*14);
    }
  }
  colidirParedes(p);
  if(travado && !parede){
    const alvo = yaw+Math.PI;
    const dif = Math.atan2(Math.sin(alvo-heroi.rotation.y),Math.cos(alvo-heroi.rotation.y));
    heroi.rotation.y += dif*Math.min(1,dt*20);
  }
  Object.assign(Q,{s,c,n,vx,vz,dx,dz,vel});
}
function atualizarFisicaVertical(Q){
  const {dt}=Q;
  const p = heroi.position;
  const noArAntes = p.y-pisoEm(p)>0.02;
  if(!atualizarEscalada(dt)){
    const piso=pisoEm(p);
    vy -= 25*dt; p.y += vy*dt*(arOn && vy<0 ? 1-magia('ar').queda/100 : 1);   // Ar: cai mais devagar
    if(p.y<=piso){
      if(noArAntes && vy<-3){ pouso=Math.min(1,-vy/14); if(!piso) aneisDePoeira(p.x,p.z,9,1.5+2.5*pouso); } // aterrissagem
      p.y=piso; vy=0; saltosAr=0; tQuique=0;
    }
  }
  const noAr = p.y-pisoEm(p)>0.02;
  if(dt>0 && !noArAntes && noAr && vy>4) aneisDePoeira(p.x,p.z,5,1.5);   // decolagem
  Q.noAr=noAr; Q.noArAntes=noArAntes;
}
