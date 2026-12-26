// js/inimigos/boneco-ia.js
// IA do boneco de treino: espera, aviso, golpe, parry/área, morte e renascimento.

function atualizarBoneco(dt){
  const hp=heroi.position, bp=boneco.position;
  let dx=hp.x-bp.x, dz=hp.z-bp.z;
  const dist=Math.hypot(dx,dz)||0.001;
  if(hpB<=0){
    tRevive-=dt; boneco.rotation.x=Math.min(1.5,boneco.rotation.x+dt*5);
    burnT=0; congT=0; blocoG.visible=false; haloAtord.visible=false; for(const c of contornos) c.visible=false; onda.visible=false; ondaFill.visible=false;
    if(tRevive<=0 && alvoAtual===alvoBoneco){ hpB=MAXB; tSlow=0; atordB=0; atordado=false; boneco.rotation.x=0; estB='espera'; tB=1.5; }
    return;
  }
  if(dist<1.1 && hp.y<2.5){ hp.x=limitar(hp.x+dx/dist*(1.1-dist)); hp.z=limitar(hp.z+dz/dist*(1.1-dist)); dx=hp.x-bp.x; dz=hp.z-bp.z; }
  golpeDoJogador(dx,dz,dist);          // combate/acerto.js
  atualizarStatusBoneco(dt);           // elementos/status-boneco.js
  // comportamento do boneco: espera, avisa (vermelho), golpeia
  tB-=dt; tFlash=Math.max(0,tFlash-dt); tSlow=Math.max(0,tSlow-dt);
  if(atordado){
    tAtord=Math.max(0,tAtord-dt); atordB=100*tAtord/10;
    if(tAtord<=0){ atordado=false; atordB=0; tB=0.8; }
  }
  const ativo = alvoAtual===alvoBoneco || alvoAtual.alerta;
  if(ativo && !atordado && congT<=0 && (estB==='espera'||estB==='aviso')) boneco.rotation.y=Math.atan2(dx,dz);
  if(estB==='espera'){
    if(ativo && !atordado && congT<=0 && kbR.t<=0 && dist>2.8){ const vm=tSlow>0?3*lentoF:3; bp.x=limitar(bp.x+dx/dist*vm*dt); bp.z=limitar(bp.z+dz/dist*vm*dt); colidirParedes(bp); }
    if(ativo && !atordado && congT<=0 && dist<4.2 && tB<=0 && podeAtacar()){ tipoB = (arvore.parry && armaEq!=='arco' && Math.random()<0.4) ? 'parry' : 'area'; estB='aviso'; esqPerf=false; tB = tipoB==='area' ? 0.9 : 0.8; }
  }
  else if(estB==='aviso'){ if(tB<=0){ estB='golpe'; tB=tipoB==='area'?0.35:0.5; atingiuB=false; } }
  else if(estB==='golpe'){
    const area = tipoB==='area';
    if(!atingiuB && !esqPerf && (area || tB<0.2) && dist<(area?3.7:3.2) && tEsq<=0 && hp.y<1){
      tCombate=5; atingiuB=true; const dano=Math.max(1,Math.round(((area?140:190)-DEF)*(arOn&&tAr>0?1-porArma(magia('ar').reducao)/100:1)*multRecebido())); hpJ-=dano; carga=Math.max(0,carga-dano); info.textContent='Você levou '+dano+rotuloRelacao();
      hp.x=limitar(hp.x+dx/dist*1.2); hp.z=limitar(hp.z+dz/dist*1.2);
      if(hpJ<=0){ hpJ=VIDA_MAX; energia=ENERGIA_MAX; hp.set(...pontoRespawn()); }
    }
    if(tB<=0){ estB='espera'; tB=1.2; }
  }
  const durG = tipoB==='area' ? 0.35 : 0.5;
  bracoB.rotation.x = estB==='aviso' ? -1 : estB==='golpe' ? -1+2.2*Math.min(1,(durG-tB)/0.25) : 0;
  const brilho = armaEq!=='arco' && tipoB==='parry' && (estB==='aviso' || estB==='golpe');
  for(const c of contornos) c.visible = brilho;
  const pulso = 0.8+0.2*Math.sin(performance.now()/80);
  for(const m of matsC){ m.opacity = m.userData.base*pulso; m.color.setHex(tipoB==='area' ? 0xff3322 : 0xffe033); }
  corpoB.material.emissive.setHex(tFlash>0 ? 0xffffff : atordado ? (Math.sin(performance.now()/90)>0 ? 0x777777 : 0x444444) : tSlow>0 ? 0x1a4f9a : burnT>0 ? (Math.sin(performance.now()/120)>0 ? 0x5a2200 : 0x3a1400) : 0x000000);
  if(tipoB==='area' && estB==='aviso'){
    const prog = Math.max(0, Math.min(1, 1 - tB/0.9));
    onda.visible=true; onda.position.set(bp.x,0.05,bp.z); onda.scale.setScalar(3.7); onda.material.opacity=0.42+0.35*pulso;
    ondaFill.visible=true; ondaFill.position.set(bp.x,0.04,bp.z); ondaFill.scale.setScalar(0.4+3.3*prog); ondaFill.material.opacity=0.14+0.12*prog;
  } else if(tipoB==='area' && estB==='golpe'){
    const k=1-tB/0.35;
    onda.visible=true; onda.position.set(bp.x,0.05,bp.z); onda.scale.setScalar(0.5+3.2*k); onda.material.opacity=0.9*(1-k*0.6);
    ondaFill.visible=true; ondaFill.position.set(bp.x,0.04,bp.z); ondaFill.scale.setScalar(3.7); ondaFill.material.opacity=0.22*(1-k);
  } else { onda.visible=false; ondaFill.visible=false; }
  haloAtord.visible=atordado;
  if(atordado) haloAtord.rotation.y+=dt*4.5;
}

