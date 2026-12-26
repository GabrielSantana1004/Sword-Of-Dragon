// js/efeitos/magias-visual.js
// VISUAL E PROGRESSÃO 3D DAS MAGIAS (Níveis 1, 2 e 3 + Fusões nível 3).
// Nada aqui altera dano, alcance, cooldown ou regras (os valores ficam em js/dados/niveis-magia.js).
//
// Cada nível evolui NÃO só em tamanho, mas em composição, densidade, comportamento e fases:
//   Nível 1: Manifestação 3D contida, limpa e legível (forma única coesa).
//   Nível 2: Múltiplas camadas 3D, turbulência interna, efeitos secundários e onda de expansão.
//   Nível 3: Coreografia cinematográfica em fases (formação -> liberação -> expansão -> impacto secundário -> dissipação).

const _fila=[];
function depois(seg,fn){ _fila.push({t:seg,fn}); }
function emCirculo(n,r,x,z,fn){ for(let i=0;i<n;i++){ const a=i/n*6.283; fn(x+Math.cos(a)*r, z+Math.sin(a)*r, a, i); } }
const _al=(a,b)=>a+Math.random()*(b-a);

// ---------- peças 3D reaproveitadas ----------
function jatoAgua(x,z,n,alt){
  const q = Math.max(2, Math.round(n*0.45));
  for(let i=0;i<q;i++){
    const a = _al(0,6.283);
    vfxJatoAgua3D(x+_al(-.25,.25), z+_al(-.25,.25), a, _al(0.55,0.92), _al(alt*0.26, alt*0.40), _al(0.45,1.05), _al(0.42,0.62));
  }
  for(let i=0;i<Math.min(8,n);i++){
    vfxGota(x+_al(-.2,.2),0.3,z+_al(-.2,.2),_al(-1.8,1.8),_al(alt*.55,alt*.95),_al(-1.8,1.8),i%3?0x2eb6ff:0xeefbff,0.6,_al(.20,.34),16,false);
  }
}
function rocha(x,z,a,sc,espera,lava,sismico){
  vfxRochaEmergir(x,z,sc,sc*1.9,sc*.85,Math.sin(a)*.32,-Math.cos(a)*.32,-a,espera||0,1.45,!!lava,!!sismico);
}
function gelo(x,z,a,sc,espera){
  vfxCristalEmergir(x,z,sc,Math.sin(a)*.3,-Math.cos(a)*.3,a,espera||0,1.4);
}
function colunaFogo(x,z,n,intens){
  const q = Math.max(2, Math.min(6, Math.round(n*0.35)));
  for(let i=0;i<q;i++){
    const a = _al(0,6.283), r = _al(0,0.35);
    vfxChama3D(x+Math.cos(a)*r, 0.0, z+Math.sin(a)*r, _al(-0.5,0.5), _al(0.8,1.8), _al(-0.5,0.5), _al(0.42,0.68), _al(0.85,1.35), _al(0.55,0.9), _al(1.6,2.5)+(intens||0)*0.4, _al(0.48,0.72), 0.95+(intens||0)*0.22);
  }
  if(Math.random()<0.75) vfxFumaca3D(x, 0.9, z, _al(-0.5,0.5), _al(1.6,2.6), _al(-0.5,0.5), 0x2c201d, 0.42, 1.35, 0.95, 0.50, 0.85);
}
function redemoinho(x,z,andares,r,cores){
  for(let i=0;i<andares;i++){
    depois(i*0.032,()=>vfxFitaVento(x, 0.25+i*0.42, z, r*0.32+i*0.08, r+i*0.26, 1.5+i*0.28, (i%2?-1:1)*15, 0.48, _al(-0.14,0.14), _al(-0.14,0.14), cores[i%cores.length], i%2===0));
  }
}
function magma(x,z,n,alt){
  for(let i=0;i<n;i++){
    const a=_al(0,6.283), s=_al(1.5,5);
    vfxGota(x,0.4,z,Math.cos(a)*s,_al(alt*.5,alt),Math.sin(a)*s,i%3===0?0xffe066:(i%3===1?0xff5212:0xb01804),0.85,_al(.26,.48),21,true);
  }
}

const VISUAL_MAGIAS={
  // ===================== ÁGUA: Nível 1 -> 2 -> 3 =====================
  agua1:{ escala:1.0, cor:0x42b8ff, cor2:0xdcf6ff, orbitas:1,
    impacto(x,z){
      vfxDomo3D(x,z,'agua',0.28,1.35,0.72,0.32,0.68);
      vfxJatoAgua3D(x,z,_al(0,6.283),0.56,1.35,0.55,0.38);
    },
    especial(x,z,u){
      // Nível 1 já recebeu a onda base em vfx-elementos.js; acrescenta só um acabamento fluido contido
      vfxOndaAguaSolo(x,z,0.35,u?4.4:2.6,0.46);
    }
  },
  agua2:{ escala:1.22, cor:0x2ea8ff, cor2:0xeefbff, orbitas:2,
    impacto(x,z){
      vfxDomo3D(x,z,'agua',0.35,1.9,0.78,0.38,0.80);
      vfxOndaAguaSolo(x,z,0.4,2.6,0.46);
      emCirculo(3,0.45,x,z,(px,pz,a)=>vfxJatoAgua3D(px,pz,a,0.66,1.75,0.85,0.44));
    },
    especial(x,z,u){
      // Fase 1: olho de vórtice puxando água
      vfxFunil3D(x,z,'agua',0.45,u?1.5:1.1,u?0.95:0.72,0.62,8.5);
      // Fase 2: segunda onda quebrando em crista + coroa de jatos curvos
      depois(0.16,()=>{
        vfxTsunami(x,z,0.7,u?6.4:4.2,u?1.55:1.1,0.62);
        emCirculo(u?7:5,u?3.2:2.0,x,z,(px,pz,a)=>vfxJatoAgua3D(px,pz,a,0.86,u?3.2:2.3,1.15,0.58));
      });
      // Fase 3: névoa densa rastejando sobre a água
      depois(0.30,()=>{
        emCirculo(u?6:4,u?2.8:1.8,x,z,(px,pz,a)=>vfxFumaca3D(px,0.4,pz,Math.cos(a)*1.8,0.55,Math.sin(a)*1.8,0xd8f5ff,0.55,1.65,0.78,0.34,0.0));
      });
    }
  },
  agua3:{ escala:1.45, cor:0x0b6cff, cor2:0xbdf6ff, orbitas:4,
    impacto(x,z){
      vfxDomo3D(x,z,'agua',0.42,2.4,0.82,0.42,0.88);
      vfxFunil3D(x,z,'agua',0.32,0.95,0.62,0.46,11.0);
      vfxOndaAguaSolo(x,z,0.5,3.5,0.56);
      emCirculo(5,0.55,x,z,(px,pz,a)=>vfxJatoAgua3D(px,pz,a,0.76,2.35,1.1,0.52));
    },
    especial(x,z,u){
      // Fase 1: maelstrom colossal + onda de pressão líquida
      vfxFunil3D(x,z,'agua',0.65,u?2.35:1.6,u?1.35:1.0,1.05,10.5);
      vfxDomo3D(x,z,'agua',0.7,u?4.8:3.3,0.75,0.52,0.86);
      // Fase 2: TRÊS ondas quebrando em sequência real (usando poolTsunami sem sobrescrever!)
      for(let k=0;k<3;k++){
        depois(0.12+k*0.19,()=>vfxTsunami(x,z,0.75+k*0.45,(u?5.6:3.8)+k*1.35,(u?1.5:1.05)+k*0.32,0.68));
      }
      // Fase 3: espiral de gêiseres 3D de alta pressão disparando em roda
      emCirculo(u?10:6,u?4.2:2.6,x,z,(px,pz,a,i)=>depois(0.10+i*0.045,()=>{
        vfxJatoAgua3D(px,pz,a,u?1.08:0.88,u?4.2:3.1,1.35,0.66);
        vfxOndaAguaSolo(px,pz,0.25,1.8,0.52);
        vfxGota(px,0.5,pz,Math.cos(a)*2.8,6.5,Math.sin(a)*2.8,0xeefbff,0.62,0.30,16,false);
      }));
      // Fase 4: ressaca de espuma e névoa costeira
      depois(0.46,()=>{
        sacudirCamera(0.22,0.26);
        emCirculo(u?6:4,u?3.6:2.2,x,z,(px,pz,a)=>vfxFumaca3D(px,0.45,pz,Math.cos(a)*2.2,0.75,Math.sin(a)*2.2,0xd8f5ff,0.68,2.1,0.95,0.36,0.0));
      });
    }
  },

  // ===================== TERRA: Nível 1 -> 2 -> 3 =====================
  terra1:{ escala:1.0, cor:0xc28a4f, cor2:0xf3e2c4, orbitas:1,
    impacto(x,z){
      emCirculo(2,0.62,x,z,(px,pz,a)=>rocha(px,pz,a,0.46,0,false,false));
      vfxFumaca3D(x,0.25,z,0,0.45,0,0x9c8266,0.38,1.05,0.58,0.48,0.0);
    },
    especial(x,z,u){
      vfxFumaca3D(x,0.28,z,0,0.5,0,0x8a6d50,0.5,u?1.9:1.35,0.78,0.52,0.0);
    }
  },
  terra2:{ escala:1.22, cor:0xc28a4f, cor2:0xf3e2c4, orbitas:2,
    impacto(x,z){
      emCirculo(4,0.88,x,z,(px,pz,a)=>rocha(px,pz,a,0.58,0,false,false));
      vfxDomo3D(x,z,'terra',0.35,1.8,0.50,0.38,0.55);
    },
    especial(x,z,u){
      // Fase 1: fissura profunda + onda de choque de poeira
      vfxRachadura(x,z,u?5.8:3.3,3.5);
      vfxDomo3D(x,z,'terra',0.5,u?4.4:2.9,0.52,0.48,0.64);
      // Fase 2: anel sísmico de lajes fraturadas emergindo em sequência
      emCirculo(u?9:6,u?4.6:2.6,x,z,(px,pz,a,i)=>rocha(px,pz,a,u?1.45:1.05,0.16+i*0.025,false,false));
      // Fase 3: poeira volumétrica rolando + pedregulhos voando
      depois(0.18,()=>{
        emCirculo(u?6:4,u?2.8:1.8,x,z,(px,pz,a)=>vfxFumaca3D(px,0.32,pz,Math.cos(a)*2.2,0.75,Math.sin(a)*2.2,0xa68968,0.55,1.75,0.92,0.58,0.0));
        for(let i=0;i<(u?12:7);i++){
          const a=_al(0,6.283), s=_al(2.5,5.5);
          vfxEstilha(x,0.35,z,Math.cos(a)*s,_al(4.2,7.2),Math.sin(a)*s,i%2?0x7d5a38:0x523b26,0,0.85,_al(0.9,1.5),22,true,'rocha');
        }
      });
    }
  },
  terra3:{ escala:1.45, cor:0xe0a24c, cor2:0xfff0c8, orbitas:4,
    impacto(x,z){
      emCirculo(6,1.08,x,z,(px,pz,a)=>rocha(px,pz,a,0.76,0,false,true));
      vfxRachadura(x,z,1.9,2.2);
      vfxDomo3D(x,z,'terra',0.4,2.3,0.55,0.42,0.62);
    },
    especial(x,z,u){
      // Fase 1: fissura tectônica massiva + tremor + monólito central com veios sísmicos!
      vfxRachadura(x,z,u?7.6:4.5,4.2);
      rocha(x,z,0,u?2.4:1.75,0.08,false,true);
      vfxDomo3D(x,z,'terra',0.6,u?5.2:3.5,0.58,0.54,0.68);
      // Fase 2: coroa interna de espinhos sísmicos inclinados
      emCirculo(u?8:6,u?2.8:1.9,x,z,(px,pz,a,i)=>depois(0.14,()=>rocha(px,pz,a,u?1.35:1.1,i*0.02,false,true)));
      // Fase 3: muralha externa colossal de placas tectônicas + chuva de detritos!
      emCirculo(u?12:8,u?5.4:3.4,x,z,(px,pz,a,i)=>depois(0.32,()=>rocha(px,pz,a,u?1.75:1.25,i*0.018,false,true)));
      depois(0.34,()=>{
        sacudirCamera(0.34,0.38);
        emCirculo(u?8:5,u?4.0:2.6,x,z,(px,pz,a)=>vfxFumaca3D(px,0.38,pz,Math.cos(a)*2.8,1.0,Math.sin(a)*2.8,0x8e7254,0.72,2.25,1.12,0.62,0.0));
        for(let i=0;i<(u?16:10);i++){
          const a=_al(0,6.283), s=_al(3.0,6.8);
          vfxEstilha(x,0.5,z,Math.cos(a)*s,_al(5.0,8.5),Math.sin(a)*s,i%3===0?0x9b7448:(i%3===1?0x6b4b2e:0x423020),0,0.95,_al(1.0,1.7),22,true,'rocha');
        }
      });
    }
  },

  // ===================== FOGO: Nível 1 -> 2 -> 3 =====================
  fogo1:{ escala:1.0, cor:0xff6414, cor2:0xffd359, orbitas:1,
    impacto(x,z){
      vfxChama3D(x,0.05,z,0,0.9,0,0.38,0.68,0.45,1.25,0.42,0.95);
      vfxDomo3D(x,z,'fogo',0.28,1.25,0.82,0.28,0.72);
    },
    especial(x,z,u){
      vfxAnelTermico(x,z,0.4,u?3.6:2.2,1.15);
    }
  },
  fogo2:{ escala:1.22, cor:0xff6414, cor2:0xffd359, orbitas:2,
    impacto(x,z){
      vfxDomo3D(x,z,'fogo',0.35,1.85,0.88,0.34,0.86);
      colunaFogo(x,z,7,0.8);
    },
    especial(x,z,u){
      // Fase 1: expansão térmica e anel de brasa no chão
      vfxAnelTermico(x,z,0.5,u?4.8:3.1,1.5);
      vfxDomo3D(x,z,'fogo',0.5,u?3.8:2.6,0.92,0.46,0.92);
      // Fase 2: coroa de línguas de chama 3D girando em espiral
      emCirculo(u?8:5,u?3.6:2.2,x,z,(px,pz,a,i)=>depois(0.10+i*0.03,()=>{
        vfxChama3D(px,0.0,pz,Math.cos(a)*0.8,1.1,Math.sin(a)*0.8,0.55,1.05,0.7,u?2.5:1.9,0.64,1.15);
      }));
      // Fase 3: pluma escura de fumaça 3D iluminada por baixo pelo fogo
      depois(0.24,()=>{
        emCirculo(u?5:3,u?2.2:1.4,x,z,(px,pz,a)=>vfxFumaca3D(px,1.1,pz,Math.cos(a)*1.2,2.2,Math.sin(a)*1.2,0x2a1f1c,0.55,1.85,1.1,0.58,0.92));
      });
    }
  },
  fogo3:{ escala:1.45, cor:0xff2a00, cor2:0xfff6c0, orbitas:4,
    impacto(x,z){
      vfxDomo3D(x,z,'fogo',0.42,2.45,0.95,0.38,0.94);
      vfxAnelTermico(x,z,0.35,2.2,1.25);
      colunaFogo(x,z,12,1.6);
    },
    especial(x,z,u){
      // Fase 1: anel de brasa incandescente + ciclone de fogo 3D central!
      vfxAnelTermico(x,z,0.7,u?6.4:4.1,1.85);
      vfxDomo3D(x,z,'fogo',0.6,u?4.8:3.2,0.98,0.52,0.96);
      vfxFunil3D(x,z,'fogo',0.55,u?2.0:1.4,u?1.35:1.0,0.95,9.0);
      // Fase 2: anel interno de pilares de chama 3D
      emCirculo(u?8:5,u?2.8:1.8,x,z,(px,pz,a,i)=>depois(0.08+i*0.03,()=>{
        vfxChama3D(px,0.0,pz,Math.cos(a)*1.0,1.25,Math.sin(a)*1.0,0.72,1.35,0.9,u?3.2:2.4,0.74,1.35);
      }));
      // Fase 3: detonação secundária em anel externo + nuvem de fuligem 3D
      emCirculo(u?10:6,u?5.1:3.2,x,z,(px,pz,a,i)=>depois(0.32+i*0.025,()=>{
        vfxChama3D(px,0.0,pz,Math.cos(a)*1.3,1.5,Math.sin(a)*1.3,0.68,1.3,0.8,u?2.9:2.2,0.68,1.25);
        if(i%2===0) vfxFumaca3D(px,1.2,pz,Math.cos(a)*1.4,2.6,Math.sin(a)*1.4,0x241917,0.62,2.15,1.25,0.64,0.95);
      }));
      // Fase 4: brasas em ascensão térmica
      depois(0.42,()=>{
        sacudirCamera(0.26,0.30);
        for(let i=0;i<(u?18:10);i++){
          const a=_al(0,6.283), r=_al(0.5,u?4.5:2.8);
          vfxOrbe(x+Math.cos(a)*r,0.4,z+Math.sin(a)*r,Math.cos(a)*1.2,_al(3.0,5.5),Math.sin(a)*1.2,i%2?0xffd359:0xff6414,0.95,_al(0.16,0.28),0.02,-3.2,1.2,0,3.5);
        }
      });
    }
  },

  // ===================== AR: Nível 1 -> 2 -> 3 =====================
  ar1:{ escala:1.0, cor:0x9ff5e8, cor2:0xffffff, orbitas:1,
    impacto(x,z){
      vfxFitaVento(x,0.95,z,0.35,1.55,0.2,15,0.26,0.35,-0.25,0xffffff,false);
    },
    especial(x,z,u){
      vfxFitaVento(x,0.45,z,0.5,u?3.2:2.1,1.6,14,0.38,0.12,0,0xcffaf2,true);
    }
  },
  ar2:{ escala:1.22, cor:0x9ff5e8, cor2:0xffffff, orbitas:3,
    impacto(x,z){
      vfxDomo3D(x,z,'ar',0.32,2.0,0.75,0.32,0.76);
      redemoinho(x,z,3,1.65,[0xffffff,0x9ff5e8]);
    },
    especial(x,z,u){
      // Fase 1: funil de vento 3D + onda de pressão transparente
      vfxFunil3D(x,z,'ar',0.48,u?1.95:1.35,u?1.2:0.9,0.78,10.0);
      vfxDomo3D(x,z,'ar',0.5,u?4.4:3.0,0.82,0.44,0.82);
      // Fase 2: fitas aerodinâmicas em contra-rotação subindo pelo ciclone
      depois(0.12,()=>redemoinho(x,z,u?6:4,u?3.6:2.4,[0xffffff,0x8ff4e8]));
    }
  },
  ar3:{ escala:1.45, cor:0x4dffd8, cor2:0xffffff, orbitas:6,
    impacto(x,z){
      vfxDomo3D(x,z,'ar',0.38,2.6,0.82,0.36,0.86);
      vfxFunil3D(x,z,'ar',0.34,1.1,0.72,0.48,13.0);
      redemoinho(x,z,5,2.2,[0xffffff,0x4dffd8]);
    },
    especial(x,z,u){
      // Fase 1: compressão atmosférica + funil principal colossal
      vfxDomo3D(x,z,'ar',0.65,u?6.0:4.1,0.88,0.52,0.92);
      vfxFunil3D(x,z,'ar',0.62,u?2.5:1.8,u?1.5:1.15,1.08,12.5);
      // Fase 2: vórtice em camadas contra-rotativas
      redemoinho(x,z,u?9:6,u?4.4:2.9,[0xffffff,0x4dffd8]);
      // Fase 3: satélites mini-tornados girando ao redor da tempestade!
      emCirculo(u?5:3,u?4.4:2.8,x,z,(px,pz,a,i)=>depois(0.18+i*0.05,()=>{
        vfxFunil3D(px,pz,'ar',0.28,0.85,u?0.9:0.68,0.68,14.0);
        vfxFitaVento(px,0.5,pz,0.4,1.8,1.8,(i%2?1:-1)*16,0.46,_al(-0.18,0.18),_al(-0.18,0.18),0xffffff,true);
      }));
      // Fase 4: riscos supersônicos rasgando o ambiente
      depois(0.28,()=>{
        for(let i=0;i<(u?24:14);i++){
          const a=_al(0,6.283), sp=_al(8,14);
          vfxRisco(x+Math.cos(a)*0.8,_al(0.3,2.4),z+Math.sin(a)*0.8,Math.cos(a)*sp,_al(-0.6,2.2),Math.sin(a)*sp,i%2?0xffffff:0x78ffe4,0.28,0.65,1.85,0,2.2);
        }
      });
    }
  },

  // ===================== FUSÕES NÍVEL 3 =====================
  gelo3:{ escala:1.4, cor:0x8be4ff, cor2:0xffffff, orbitas:5,
    impacto(x,z){ emCirculo(5,1,x,z,(px,pz,a)=>gelo(px,pz,a,0.6)); vfxGeadaSolo(x,z,1.8,1.8); vfxDomo3D(x,z,'gelo',0.4,2.1,0.75,0.36,0.74); },
    especial(x,z,u){
      vfxGeadaSolo(x,z,u?7:4,3.4); vfxDomo3D(x,z,'gelo',0.6,u?4.8:3.3,0.82,0.50,0.80); gelo(x,z,0,u?2.8:2,0.08);
      emCirculo(u?10:7,u?3:2,x,z,(px,pz,a,i)=>depois(0.14,()=>gelo(px,pz,a,1.1,i*0.02)));
      emCirculo(u?14:9,u?5.6:3.5,x,z,(px,pz,a,i)=>depois(0.34,()=>gelo(px,pz,a,u?1.7:1.2,i*0.015)));
      for(let i=0;i<(u?44:22);i++) vfxCristal(x+_al(-5,5),_al(3,6),z+_al(-5,5),_al(-.5,.5),_al(-2,-.5),_al(-.5,.5),i%2?0xffffff:0x8be6ff,1.4,_al(.12,.24),2);
    }
  },
  lava3:{ escala:1.4, cor:0xff3d12, cor2:0xffe26a, orbitas:5,
    impacto(x,z){ magma(x,z,14,8); vfxPocaLava(x,z,1.4,1.8); vfxDomo3D(x,z,'lava',0.4,2.2,0.85,0.38,0.88); },
    especial(x,z,u){
      vfxFissuraLava(x,z,u?7:4.2,3.6); vfxDomo3D(x,z,'lava',0.65,u?4.8:3.3,0.92,0.52,0.92); magma(x,z,u?32:22,12);
      emCirculo(u?10:7,u?3.2:2.2,x,z,(px,pz,a,i)=>depois(0.14,()=>rocha(px,pz,a,1.3,i*0.02,true,false)));
      emCirculo(u?9:6,u?5.4:3.6,x,z,(px,pz,a,i)=>depois(0.34+i*0.04,()=>{ magma(px,pz,10,11); vfxPocaLava(px,pz,1.3,2.4); }));
      depois(0.34,()=>sacudirCamera(0.3,0.4));
    }
  },
  raio3:{ escala:1.4, cor:0x4b8bff, cor2:0xffffff, orbitas:5,
    impacto(x,z){ relampagoCeu(x,z,2); vfxDomo3D(x,z,'raio',0.38,2.2,0.82,0.28,0.85); emCirculo(4,1.8,x,z,(px,pz)=>relampago(x,1,z,px,0.1,pz,1,0.16)); },
    especial(x,z,u){
      relampagoCeu(x,z,u?6:4); vfxDomo3D(x,z,'raio',0.6,u?5.2:3.6,0.88,0.38,0.90);
      emCirculo(u?10:6,u?5:3,x,z,(px,pz,a,i)=>depois(0.12+i*0.05,()=>{ relampagoCeu(px,pz,1); relampago(x,0.3,z,px,0.15,pz,1.2,0.18); }));
      depois(0.5,()=>{ pulsoVinheta('#7eb2ff',0.35,0.3); sacudirCamera(0.3,0.3); });
    }
  }
};

// ---------- ligação com o jogo ----------
function visualAtual(){ const ch=vfxChaveAtual(); return ch==='nenhum' ? null : (VISUAL_MAGIAS[ch+nivelMagia()]||null); }
function _aneis(v,x,z,r,dur){
  const nv = (typeof nivelMagia==='function') ? nivelMagia() : 1;
  if(nv < 2 || vfxChaveAtual()==='terra') return;
  vfxOndaSolo(x,z,v.cor,0.4,r,dur);
  if(nv >= 3) depois(0.09,()=>vfxOndaSolo(x,z,v.cor2,0.3,r*0.72,dur));
}
function _especial(x,z,ult){ const v=visualAtual(); if(!v) return; v.especial(x,z,ult); _aneis(v,x,z,ult?7.4:4.2,0.56); }

const _envolver=(orig,depoisDe)=>function(...a){ const r=orig.apply(this,a); depoisDe(...a); return r; };
dispararSetpieceReforcado=_envolver(dispararSetpieceReforcado,(ch,x,z)=>_especial(x,z,false));
dispararSetpieceUlt=_envolver(dispararSetpieceUlt,(ch,x,z)=>_especial(x,z,true));
vfxAoAcertar=_envolver(vfxAoAcertar,()=>{
  const v=visualAtual(); if(!v) return; const b=boneco.position;
  v.impacto(b.x,b.z); _aneis(v,b.x,b.z,2.5,0.34);
  if(armaEq!=='espada' && tipoAtq>=3) _especial(b.x,b.z,tipoAtq===4);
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
  fogo:(x,y,z,v)=>vfxChama3D(x,y-0.15,z,0,0.75,0,0.18,0.28,0.25,0.55,0.34,1.0),
  ar:(x,y,z,v)=>vfxRisco(x,y,z,-Math.sin(_orbA)*4,0.2,Math.cos(_orbA)*4,v.cor,0.22,0.5,1,0,2),
  gelo:(x,y,z)=>vfxCristal(x,y,z,0,0.2,0,0xcff5ff,0.45,0.17,0),
  lava:(x,y,z,v)=>vfxGota(x,y,z,0,0.8,0,v.cor,0.4,0.17,9,true),
  raio:(x,y,z,v)=>{ vfxRisco(x,y,z,_al(-3,3),_al(-2,3),_al(-3,3),v.cor2,0.14,0.6,0.6,0,1); if(Math.random()<0.15) relampago(x,y,z,x+_al(-.7,.7),y+_al(-.7,.7),z+_al(-.7,.7),0.6,0.1); }
};
atualizarVfxElementos=_envolver(atualizarVfxElementos,dt=>{
  if(dt<=0) return;
  for(let i=_fila.length-1;i>=0;i--){ const f=_fila[i]; if((f.t-=dt)<=0){ _fila.splice(i,1); f.fn(); } }
  const v=visualAtual(); if(!v) return;
  const el=vfxChaveAtual();
  _orbT-=dt; _orbA+=dt*3.2; if(_orbT>0) return;
  _orbT = el==='fogo' ? 0.14 : 0.06;
  const p=heroi.position;
  for(let i=0;i<v.orbitas;i++){
    const a=_orbA+i/v.orbitas*6.283;
    _PARTICULA[el](p.x+Math.cos(a)*1.05, p.y+0.35+0.5*(1+Math.sin(a*2)), p.z+Math.sin(a)*1.05, v);
  }
});
