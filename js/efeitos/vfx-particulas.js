// js/efeitos/vfx-particulas.js
// Pools especializados de partículas com silhueta, blending e física própria por elemento:
// riscos de velocidade, orbes sutis, fumaça/poeira/névoa (NormalBlending), chamas orgânicas,
// gotas alongadas (água/magma), cacos de cristal e estilhas 3D (rochas angulares + prismas de gelo).

const _vfxEixoZ = new THREE.Vector3(0,0,1);
const _vfxEixoY = new THREE.Vector3(0,1,0);
const _vfxTmp = new THREE.Vector3();
const _vfxCqInv = new THREE.Quaternion();

// 1) Riscos luminosos orientados à direção do movimento (faíscas, raios, vento, cortes finos)
const poolRiscos = []; let iRisco = 0;
const geoRiscoV = new THREE.BoxGeometry(0.032, 0.032, 1);
for(let i=0;i<90;i++){
  const m = new THREE.Mesh(geoRiscoV, new THREE.MeshBasicMaterial({
    color:0xffffff, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, depthWrite:false, fog:false
  }));
  m.visible=false; m.userData={v:new THREE.Vector3(), t:0, max:1, g:8, drag:2, larg:1, comp:1};
  cena.add(m); poolRiscos.push(m);
}
function vfxRisco(x,y,z,vx,vy,vz,cor,vida,larg,comp,grav,drag){
  const m = poolRiscos[iRisco++%poolRiscos.length];
  m.visible=true; m.position.set(x,y,z); m.material.color.setHex(cor);
  const u=m.userData; u.v.set(vx,vy,vz); u.t=u.max=vida||0.32;
  u.g=grav===undefined?10:grav; u.drag=drag===undefined?2.5:drag;
  u.larg=larg||1; u.comp=comp||1; m.material.opacity=1;
}

// 2) Orbes / brasas / brilho suave de apoio
const poolOrbes = []; let iOrbe = 0;
const geoOrbe = new THREE.PlaneGeometry(1,1);
for(let i=0;i<90;i++){
  const m = new THREE.Mesh(geoOrbe, new THREE.MeshBasicMaterial({
    map:TEX_BRILHO, color:0xffffff, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, depthWrite:false, fog:false
  }));
  m.visible=false; m.userData={v:new THREE.Vector3(), t:0, max:1, g:0, drag:1.5, s0:0.4, s1:0.05, tremor:0, onda:0};
  cena.add(m); poolOrbes.push(m);
}
function vfxOrbe(x,y,z,vx,vy,vz,cor,vida,s0,s1,grav,drag,tremor,onda){
  const m = poolOrbes[iOrbe++%poolOrbes.length];
  m.visible=true; m.position.set(x,y,z); m.material.color.setHex(cor);
  const u=m.userData; u.v.set(vx,vy,vz); u.t=u.max=vida||0.45;
  u.s0=s0||0.35; u.s1=s1===undefined?0.04:s1;
  u.g=grav===undefined?0:grav; u.drag=drag===undefined?1.6:drag; u.tremor=tremor||0; u.onda=onda||0;
  m.scale.setScalar(u.s0); m.material.opacity=1;
}

// 3) Fumaça / poeira / névoa fria / vapor (NormalBlending = contraste e volume real!)
const poolFumaca = []; let iFum = 0;
for(let i=0;i<72;i++){
  const m = new THREE.Mesh(geoOrbe, new THREE.MeshBasicMaterial({
    map:TEX_FUMACA, color:0x888888, transparent:true, opacity:0,
    blending:THREE.NormalBlending, depthWrite:false, fog:false
  }));
  m.visible=false; m.userData={v:new THREE.Vector3(), t:0, max:1, g:-0.5, drag:2.2, s0:0.35, s1:1.2, op0:0.55, rot:0, vrot:0};
  cena.add(m); poolFumaca.push(m);
}
function vfxFumaca(x,y,z,vx,vy,vz,cor,vida,s0,s1,op0,grav,drag){
  const m = poolFumaca[iFum++%poolFumaca.length];
  m.visible=true; m.position.set(x,y,z); m.material.color.setHex(cor);
  const u=m.userData; u.v.set(vx,vy,vz); u.t=u.max=vida||0.7;
  u.s0=s0||0.35; u.s1=s1||1.25; u.op0=op0===undefined?0.52:op0;
  u.g=grav===undefined?-0.6:grav; u.drag=drag===undefined?2.2:drag;
  u.rot=Math.random()*6.283; u.vrot=(Math.random()-0.5)*2.4;
  m.scale.setScalar(u.s0); m.material.opacity=u.op0;
}

// 4) Línguas de chama orgânicas (TEX_CHAMA)
const poolChamas = []; let iCha = 0;
for(let i=0;i<56;i++){
  const m = new THREE.Mesh(geoOrbe, new THREE.MeshBasicMaterial({
    map:TEX_CHAMA, color:0xffaa33, transparent:true, opacity:0,
    blending:THREE.NormalBlending, depthWrite:false, fog:false
  }));
  m.visible=false; m.userData={v:new THREE.Vector3(), t:0, max:1, s0:0.45, s1:0.95, drag:1.8, fase:0, wob:1};
  cena.add(m); poolChamas.push(m);
}
function vfxChama(x,y,z,vx,vy,vz,cor,vida,s0,s1,drag){
  const m = poolChamas[iCha++%poolChamas.length];
  m.visible=true; m.position.set(x,y,z); m.material.color.setHex(cor||0xffa236);
  const u=m.userData; u.v.set(vx,vy,vz); u.t=u.max=vida||0.42;
  u.s0=s0||0.42; u.s1=s1||0.95; u.drag=drag===undefined?1.6:drag;
  u.fase=Math.random()*6.283; u.wob=0.6+Math.random()*0.9;
  m.scale.set(u.s0*0.8, u.s0*1.25, 1); m.material.opacity=0.95;
}

// 5) Gotas / respingos alongados (água com espuma, magma viscoso)
const poolGotasV = []; let iGotV = 0;
for(let i=0;i<68;i++){
  const m = new THREE.Mesh(geoOrbe, new THREE.MeshBasicMaterial({
    map:TEX_GOTA, color:0x66ccff, transparent:true, opacity:0,
    blending:THREE.NormalBlending, depthWrite:false, fog:false, side:THREE.DoubleSide
  }));
  m.visible=false; m.userData={v:new THREE.Vector3(), t:0, max:1, g:16, drag:1.1, tam:0.26, ehLava:false, quicou:false};
  cena.add(m); poolGotasV.push(m);
}
function vfxGota(x,y,z,vx,vy,vz,cor,vida,tam,grav,ehLava){
  const m = poolGotasV[iGotV++%poolGotasV.length];
  m.visible=true; m.position.set(x,y,z); m.material.color.setHex(cor||0x7cd8ff);
  const u=m.userData; u.v.set(vx,vy,vz); u.t=u.max=vida||0.5;
  u.tam=tam||0.26; u.g=grav===undefined?16:grav; u.drag=ehLava?0.7:1.1; u.ehLava=!!ehLava; u.quicou=false;
  m.material.opacity=0.94;
}

// 6) Cacos planos brilhantes de cristal/gelo girando (TEX_CRISTAL)
const poolCristais = []; let iCri = 0;
for(let i=0;i<44;i++){
  const m = new THREE.Mesh(geoOrbe, new THREE.MeshBasicMaterial({
    map:TEX_CRISTAL, color:0xc8f4ff, transparent:true, opacity:0,
    blending:THREE.NormalBlending, depthWrite:false, fog:false, side:THREE.DoubleSide
  }));
  m.visible=false; m.userData={v:new THREE.Vector3(), t:0, max:1, g:14, drag:0.9, tam:0.24, rot:0, vrot:0};
  cena.add(m); poolCristais.push(m);
}
function vfxCristal(x,y,z,vx,vy,vz,cor,vida,tam,grav){
  const m = poolCristais[iCri++%poolCristais.length];
  m.visible=true; m.position.set(x,y,z); m.material.color.setHex(cor||0xcff5ff);
  const u=m.userData; u.v.set(vx,vy,vz); u.t=u.max=vida||0.52;
  u.tam=tam||0.24; u.g=grav===undefined?14:grav; u.drag=0.9;
  u.rot=Math.random()*6.283; u.vrot=(Math.random()-0.5)*16;
  m.material.opacity=0.95;
}

// 7) Estilhas 3D com volume e rotação — rochas fraturadas angulares (Terra/Lava) e prismas (Gelo)
const poolEstilhas = []; let iEst = 0;
const geoEstRocha = (typeof GEO_ROCHAS_3D!=='undefined' && GEO_ROCHAS_3D[1]) ? GEO_ROCHAS_3D[1] : new THREE.DodecahedronGeometry(0.11, 0);
const geoEstGelo  = new THREE.ConeGeometry(0.085, 0.30, 5);
const _estRochaEsc = (typeof GEO_ROCHAS_3D!=='undefined' && GEO_ROCHAS_3D[1]) ? 0.24 : 1.0;
for(let i=0;i<56;i++){
  const m = new THREE.Mesh(geoEstRocha, new THREE.MeshLambertMaterial({
    color:0xffffff, emissive:0x000000, transparent:true, opacity:1
  }));
  m.visible=false; m.userData={v:new THREE.Vector3(), r:new THREE.Vector3(), t:0, max:1, g:19, quicar:true, esc:1, forma:'rocha'};
  cena.add(m); poolEstilhas.push(m);
}
function vfxEstilha(x,y,z,vx,vy,vz,cor,emissivo,vida,esc,grav,quicar,forma){
  const m = poolEstilhas[iEst++%poolEstilhas.length];
  const f = forma==='gelo' ? 'gelo' : 'rocha';
  if(m.userData.forma !== f){ m.geometry = (f==='gelo'?geoEstGelo:geoEstRocha); m.userData.forma = f; }
  m.visible=true; m.position.set(x,y,z);
  m.material.color.setHex(cor); m.material.emissive.setHex(emissivo||0x000000); m.material.opacity=1;
  const u=m.userData; u.v.set(vx,vy,vz); u.t=u.max=vida||0.72;
  u.r.set((Math.random()-0.5)*14,(Math.random()-0.5)*14,(Math.random()-0.5)*14);
  u.esc=esc||1; u.g=grav===undefined?19:grav; u.quicar=quicar!==false;
  if(f==='gelo'){
    m.scale.set(u.esc*(0.65+Math.random()*0.45), u.esc*(0.9+Math.random()*0.8), u.esc*(0.65+Math.random()*0.45));
  } else {
    const s = u.esc * _estRochaEsc;
    m.scale.set(s*(0.7+Math.random()*0.7), s*(0.6+Math.random()*0.65), s*(0.6+Math.random()*0.7));
  }
}

// ==================== RAJADA ELEMENTAL DIFERENCIADA ====================
// Em vez de só trocar cor, cada elemento emite silhueta, blending e física próprias!
function vfxRajada(x,y,z,pal,qtd,forca,dirX,dirZ){
  const n = qtd || 14, f = forca || 6;
  const temDir = dirX!==undefined && dirZ!==undefined;
  const forma = pal.forma || 'aco';

  if(forma === 'fluido'){
    // ÁGUA: gotas alongadas direcionais + espuma/vapor (sem pedras nem raios neon!)
    const nG = Math.max(8, Math.round(n*1.1));
    for(let i=0;i<nG;i++){
      const a = Math.random()*6.283, sp = f*(0.35+Math.random()*0.75);
      const vx = Math.cos(a)*sp + (temDir?dirX*f*0.55:0);
      const vz = Math.sin(a)*sp + (temDir?dirZ*f*0.55:0);
      const vy = 2.2 + Math.random()*f*0.8;
      const cor = i%3===0 ? 0xeefbff : (i%3===1 ? 0x45c2ff : 0x1877dc);
      vfxGota(x,y,z, vx,vy,vz, cor, 0.36+Math.random()*0.28, 0.22+Math.random()*0.22, 16, false);
    }
    const nV = Math.max(3, Math.round(n*0.28));
    for(let i=0;i<nV;i++){
      const a = Math.random()*6.283, sp = f*(0.2+Math.random()*0.4);
      vfxFumaca(x+(Math.random()-0.5)*0.4, y+(Math.random()-0.5)*0.3, z+(Math.random()-0.5)*0.4,
        Math.cos(a)*sp, 0.8+Math.random()*1.4, Math.sin(a)*sp, 0xd8f5ff, 0.45+Math.random()*0.25, 0.3, 1.05, 0.32, 0.2, 3.0);
    }
  }
  else if(forma === 'pesado'){
    // TERRA: rochas angulares 3D quicando + nuvem densa de poeira (opaco, com peso!)
    const nR = Math.max(5, Math.round(n*0.55));
    for(let i=0;i<nR;i++){
      const a = Math.random()*6.283, sp = 2.0 + Math.random()*f*0.72;
      const cor = i%3===0 ? 0x9b7247 : (i%3===1 ? 0x6b4b2e : 0x4b3623);
      vfxEstilha(x,y,z, Math.cos(a)*sp+(temDir?dirX*2.4:0), 2.8+Math.random()*f*0.65, Math.sin(a)*sp+(temDir?dirZ*2.4:0),
        cor, 0x000000, 0.65+Math.random()*0.45, 0.85+Math.random()*0.95, 22, true, 'rocha');
    }
    const nP = Math.max(4, Math.round(n*0.42));
    for(let i=0;i<nP;i++){
      const a = Math.random()*6.283, sp = 1.2 + Math.random()*f*0.48;
      vfxFumaca(x+(Math.random()-0.5)*0.5, Math.max(0.18, y*0.65), z+(Math.random()-0.5)*0.5,
        Math.cos(a)*sp, 0.9+Math.random()*1.6, Math.sin(a)*sp, i%2===0?0xa68968:0x785e45, 0.55+Math.random()*0.4, 0.4, 1.55, 0.56, -0.4, 2.8);
    }
  }
  else if(forma === 'chama'){
    // FOGO: chamas 3D volumétricas + fumaça 3D escura de combustão + brasas em espiral!
    const nC3 = Math.max(2, Math.min(5, Math.round(n*0.20)));
    if(typeof vfxChama3D==='function'){
      for(let i=0;i<nC3;i++){
        const a = Math.random()*6.283, sp = f*(0.12+Math.random()*0.28);
        vfxChama3D(x+(Math.random()-0.5)*0.45, Math.max(0.05, y-0.3), z+(Math.random()-0.5)*0.45,
          Math.cos(a)*sp+(temDir?dirX*1.2:0), 0.9+Math.random()*1.1, Math.sin(a)*sp+(temDir?dirZ*1.2:0),
          0.32+Math.random()*0.18, 0.58+Math.random()*0.28, 0.42, 1.1+Math.random()*0.55, 0.38+Math.random()*0.18, 1.0);
      }
    } else {
      const nC = Math.max(4, Math.round(n*0.4));
      for(let i=0;i<nC;i++){
        const a = Math.random()*6.283, sp = f*(0.15+Math.random()*0.45);
        vfxChama(x+(Math.random()-0.5)*0.5, y+(Math.random()-0.5)*0.3, z+(Math.random()-0.5)*0.5,
          Math.cos(a)*sp+(temDir?dirX*1.8:0), 1.8+Math.random()*f*0.55, Math.sin(a)*sp+(temDir?dirZ*1.8:0),
          i%3===0?0xfff0a0:(i%3===1?0xff7b1c:0xdc2808), 0.34+Math.random()*0.26, 0.45+Math.random()*0.32, 0.95+Math.random()*0.45, 1.8);
      }
    }
    const nF = Math.max(2, Math.round(n*0.22));
    for(let i=0;i<nF;i++){
      const a = Math.random()*6.283, sp = 0.8+Math.random()*2.0;
      vfxFumaca(x+(Math.random()-0.5)*0.4, y+0.25, z+(Math.random()-0.5)*0.4,
        Math.cos(a)*sp, 1.8+Math.random()*2.0, Math.sin(a)*sp, 0x2c201e, 0.65+Math.random()*0.38, 0.32, 1.35, 0.52, -1.6, 1.6);
    }
    const nB = Math.max(4, Math.round(n*0.38));
    for(let i=0;i<nB;i++){
      const a = Math.random()*6.283, sp = f*(0.28+Math.random()*0.55);
      vfxOrbe(x,y,z, Math.cos(a)*sp, 2.0+Math.random()*3.8, Math.sin(a)*sp,
        i%2===0?0xffe47a:0xff6a1a, 0.45+Math.random()*0.35, 0.20+Math.random()*0.12, 0.02, -2.8, 1.4, 0, 3.2);
    }
  }
  else if(forma === 'vento'){
    // AR: riscos finíssimos velozes em espiral + véu leve de pressão (zero pedras/fumaça pesada!)
    for(let i=0;i<n;i++){
      const a = Math.random()*6.283, sp = f*(0.65+Math.random()*0.85);
      const vx = Math.cos(a)*sp + (temDir?dirX*f*0.7:0);
      const vz = Math.sin(a)*sp + (temDir?dirZ*f*0.7:0);
      const vy = (Math.random()-0.3)*f*0.35;
      vfxRisco(x,y,z, vx,vy,vz, i%2===0?0xffffff:0x8cf4e8, 0.20+Math.random()*0.18, 0.65, 1.35, 0, 3.0);
    }
    for(let i=0;i<Math.max(2, Math.round(n*0.22));i++){
      const a = Math.random()*6.283, sp = f*(0.25+Math.random()*0.35);
      vfxFumaca(x,y,z, Math.cos(a)*sp, 0.3+Math.random()*0.8, Math.sin(a)*sp, 0xd9fbf5, 0.35+Math.random()*0.2, 0.25, 1.0, 0.24, -0.3, 3.5);
    }
  }
  else if(forma === 'cristal'){
    // GELO: estacas/prismas 3D + cacos planos girando + névoa fria descendo rente ao chão!
    const nE = Math.max(4, Math.round(n*0.42));
    for(let i=0;i<nE;i++){
      const a = Math.random()*6.283, sp = 2.4+Math.random()*f*0.72;
      vfxEstilha(x,y,z, Math.cos(a)*sp+(temDir?dirX*2.0:0), 2.6+Math.random()*f*0.58, Math.sin(a)*sp+(temDir?dirZ*2.0:0),
        i%2===0?0xcbf6ff:0x66cfff, 0x2a78b8, 0.58+Math.random()*0.35, 0.85+Math.random()*0.75, 19, true, 'gelo');
    }
    const nC = Math.max(4, Math.round(n*0.45));
    for(let i=0;i<nC;i++){
      const a = Math.random()*6.283, sp = 2.0+Math.random()*f*0.65;
      vfxCristal(x,y,z, Math.cos(a)*sp, 1.8+Math.random()*3.8, Math.sin(a)*sp,
        i%2===0?0xffffff:0x8be6ff, 0.42+Math.random()*0.28, 0.24+Math.random()*0.2, 13);
    }
    for(let i=0;i<Math.max(3, Math.round(n*0.28));i++){
      const a = Math.random()*6.283, sp = 0.8+Math.random()*2.0;
      vfxFumaca(x+(Math.random()-0.5)*0.4, y, z+(Math.random()-0.5)*0.4,
        Math.cos(a)*sp, -0.35+Math.random()*0.5, Math.sin(a)*sp, 0xd8f5ff, 0.58+Math.random()*0.3, 0.35, 1.25, 0.34, 1.6, 2.2);
    }
  }
  else if(forma === 'magma'){
    // LAVA: rochas basálticas incandescentes + respingos pesados de magma + fumaça vulcânica escura!
    const nR = Math.max(4, Math.round(n*0.38));
    for(let i=0;i<nR;i++){
      const a = Math.random()*6.283, sp = 2.2+Math.random()*f*0.65;
      vfxEstilha(x,y,z, Math.cos(a)*sp+(temDir?dirX*1.8:0), 3.0+Math.random()*f*0.62, Math.sin(a)*sp+(temDir?dirZ*1.8:0),
        0x2a1410, i%2===0?0xff4810:0xcc2200, 0.65+Math.random()*0.4, 0.85+Math.random()*0.85, 22, true, 'rocha');
    }
    const nM = Math.max(5, Math.round(n*0.48));
    for(let i=0;i<nM;i++){
      const a = Math.random()*6.283, sp = f*(0.3+Math.random()*0.68);
      vfxGota(x,y,z, Math.cos(a)*sp, 2.8+Math.random()*f*0.68, Math.sin(a)*sp,
        i%3===0?0xffe066:(i%3===1?0xff5a14:0xb81a04), 0.45+Math.random()*0.3, 0.25+Math.random()*0.2, 21, true);
    }
    for(let i=0;i<Math.max(3, Math.round(n*0.26));i++){
      const a = Math.random()*6.283, sp = 0.8+Math.random()*2.0;
      vfxFumaca(x+(Math.random()-0.5)*0.4, y+0.2, z+(Math.random()-0.5)*0.4,
        Math.cos(a)*sp, 1.5+Math.random()*1.8, Math.sin(a)*sp, 0x261c1a, 0.68+Math.random()*0.38, 0.36, 1.45, 0.56, -1.2, 1.8);
    }
  }
  else if(forma === 'eletrico'){
    // RAIO: riscos elétricos ultra-rápidos e secos + tremor + núcleo brilhante breve
    for(let i=0;i<n;i++){
      const a = Math.random()*6.283, sp = f*(0.75+Math.random()*0.95);
      const vx = Math.cos(a)*sp + (temDir?dirX*f*0.5:0);
      const vz = Math.sin(a)*sp + (temDir?dirZ*f*0.5:0);
      const vy = (Math.random()-0.35)*f*0.75;
      vfxRisco(x,y,z, vx,vy,vz, i%3===0?0xffffff:(i%3===1?0x82b8ff:0x3672ff), 0.14+Math.random()*0.14, 0.95, 1.25, 0, 2.2);
    }
    for(let i=0;i<Math.max(3, Math.round(n*0.25));i++){
      const a = Math.random()*6.283, sp = f*(0.2+Math.random()*0.4);
      vfxOrbe(x,y,z, Math.cos(a)*sp, (Math.random()-0.2)*f*0.5, Math.sin(a)*sp,
        0xbcd8ff, 0.18+Math.random()*0.12, 0.32, 0.04, 0, 3.0, 4.5);
    }
  }
  else {
    // AÇO (sem elemento): faíscas metálicas secas e rápidas
    for(let i=0;i<n;i++){
      const a = Math.random()*6.283, sp = f*(0.5+Math.random()*0.85);
      const vx = Math.cos(a)*sp + (temDir?dirX*f*0.55:0);
      const vz = Math.sin(a)*sp + (temDir?dirZ*f*0.55:0);
      const vy = 1.2 + Math.random()*f*0.6;
      vfxRisco(x,y,z, vx,vy,vz, i%2===0?0xffffff:0xffe29c, 0.22+Math.random()*0.18, 0.8, 0.95, 14, 2.5);
    }
  }
}

// Aura contínua diferenciada ao redor da arma quando há elemento equipado
let _auraT = 0;
const _pAura = new THREE.Vector3();
function atualizarAuraArma(dt){
  if(dt<=0 || !armaEq) return;
  const ch = vfxChaveAtual();
  if(ch==='nenhum' && !(tAtq>0 && tipoAtq>=3)) return;
  const pal = VFX_PALETA[ch];
  _auraT -= dt;
  const carregando = tAtq>0 && (tipoAtq===3 || tipoAtq===4) && (1-tAtq/durAtq)<iniAtq;
  const passo = carregando ? 0.032 : (tAtq>0 ? 0.045 : 0.105);
  if(_auraT > 0) return;
  _auraT = passo;

  obterPontaArma(_pAura);
  const spr = carregando ? 0.52 : 0.24;
  const ox = _pAura.x + (Math.random()-0.5)*spr;
  const oy = _pAura.y + (Math.random()-0.5)*spr;
  const oz = _pAura.z + (Math.random()-0.5)*spr;

  if(ch==='raio'){
    vfxRisco(ox,oy,oz, (Math.random()-0.5)*5,(Math.random()-0.5)*4,(Math.random()-0.5)*5, Math.random()<0.45?0xffffff:pal.primaria, 0.12, 0.65, 0.55, 0, 1);
    if(carregando || Math.random()<0.30) relampago(ox,oy,oz, ox+(Math.random()-0.5)*0.95, oy+(Math.random()-0.5)*0.95, oz+(Math.random()-0.5)*0.95);
  } else if(ch==='fogo'){
    if(typeof vfxChama3D==='function' && Math.random()<0.65){
      vfxChama3D(ox,oy-0.12,oz, (Math.random()-0.5)*0.3, 0.6+Math.random()*0.6, (Math.random()-0.5)*0.3, carregando?0.24:0.15, carregando?0.38:0.24, 0.25, carregando?0.68:0.44, 0.28, carregando?1.2:0.95);
    } else {
      vfxOrbe(ox,oy,oz, (Math.random()-0.5)*0.5, 1.3+Math.random()*1.4, (Math.random()-0.5)*0.5, Math.random()<0.4?0xffe885:0xff6a14, 0.28, carregando?0.18:0.12, 0.02, -2.0, 1.8, 0, 2.5);
    }
    if(Math.random()<0.25) vfxFumaca(ox,oy+0.12,oz, (Math.random()-0.5)*0.3, 1.2, (Math.random()-0.5)*0.3, 0x302420, 0.48, 0.14, 0.42, 0.28, -1.2, 2);
  } else if(ch==='lava'){
    if(Math.random()<0.55) vfxGota(ox,oy,oz, (Math.random()-0.5)*0.9, 0.3+Math.random()*0.6, (Math.random()-0.5)*0.9, Math.random()<0.4?0xffe066:0xff4410, 0.36, carregando?0.20:0.13, 16, true);
    else vfxFumaca(ox,oy+0.1,oz, (Math.random()-0.5)*0.4, 1.0, (Math.random()-0.5)*0.4, 0x2a1f1c, 0.5, 0.16, 0.48, 0.34, -0.8, 2);
  } else if(ch==='gelo'){
    if(Math.random()<0.5) vfxCristal(ox,oy,oz, (Math.random()-0.5)*0.6, -0.2+Math.random()*0.6, (Math.random()-0.5)*0.6, Math.random()<0.45?0xffffff:0x8be6ff, 0.42, carregando?0.18:0.12, 3.5);
    else vfxFumaca(ox,oy,oz, (Math.random()-0.5)*0.4, -0.45, (Math.random()-0.5)*0.4, 0xd8f5ff, 0.48, 0.18, 0.52, 0.24, 1.2, 2);
  } else if(ch==='agua'){
    vfxGota(ox,oy,oz, (Math.random()-0.5)*0.9, 0.3+Math.random()*0.7, (Math.random()-0.5)*0.9, Math.random()<0.35?0xeefbff:0x36b8ff, 0.32, carregando?0.19:0.13, 11, false);
  } else if(ch==='terra'){
    if(Math.random()<0.6) vfxEstilha(ox,oy,oz, (Math.random()-0.5)*1.2, 0.6+Math.random()*0.9, (Math.random()-0.5)*1.2, 0x8f6840, 0x000000, 0.42, carregando?0.52:0.36, 9, false, 'rocha');
    else vfxFumaca(ox,oy,oz, (Math.random()-0.5)*0.6, 0.3, (Math.random()-0.5)*0.6, 0x9c8266, 0.42, 0.18, 0.52, 0.28, 0.3, 2);
  } else if(ch==='ar'){
    vfxRisco(ox,oy,oz, (Math.random()-0.5)*2.8, 0.3+Math.random()*0.8, (Math.random()-0.5)*2.8, Math.random()<0.5?0xffffff:0x96f4e8, 0.2, 0.45, 0.85, 0, 2.2);
  } else {
    vfxOrbe(ox,oy,oz, (Math.random()-0.5)*0.8, 0.4+Math.random()*0.8, (Math.random()-0.5)*0.8, pal.primaria, 0.28, 0.18, 0.02, -0.5, 2, 0);
  }
}

// ==================== UPDATE DE TODOS OS POOLS ====================
function atualizarVfxParticulas(dt){
  if(dt<=0) return;
  const cq = camera.quaternion;
  _vfxCqInv.copy(cq).invert();
  const agora = performance.now() * 0.001;

  for(const m of poolRiscos){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y -= u.g*dt;
    u.v.multiplyScalar(Math.max(0, 1 - u.drag*dt));
    m.position.addScaledVector(u.v, dt);
    const sp = u.v.length();
    if(sp>0.01){ _vfxTmp.copy(u.v).divideScalar(sp); m.quaternion.setFromUnitVectors(_vfxEixoZ, _vfxTmp); }
    const k = u.t/u.max;
    m.scale.set(u.larg*Math.min(1,k*1.8), u.larg*Math.min(1,k*1.8), Math.max(0.14, Math.min(2.2, sp*0.11*u.comp))*Math.min(1,k*1.4));
    m.material.opacity = Math.min(1, k*1.6);
  }

  for(const m of poolOrbes){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y -= u.g*dt;
    u.v.multiplyScalar(Math.max(0, 1 - u.drag*dt));
    if(u.tremor>0){ u.v.x+=(Math.random()-0.5)*u.tremor*14*dt; u.v.z+=(Math.random()-0.5)*u.tremor*14*dt; }
    if(u.onda>0){ u.v.x+=Math.sin(agora*9+m.id)*u.onda*dt; u.v.z+=Math.cos(agora*7+m.id)*u.onda*dt; }
    m.position.addScaledVector(u.v, dt);
    m.quaternion.copy(cq);
    const k = u.t/u.max;
    m.scale.setScalar(u.s1 + (u.s0 - u.s1)*k);
    m.material.opacity = Math.min(1, k*1.8) * 0.9;
  }

  for(const m of poolFumaca){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y -= u.g*dt;
    u.v.multiplyScalar(Math.max(0, 1 - u.drag*dt));
    m.position.addScaledVector(u.v, dt);
    if(m.position.y < 0.14){ m.position.y = 0.14; u.v.y = Math.max(0, u.v.y); }
    u.rot += u.vrot*dt;
    m.quaternion.copy(cq);
    m.rotateZ(u.rot);
    const k = 1 - u.t/u.max;
    const s = u.s0 + (u.s1 - u.s0)*(1 - Math.pow(1-k, 2));
    m.scale.setScalar(s);
    const env = k<0.15 ? (k/0.15) : Math.pow(1-(k-0.15)/0.85, 1.3);
    m.material.opacity = env * u.op0;
  }

  for(const m of poolChamas){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y += 2.6*dt; // empuxo quente
    u.v.x += Math.sin(agora*11*u.wob + u.fase)*1.8*dt;
    u.v.z += Math.cos(agora*10*u.wob + u.fase)*1.8*dt;
    u.v.multiplyScalar(Math.max(0, 1 - u.drag*dt));
    m.position.addScaledVector(u.v, dt);
    m.quaternion.copy(cq);
    m.rotateZ(Math.sin(agora*14 + u.fase)*0.18);
    const k = 1 - u.t/u.max;
    const s = u.s0 + (u.s1 - u.s0)*Math.sin(k*Math.PI*0.75);
    m.scale.set(s*0.82*(1-k*0.35), s*(1.15+k*0.5), 1);
    m.material.opacity = (k<0.12 ? k/0.12 : Math.pow(1-k, 1.15)) * 0.94;
  }

  for(const m of poolGotasV){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y -= u.g*dt;
    u.v.multiplyScalar(Math.max(0, 1 - u.drag*dt));
    m.position.addScaledVector(u.v, dt);
    // respingo no chão!
    if(m.position.y < 0.06 && u.v.y < 0){
      m.position.y = 0.06;
      if(!u.quicou){
        u.quicou = true;
        if(u.ehLava){
          u.v.set(u.v.x*0.25, 0.8, u.v.z*0.25); u.t = Math.min(u.t, 0.25);
          if(typeof vfxPocaLava === 'function') vfxPocaLava(m.position.x, m.position.z, 0.35+Math.random()*0.25, 0.85);
        } else {
          u.v.set(u.v.x*0.3, 1.2, u.v.z*0.3); u.t = Math.min(u.t, 0.16);
        }
      } else {
        m.visible = false; continue;
      }
    }
    // alinha a gota à direção do movimento no plano da tela (aspecto de splash real!)
    const sp = u.v.length();
    m.quaternion.copy(cq);
    if(sp > 0.25){
      _vfxTmp.copy(u.v).normalize().applyQuaternion(_vfxCqInv);
      m.rotateZ(Math.atan2(_vfxTmp.y, _vfxTmp.x) - Math.PI/2);
    }
    const along = Math.min(2.6, 1.0 + sp*0.14);
    const k = u.t/u.max;
    m.scale.set(u.tam*(0.7+0.3*k), u.tam*along, 1);
    m.material.opacity = Math.min(1, k*2.1) * 0.94;
  }

  for(const m of poolCristais){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y -= u.g*dt;
    u.v.multiplyScalar(Math.max(0, 1 - u.drag*dt));
    m.position.addScaledVector(u.v, dt);
    if(m.position.y < 0.06 && u.v.y < 0){ m.position.y = 0.06; u.v.y *= -0.35; u.v.x *= 0.6; u.v.z *= 0.6; u.vrot *= 0.5; }
    u.rot += u.vrot*dt;
    m.quaternion.copy(cq);
    m.rotateZ(u.rot);
    const k = u.t/u.max;
    m.scale.set(u.tam*0.75, u.tam*1.35, 1);
    m.material.opacity = Math.min(1, k*2.3) * 0.95;
  }

  for(const m of poolEstilhas){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y -= u.g*dt;
    m.position.addScaledVector(u.v, dt);
    if(u.quicar && m.position.y<0.07 && u.v.y<0){
      m.position.y=0.07; u.v.y*=-0.38; u.v.x*=0.58; u.v.z*=0.58; u.r.multiplyScalar(0.55);
    }
    m.rotation.x += u.r.x*dt; m.rotation.y += u.r.y*dt; m.rotation.z += u.r.z*dt;
    const k = u.t/u.max;
    m.material.opacity = Math.min(1, k*2.5);
  }
}
