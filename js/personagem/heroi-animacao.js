// js/personagem/heroi-animacao.js
// Animação do herói: estado, ataque (pose dos braços) e corpo (andar, dash, pulo).

let fase=0, ampA=0, lfS=0, lsS=0, dashK=0, airK=0, pouso=0, tIdle=0, yawAnt=0, yawRS=0, livreK=1, emDashAnt=false, passoAnt=0;
function animarAtaqueHeroi(Q){
  const {dt}=Q;
  let giroC=0;
  if(tAtq>0){
    tAtq=Math.max(0,tAtq-dt);
    const pr=1-tAtq/durAtq;
    if((tipoAtq===2 || tipoAtq===4) && armaEq==='espada') giroC=pr*Math.PI*(tipoAtq===4?4:2); // o corpo inteiro gira
  }
  corpo.rotation.y=giroC; pernaE.rotation.y=pernaD.rotation.y=giroC;
}
function animarHeroi(Q){
  const {dt,dtM,dtA,s,c,n,vx,vz,dx,dz,vel,noAr,noArAntes}=Q;
  const p = heroi.position;
  { // ===== animação do corpo: caminhada, dash, pulo e parado =====
    pouso=Math.max(0,pouso-dt*5); tIdle+=dt;
    const emDash=tEsq>0, th=heroi.rotation.y;
    // velocidade nos eixos do herói (frente / lado), em múltiplos da velocidade de caminhada
    let vwx=0, vwz=0;
    if(emDash){ vwx=dx*velDash; vwz=dz*velDash; } else if(n>0.05){ vwx=vx*6; vwz=vz*6; }
    const lf=(vwx*Math.sin(th)+vwz*Math.cos(th))/6, ls=(vwx*Math.cos(th)-vwz*Math.sin(th))/6;
    const kM=Math.min(1,dt*(emDash?20:10));
    lfS+=(lf-lfS)*kM; lsS+=(ls-lsS)*kM;
    dashK+=((emDash?1:0)-dashK)*Math.min(1,dt*18);
    airK+=((noAr?1:0)-airK)*Math.min(1,dt*16);
    const airE=airK*(1-dashK);                                            // o dash sobrepõe a pose do pulo, mesmo no ar
    livreK+=((tAtq>0?0:1)-livreK)*Math.min(1,dt*20);
    let dyaw=Math.atan2(Math.sin(th-yawAnt),Math.cos(th-yawAnt)); yawAnt=th;
    if(Math.abs(dyaw)>0.5 || emDash) dyaw=0;                              // ignora giros instantâneos
    if(dt>0) yawRS+=((dyaw/dt)-yawRS)*Math.min(1,dt*8);
    const andando=(emDash || n>0.05) && !noAr;
    fase += dt*(emDash?18:12);
    ampA += (((andando&&!emDash)?0.8:0)-ampA)*Math.min(1,dt*12);
    const walkK=ampA/0.8, sw=Math.sin(fase)*ampA;
    const sub=noAr?Math.max(0,Math.min(1,vy/10)):0;                       // 1 = subindo forte, 0 = caindo
    // pernas: caminhada -> passada larga do dash -> pose no ar
    let eE=sw*1.15, eD=-sw*1.15;
    eE+=(0.95-eE)*dashK; eD+=(-1.0-eD)*dashK;
    eE+=((-0.35-0.55*sub)-eE)*airE; eD+=((0.15+0.3*sub)-eD)*airE;
    pernaE.rotation.x=eE; pernaD.rotation.x=eD;
    pernaE.position.y=0.62+Math.max(0,-Math.cos(fase))*0.09*walkK;        // o pé que avança se levanta
    pernaD.position.y=0.62+Math.max(0,Math.cos(fase))*0.09*walkK;
    // braços: balanço -> jogados para trás no dash -> erguidos no pulo, abertos na queda
    let rE=-sw*1.1, rD=sw*1.1;
    rE+=(1.15-rE)*dashK; rD+=(1.15-rD)*dashK;
    const rAr=-2.1*sub-0.5*(1-sub);
    rE+=(rAr-rE)*airE; rD+=(rAr-rD)*airE;
    bracoE.rotation.x=rE; bracoD.rotation.x=rD;
    const zB=(-0.05-Math.sin(tIdle*1.6)*0.02*(1-walkK))*(1-airE)+airE*(-0.2-0.8*(1-sub));
    bracoE.rotation.z=zB; bracoD.rotation.z=-zB;
    // tronco: inclina para onde está indo (forte no dash), para dentro das curvas, e respira parado
    const coef=0.14+0.06*dashK;
    const rxT=Math.max(-0.6,Math.min(0.95,lfS*coef))+pouso*0.25;
    const rzT=-Math.max(-0.7,Math.min(0.7,lsS*(0.12+0.08*dashK)))-Math.max(-0.3,Math.min(0.3,yawRS*0.035))*(1-dashK)+Math.sin(tIdle*1.1)*0.015*(1-walkK)*(1-airE);
    const ryT=sw*0.16*(1-dashK);
    quadril.rotation.set(rxT,ryT,rzT);
    quadril.position.y=0.62+Math.abs(Math.sin(fase))*0.07*walkK*(1-dashK)+Math.sin(tIdle*2.2)*0.012*(1-walkK)*(1-airE);
    cabeca.rotation.set(-rxT*0.55+pouso*0.2+Math.sin(tIdle*1.3)*0.015,-ryT*0.8,-rzT*0.5);
    const flop=Math.max(-0.35,Math.min(0.35,-lfS*0.06))+Math.sin(tIdle*3)*0.02;
    for(const m of espetos) m.rotation.x=m.userData.rx+flop*(m.userData.sentido||1); // peças do cabelo balançam
    lencoPG.rotation.x=Math.max(0,Math.min(1.2,lfS*0.32))+Math.sin(fase*1.7)*0.12*(walkK+dashK)+Math.sin(tIdle*2)*0.04;
    // esticar no ar, achatar na aterrissagem e no dash
    const est=noAr?Math.min(1,Math.abs(vy)/13)*(1-dashK):0;
    const sy=1+0.12*est-0.25*pouso-0.12*dashK, sxz=1-0.06*est+0.12*pouso+0.04*dashK;
    heroi.scale.set(sxz,sy,sxz);
    // poeira
    if(dt>0){
      if(emDash && raioOn && (!emDashAnt || Math.random()<0.45)) relampagosDash(p,!emDashAnt?5:1);
      if(emDash && !emDashAnt){
        anelChoque(p.x-dirEsq.x*0.5,p.y+1.0,p.z-dirEsq.z*0.5,dirEsq.x,dirEsq.z,0,0.8,3.0);
        anelChoque(p.x-dirEsq.x*0.5,p.y+1.0,p.z-dirEsq.z*0.5,dirEsq.x,dirEsq.z,0.07,0.6,2.2);
        for(let i=0;i<8;i++) poeira(p.x-dirEsq.x*0.2,p.z-dirEsq.z*0.2,-dirEsq.x*(2+Math.random()*2)+(Math.random()-0.5)*2,-dirEsq.z*(2+Math.random()*2)+(Math.random()-0.5)*2,0.45,0.5+Math.random()*0.5);
      }
      if(emDash) for(let i=0;i<2;i++){
        const ang=Math.random()*6.283, r=0.35+Math.random()*0.8, atras=0.3+Math.random()*0.9;
        riscoVento(p.x-dirEsq.z*Math.cos(ang)*r-dirEsq.x*atras, p.y+1.0+Math.sin(ang)*r*0.8, p.z+dirEsq.x*Math.cos(ang)*r-dirEsq.z*atras, dirEsq.x, dirEsq.z);
      }
      if(emDash && !noAr && Math.random()<0.6) poeira(p.x-dirEsq.x*0.4+(Math.random()-0.5)*0.4,p.z-dirEsq.z*0.4+(Math.random()-0.5)*0.4,(Math.random()-0.5),(Math.random()-0.5),0.35,0.4);
      const passo=Math.floor(fase/Math.PI);
      if(andando && !emDash && walkK>0.5 && passo!==passoAnt) poeira(p.x+(Math.random()-0.5)*0.3,p.z+(Math.random()-0.5)*0.3,(Math.random()-0.5)*0.8,(Math.random()-0.5)*0.8,0.3,0.35);
      passoAnt=passo; emDashAnt=emDash;
    }
  }
  if(!armaEq && tAtq>0) bracoD.rotation.x=-1.5*Math.sin(Math.PI*(1-tAtq/durAtq));
  posarArmas(Q);
}
