// js/combate/acerto.js
// Detecção do golpe do jogador no boneco e cálculo do dano.

function golpeDoJogador(dx,dz,dist){
  const hp=heroi.position, bp=boneco.position;
  if(tAtq>0 && !acertou){
    const t=1-tAtq/durAtq;
    if(t>iniAtq && t<fimAtq){
      const fx=Math.sin(heroi.rotation.y), fz=Math.cos(heroi.rotation.y);
      let along=-dx*fx-dz*fz, dentro=false;
      if(linhaAtq){
        let melhor=-1;
        for(const hy of [0.3,1.2,2.1]){
          const rx=bp.x-tiroO.x, ry=hy-tiroO.y, rz=bp.z-tiroO.z;
          const al=rx*tiroD.x+ry*tiroD.y+rz*tiroD.z;
          if(al<=0 || al>alcAtq) continue;
          const perp=Math.hypot(rx-tiroD.x*al, ry-tiroD.y*al, rz-tiroD.z*al);
          const larg=(armaEq==='arco' && tipoAtq===2) ? 0.6+al*0.2 : larguraAtq+0.55;
          if(perp<=larg && (melhor<0 || al<melhor)) melhor=al;
        }
        dentro = melhor>0; if(dentro) along=melhor;
      } else dentro = dist<alcAtq && along/dist>coneAtq;
      if(dentro){
        acertou=true; alvoFoco=alvoAtual; alvoAtual.focoAte=performance.now()+3000; alvoAtual.alerta=true;
        const choque = cineT<=0 && armaEq!=='arco' && tipoAtq!==4 && tipoB==='parry' && !esqPerf && ((estB==='aviso' && tB<=0.3) || (estB==='golpe' && tB>=0.2 && !atingiuB));
        if(choque){
          estB='espera'; tB=1.2; atingiuB=true;
          somarAtord(arvore.parry>=2?20:10);
          vfxParryChoque(hp,bp);
          iniciarCine(hp,bp); alvoCine=alvoAtual;
        } else {
          const base=ARMAS[armaEq] ? danoBase(armaEq,tipoAtq,dist/alcAtq) : ATQ_BASE*multAtq;   // desarmado: como antes
          golpeCritico=Math.random()*100<taxaCritAtual();
          const dm=Math.round((base+bonusElemental(armaEq))*(atordado?2:1)*(golpeCritico?1+danoCritAtual()/100:1)*multCausado()*multNoAr()); hpB=Math.max(0,hpB-dm); tFlash=0.12; somarAtord(dm*FORCA/100);   // Força: parte do dano vira atordoamento
          encerrarEsquivaPerfeita();
          efeitosElementaisNoAcerto(dm,dx,dz,dist);
          vfxAoAcertar(dm,dx,dz,dist);
          tCombate=5; if(tipoAtq!==4) carga=Math.min(MAXC,carga+dm); info.textContent=(golpeCritico?'Crítico! ':'')+'Você causou '+dm+rotuloRelacao();
          if(!terraOn){ bp.x=limitar(bp.x-dx/dist*0.6); bp.z=limitar(bp.z-dz/dist*0.6); }   // com Terra, vale só o empurrão da tabela
          if(hpB<=0) tRevive=2;
        }
      }
    }
  }
}
