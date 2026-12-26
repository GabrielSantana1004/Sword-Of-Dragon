// js/elementos/status-boneco.js
// Estados do inimigo vindos dos elementos: gelo (Fresnel + quebra com cacos), queimadura (chamas + fumaça + brasas) e empurrão (poeira pesada).

function atualizarStatusBoneco(dt){
  const bp=boneco.position;
  degeloT=Math.max(0,degeloT-dt);
  if(congT>0){
    congT-=dt; estB=(estB==='aviso'||estB==='golpe')?'espera':estB; if(estB==='espera') tB=Math.max(tB,0.4);
    blocoG.visible=true; blocoG.position.set(bp.x,1.6,bp.z);
    if(blocoG.userData.mat && blocoG.userData.mat.uniforms){
      blocoG.userData.mat.uniforms.uOpacity.value = 0.86 + 0.10*Math.sin(performance.now()/180);
    }
    if(blocoG.userData.geada){
      blocoG.userData.geada.rotation.z += dt*0.18;
    }
    // névoa fria descendo do bloco de gelo
    if(Math.random()<0.28) vfxFumaca(bp.x+(Math.random()-0.5)*1.4, 0.7+Math.random()*1.6, bp.z+(Math.random()-0.5)*1.4, (Math.random()-0.5)*0.4, -0.55, (Math.random()-0.5)*0.4, 0xdcf6ff, 0.65, 0.28, 0.95, 0.30, 0.8, 1.8);
    if(Math.random()<0.18) vfxCristal(bp.x+(Math.random()-0.5)*1.3, 0.5+Math.random()*2.0, bp.z+(Math.random()-0.5)*1.3, 0, -0.5, 0, 0xffffff, 0.42, 0.14, 1.2);
    if(congT<=0){ // o gelo quebra!
      blocoG.visible=false; degeloT=3; const q=Math.max(1,Math.round(ultDm*porArma(magia('gelo').quebra)/100)); hpB=Math.max(0,hpB-q); tFlash=0.15; info.textContent='Gelo quebrou: '+q;
      if(typeof vfxGeadaSolo==='function') vfxGeadaSolo(bp.x, bp.z, 2.2, 1.8);
      for(let i=0;i<14;i++) vfxEstilha(bp.x+(Math.random()-0.5)*1.1,0.5+Math.random()*2.1,bp.z+(Math.random()-0.5)*1.1,(Math.random()-0.5)*8,1.8+Math.random()*4.5,(Math.random()-0.5)*8,i%2===0?0xdcf6ff:0x68cfff,0x2a78b8,0.65+Math.random()*0.3,0.9+Math.random()*0.7,20,true,'gelo');
      for(let i=0;i<14;i++) pGelo(bp.x+(Math.random()-0.5)*1.2,0.5+Math.random()*2.2,bp.z+(Math.random()-0.5)*1.2,(Math.random()-0.5)*7,1.4+Math.random()*4,(Math.random()-0.5)*7,0.6);
      for(let i=0;i<8;i++){ const a=i/8*6.283; vfxFumaca(bp.x+Math.cos(a)*0.8, 0.6, bp.z+Math.sin(a)*0.8, Math.cos(a)*2.8, -0.2, Math.sin(a)*2.8, 0xdcf6ff, 0.72, 0.42, 1.55, 0.40, 1.1, 2.2); }
      vfxOndaSolo(bp.x,bp.z,0xbbeeff,0.6,3.8,0.40);
      pulsoLuzImpacto(bp.x,1.6,bp.z,0x99eeff,6.0,15,0.34);
      sacudirCamera(0.18,0.22);
      vfxNumero(bp.x,2.65,bp.z,'-'+q+' ❄','#b4f3ff','forte');
      if(hpB<=0) tRevive=2;
    }
  } else blocoG.visible=false;

  if(burnT>0){
    burnT-=dt; burnTick-=dt;
    // línguas de chama orgânicas + fumaça escura + brasas ondulando para cima
    if(Math.random()<0.42) vfxChama(bp.x+(Math.random()-0.5)*0.85, 0.35+Math.random()*1.5, bp.z+(Math.random()-0.5)*0.85, (Math.random()-0.5)*0.6, 1.6+Math.random()*1.8, (Math.random()-0.5)*0.6, Math.random()<0.35?0xffe885:0xff6b14, 0.36+Math.random()*0.18, 0.34, 0.78, 1.6);
    if(Math.random()<0.22) vfxFumaca(bp.x+(Math.random()-0.5)*0.7, 1.4+Math.random()*0.8, bp.z+(Math.random()-0.5)*0.7, (Math.random()-0.5)*0.5, 1.6+Math.random()*1.2, (Math.random()-0.5)*0.5, 0x2c201d, 0.65, 0.24, 0.92, 0.38, -1.3, 1.6);
    if(Math.random()<0.30) vfxOrbe(bp.x+(Math.random()-0.5)*0.8, 0.5+Math.random()*1.4, bp.z+(Math.random()-0.5)*0.8, (Math.random()-0.5)*0.9, 2.2+Math.random()*1.8, (Math.random()-0.5)*0.9, Math.random()<0.4?0xfff0a0:0xff741c, 0.48, 0.16, 0.02, -2.0, 1.4, 0, 3.0);
    if(burnRest>0 && (burnTick<=1e-6 || burnT<=1e-6)){
      burnTick+=burnInt; burnRest--; hpB=Math.max(0,hpB-burnDm); tFlash=0.08; info.textContent='Queimadura '+burnDm;
      vfxNumero(bp.x,2.3,bp.z,'-'+burnDm,'#ff9a40','status');
      pulsoLuzImpacto(bp.x,1.4,bp.z,0xff6b1a,2.8,8,0.18);
      if(hpB<=0){ tRevive=2; burnRest=0; }
      if(burnRest<=0) burnT=0;
    }
  }

  if(kbR.t>0){
    const p=Math.min(dt,kbR.t), f=(2*kbR.t-p)/kbR.T, s=p/kbR.T;
    bp.x=limitar(bp.x+kbR.dx*kbR.d*f*s); bp.z=limitar(bp.z+kbR.dz*kbR.d*f*s); kbR.t-=dt;
    if(Math.random()<0.72) vfxFumaca(bp.x+(Math.random()-0.5)*0.6, 0.22, bp.z+(Math.random()-0.5)*0.6, -kbR.dx*2.2+(Math.random()-0.5)*1.2, 0.5+Math.random()*0.6, -kbR.dz*2.2+(Math.random()-0.5)*1.2, 0x9c8266, 0.52, 0.34, 1.15, 0.54, 0.1, 2.5);
    if(Math.random()<0.45) vfxEstilha(bp.x+(Math.random()-0.5)*0.4, 0.18, bp.z+(Math.random()-0.5)*0.4, -kbR.dx*2+(Math.random()-0.5)*2, 1.6+Math.random()*1.5, -kbR.dz*2+(Math.random()-0.5)*2, 0x78593a, 0x000000, 0.42, 0.42, 20, true, 'rocha');
  }
}
