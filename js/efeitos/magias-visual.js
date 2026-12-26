// js/efeitos/magias-visual.js
// VISUAL DAS MAGIAS SUPERIORES (elementos base nível 2 e 3, fusões nível 3).
// Nada aqui muda dano nem regras (os valores ficam em js/dados/niveis-magia.js): é só desenho, por cima do efeito original.
//
// Cada magia tem um bloco em VISUAL_MAGIAS. Para mudar o visual, mexa só no bloco dela:
//   escala            tamanho dos cortes da espada, do feixe do cajado e das flechas (1 = original)
//   cor, cor2         cores dos anéis de choque e da aura
//   orbitas           quantas partículas giram em volta do personagem
//   impacto(x,z)      desenhado em cada golpe que acerta
//   especial(x,z,u)   desenhado no Reforçado e na Ultimate (u = true na Ultimate)
// Ajuda: depois(segundos, função) agenda uma segunda onda; emCirculo(n, raio, x, z, função) repete em roda.

const _fila=[];
function depois(seg,fn){ _fila.push({t:seg,fn}); }
function emCirculo(n,r,x,z,fn){ for(let i=0;i<n;i++){ const a=i/n*6.283; fn(x+Math.cos(a)*r, z+Math.sin(a)*r, a, i); } }
const _al=(a,b)=>a+Math.random()*(b-a);

// ---------- peças reaproveitadas dos efeitos originais ----------
function jatoAgua(x,z,n,alt){ for(let i=0;i<n;i++) vfxGota(x+_al(-.2,.2),0.3,z+_al(-.2,.2),_al(-1,1),_al(alt*.6,alt),_al(-1,1),i%3?0x2eb6ff:0xeefbff,0.7,_al(.24,.42),16,false); }
function rocha(x,z,a,sc,espera,lava){ vfxRochaEmergir(x,z,sc,sc*2,sc*.85,Math.sin(a)*.3,-Math.cos(a)*.3,-a,espera||0,1.5,!!lava); }
function gelo(x,z,a,sc,espera){ vfxCristalEmergir(x,z,sc,Math.sin(a)*.3,-Math.cos(a)*.3,a,espera||0,1.4); }
function colunaFogo(x,z,n,cores){ for(let i=0;i<n;i++) vfxChama(x+_al(-.2,.2),0.3+i*0.12,z+_al(-.2,.2),_al(-.4,.4),_al(2.5,6),_al(-.4,.4),cores[i%cores.length],_al(.45,.75),0.6,1.3,1.4); }
function redemoinho(x,z,andares,r,cores){ for(let i=0;i<andares;i++) depois(i*0.035,()=>vfxFitaVento(x,0.25+i*0.45,z,r*.3+i*.1,r+i*.3,1.6+i*.3,(i%2?-1:1)*15,0.5,_al(-.12,.12),_al(-.12,.12),cores[i%cores.length])); }
function magma(x,z,n,alt){ for(let i=0;i<n;i++){ const a=_al(0,6.283), s=_al(1.5,5); vfxGota(x,0.4,z,Math.cos(a)*s,_al(alt*.5,alt),Math.sin(a)*s,i%3===0?0xffe066:(i%3===1?0xff5212:0xb01804),0.85,_al(.26,.48),21,true); } }

const VISUAL_MAGIAS={
  // ===================== ÁGUA =====================
  agua2:{ escala:1.2, cor:0x2ea8ff, cor2:0xeefbff, orbitas:2,
    impacto(x,z){ jatoAgua(x,z,8,5); vfxOndaAguaSolo(x,z,0.4,2.4,0.45); },
    especial(x,z,u){ depois(0.18,()=>{ vfxTsunami(x,z,0.8,u?7:4.5,u?1.8:1.2,0.6); emCirculo(u?8:5,u?3.6:2.2,x,z,(px,pz)=>jatoAgua(px,pz,5,8)); }); } },
  agua3:{ escala:1.45, cor:0x0b6cff, cor2:0xbdf6ff, orbitas:4,
    impacto(x,z){ jatoAgua(x,z,14,8); vfxOndaAguaSolo(x,z,0.5,3.4,0.55); },
    especial(x,z,u){ for(let k=0;k<3;k++) depois(0.14+k*0.2,()=>vfxTsunami(x,z,0.8+k*.4,(u?6:4)+k*1.4,(u?1.6:1.1)+k*.35,0.65));
      emCirculo(u?12:7,u?4.6:2.8,x,z,(px,pz,a,i)=>depois(0.1+i*0.04,()=>{ jatoAgua(px,pz,9,13); vfxOndaAguaSolo(px,pz,0.2,1.5,0.5); })); } },
  // ===================== TERRA =====================
  terra2:{ escala:1.2, cor:0xc28a4f, cor2:0xf3e2c4, orbitas:2,
    impacto(x,z){ emCirculo(4,0.9,x,z,(px,pz,a)=>rocha(px,pz,a,0.55)); },
    especial(x,z,u){ vfxRachadura(x,z,u?6:3.4,3.6); emCirculo(u?10:6,u?5:2.8,x,z,(px,pz,a,i)=>rocha(px,pz,a,u?1.5:1.1,0.2+i*0.02)); } },
  terra3:{ escala:1.45, cor:0xffb84a, cor2:0xfff0c8, orbitas:4,
    impacto(x,z){ emCirculo(6,1.1,x,z,(px,pz,a)=>rocha(px,pz,a,0.75)); vfxRachadura(x,z,1.8,2); },
    especial(x,z,u){ vfxRachadura(x,z,u?8:4.6,4.2); rocha(x,z,0,u?2.6:1.9,0.1);
      emCirculo(u?9:6,u?3:2,x,z,(px,pz,a,i)=>depois(0.15,()=>rocha(px,pz,a,1.2,i*0.02)));
      emCirculo(u?13:9,u?5.8:3.6,x,z,(px,pz,a,i)=>depois(0.36,()=>rocha(px,pz,a,u?1.8:1.3,i*0.015)));
      depois(0.36,()=>sacudirCamera(0.3,0.35)); } },
  // ===================== FOGO =====================
  fogo2:{ escala:1.2, cor:0xff6414, cor2:0xffd359, orbitas:2,
    impacto(x,z){ colunaFogo(x,z,8,[0xfff2a6,0xff7a1a,0xd92606]); },
    especial(x,z,u){ emCirculo(u?9:6,u?4:2.3,x,z,(px,pz,a,i)=>depois(0.12+i*0.025,()=>colunaFogo(px,pz,8,[0xfff2a6,0xff7a1a,0xd92606]))); } },
  fogo3:{ escala:1.45, cor:0xff2a00, cor2:0xfff6c0, orbitas:4,
    impacto(x,z){ colunaFogo(x,z,14,[0xffffff,0xffc020,0xff3a00]); vfxRachadura(x,z,1.4,1.6); },
    especial(x,z,u){ vfxRachadura(x,z,u?5.5:3.2,3); colunaFogo(x,z,u?26:18,[0xffffff,0xffd040,0xff3a00]);
      emCirculo(u?9:6,u?3:2,x,z,(px,pz,a,i)=>depois(0.08+i*0.03,()=>colunaFogo(px,pz,9,[0xfff2a6,0xff7a1a,0xd92606])));
      emCirculo(u?13:8,u?5.6:3.4,x,z,(px,pz,a,i)=>depois(0.4+i*0.02,()=>colunaFogo(px,pz,11,[0xffe066,0xff4a00,0x9a1000]))); } },
  // ===================== AR =====================
  ar2:{ escala:1.2, cor:0x9ff5e8, cor2:0xffffff, orbitas:3,
    impacto(x,z){ redemoinho(x,z,3,1.5,[0xffffff,0x9ff5e8]); },
    especial(x,z,u){ depois(0.12,()=>redemoinho(x,z,u?5:4,u?3.4:2.2,[0xffffff,0x95f5e8])); } },
  ar3:{ escala:1.45, cor:0x4dffd8, cor2:0xffffff, orbitas:6,
    impacto(x,z){ redemoinho(x,z,5,2,[0xffffff,0x4dffd8]); },
    especial(x,z,u){ redemoinho(x,z,u?11:7,u?4.5:2.8,[0xffffff,0x4dffd8]);
      emCirculo(u?6:4,u?4.8:3,x,z,(px,pz,a,i)=>depois(0.2+i*0.04,()=>redemoinho(px,pz,5,1.4,[0x4dffd8,0xffffff]))); } },
  // ===================== FUSÕES NÍVEL 3 =====================
  gelo3:{ escala:1.4, cor:0x8be4ff, cor2:0xffffff, orbitas:5,
    impacto(x,z){ emCirculo(5,1,x,z,(px,pz,a)=>gelo(px,pz,a,0.6)); vfxGeadaSolo(x,z,1.8,1.8); },
    especial(x,z,u){ vfxGeadaSolo(x,z,u?7:4,3.4); gelo(x,z,0,u?2.8:2,0.08);
      emCirculo(u?10:7,u?3:2,x,z,(px,pz,a,i)=>depois(0.14,()=>gelo(px,pz,a,1.1,i*0.02)));
      emCirculo(u?14:9,u?5.6:3.5,x,z,(px,pz,a,i)=>depois(0.34,()=>gelo(px,pz,a,u?1.7:1.2,i*0.015)));
      for(let i=0;i<(u?50:25);i++) vfxCristal(x+_al(-5,5),_al(3,6),z+_al(-5,5),_al(-.5,.5),_al(-2,-.5),_al(-.5,.5),i%2?0xffffff:0x8be6ff,1.4,_al(.12,.24),2); } },
  lava3:{ escala:1.4, cor:0xff3d12, cor2:0xffe26a, orbitas:5,
    impacto(x,z){ magma(x,z,14,8); vfxPocaLava(x,z,1.4,1.8); },
    especial(x,z,u){ vfxFissuraLava(x,z,u?7:4.2,3.6); magma(x,z,u?36:24,12);
      emCirculo(u?10:7,u?3.2:2.2,x,z,(px,pz,a,i)=>depois(0.14,()=>rocha(px,pz,a,1.3,i*0.02,true)));
      emCirculo(u?9:6,u?5.4:3.6,x,z,(px,pz,a,i)=>depois(0.34+i*0.04,()=>{ magma(px,pz,10,11); vfxPocaLava(px,pz,1.3,2.4); }));
      depois(0.34,()=>sacudirCamera(0.3,0.4)); } },
  raio3:{ escala:1.4, cor:0x4b8bff, cor2:0xffffff, orbitas:5,
    impacto(x,z){ relampagoCeu(x,z,2); emCirculo(4,1.8,x,z,(px,pz)=>relampago(x,1,z,px,0.1,pz,1,0.16)); },
    especial(x,z,u){ relampagoCeu(x,z,u?6:4);
      emCirculo(u?10:6,u?5:3,x,z,(px,pz,a,i)=>depois(0.12+i*0.05,()=>{ relampagoCeu(px,pz,1); relampago(x,0.3,z,px,0.15,pz,1.2,0.18); }));
      depois(0.5,()=>{ pulsoVinheta('#7eb2ff',0.35,0.3); sacudirCamera(0.3,0.3); }); } }
};

// ---------- ligação com o jogo ----------
// Magia superior em uso agora (null = nível 1, ou fusão nível 2: só o efeito original).
function visualAtual(){ const ch=vfxChaveAtual(); return ch==='nenhum' ? null : (VISUAL_MAGIAS[ch+nivelMagia()]||null); }
function _aneis(v,x,z,r,dur){ vfxOndaSolo(x,z,v.cor,0.4,r,dur); depois(0.09,()=>vfxOndaSolo(x,z,v.cor2,0.3,r*0.72,dur)); }
function _especial(x,z,ult){ const v=visualAtual(); if(!v) return; v.especial(x,z,ult); _aneis(v,x,z,ult?8:4.5,0.6); }

const _envolver=(orig,depoisDe)=>function(...a){ const r=orig.apply(this,a); depoisDe(...a); return r; };
dispararSetpieceReforcado=_envolver(dispararSetpieceReforcado,(ch,x,z)=>_especial(x,z,false));
dispararSetpieceUlt=_envolver(dispararSetpieceUlt,(ch,x,z)=>_especial(x,z,true));
vfxAoAcertar=_envolver(vfxAoAcertar,()=>{
  const v=visualAtual(); if(!v) return; const b=boneco.position;
  v.impacto(b.x,b.z); _aneis(v,b.x,b.z,2.6,0.35);
  if(armaEq!=='espada' && tipoAtq>=3) _especial(b.x,b.z,tipoAtq===4);   // cajado, arco e desarmado: o especial sai no alvo
});
atualizarFeixeVisual=_envolver(atualizarFeixeVisual,()=>{
  const v=visualAtual(); if(!v || !feixeGrupo.visible) return; const k=v.escala*v.escala;
  for(const m of [fxBeam,fxNuc]){ m.scale.x*=k; m.scale.y*=k; }
  fxMuzzle.scale.multiplyScalar(k); fxPontaImp.scale.multiplyScalar(k);
});
const _escalarFlecha=()=>{ const v=visualAtual(); if(v) flechas[(flI-1)%flechas.length].scale.multiplyScalar(v.escala); };
lancarFlecha=_envolver(lancarFlecha,_escalarFlecha);
lancarFlecha3=_envolver(lancarFlecha3,_escalarFlecha);

let _orbT=0, _orbA=0;
const _PARTICULA={
  agua:(x,y,z,v)=>vfxGota(x,y,z,0,0.6,0,v.cor,0.4,0.16,6,false),
  terra:(x,y,z)=>vfxEstilha(x,y,z,0,0.5,0,0x8f6840,0x000000,0.4,0.45,4,false,'rocha'),
  fogo:(x,y,z,v)=>vfxChama(x,y,z,0,1.2,0,v.cor,0.4,0.25,0.4,1.5),
  ar:(x,y,z,v)=>vfxRisco(x,y,z,-Math.sin(_orbA)*4,0.2,Math.cos(_orbA)*4,v.cor,0.22,0.5,1,0,2),
  gelo:(x,y,z)=>vfxCristal(x,y,z,0,0.2,0,0xcff5ff,0.45,0.17,0),
  lava:(x,y,z,v)=>vfxGota(x,y,z,0,0.8,0,v.cor,0.4,0.17,9,true),
  raio:(x,y,z,v)=>{ vfxRisco(x,y,z,_al(-3,3),_al(-2,3),_al(-3,3),v.cor2,0.14,0.6,0.6,0,1); if(Math.random()<0.15) relampago(x,y,z,x+_al(-.7,.7),y+_al(-.7,.7),z+_al(-.7,.7),0.6,0.1); }
};
atualizarVfxElementos=_envolver(atualizarVfxElementos,dt=>{
  if(dt<=0) return;
  for(let i=_fila.length-1;i>=0;i--){ const f=_fila[i]; if((f.t-=dt)<=0){ _fila.splice(i,1); f.fn(); } }
  const v=visualAtual(); if(!v) return;
  _orbT-=dt; _orbA+=dt*3.2; if(_orbT>0) return; _orbT=0.05;
  const p=heroi.position, el=vfxChaveAtual();
  for(let i=0;i<v.orbitas;i++){ const a=_orbA+i/v.orbitas*6.283; _PARTICULA[el](p.x+Math.cos(a)*1.05, p.y+0.35+0.5*(1+Math.sin(a*2)), p.z+Math.sin(a)*1.05, v); }
});
