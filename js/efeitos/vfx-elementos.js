// js/efeitos/vfx-elementos.js
// Setpieces 3D volumétricos e decalques de solo próprios de cada elemento:
// - Água: ondas quebrando em crista 3D (pool), jatos curvos pressurizados 3D, domos de respingo e maelstrom.
// - Terra: rochas/lajes fraturadas 3D com estratos e trincas sísmicas, poeira 3D e rachaduras.
// - Fogo: chamas 3D esculpidas com combustão volumétrica, domo térmico, fumaça 3D com brilho quente e anel de brasa.
// - Ar: fitas aerodinâmicas 3D com shader de correnteza, funis/tornados esculpidos e domos de pressão Fresnel.
// - Fusões (Gelo, Lava, Raio): cristais Fresnel 3D, basalto incandescente e relâmpagos ramificados.

// ==================== 1) DECALQUES NO SOLO (ANCORAGEM) ====================
const geoDecal = new THREE.PlaneGeometry(2, 2);
const poolDecals = []; let iDecal = 0;
for(let i=0;i<28;i++){
  const m = new THREE.Mesh(geoDecal, new THREE.MeshBasicMaterial({
    map:TEX_RACHADURA, color:0xffffff, transparent:true, opacity:0,
    blending:THREE.NormalBlending, depthWrite:false, fog:false
  }));
  m.rotation.x = -Math.PI/2;
  m.visible = false;
  m.userData = {t:0, max:1.5, s0:1, s1:1, op0:0.9, pulsar:false, gir:0, y:0.032};
  cena.add(m); poolDecals.push(m);
}
function _spawnDecal(tex, x, z, y, s0, s1, dur, op0, blend, pulsar, gir){
  const m = poolDecals[iDecal++%poolDecals.length];
  m.visible = true;
  m.position.set(x, y, z);
  m.rotation.set(-Math.PI/2, 0, Math.random()*6.283);
  m.material.map = tex;
  m.material.blending = blend || THREE.NormalBlending;
  m.material.color.setHex(0xffffff);
  m.material.opacity = op0;
  m.material.needsUpdate = true;
  const u = m.userData;
  u.t = u.max = dur; u.s0 = s0; u.s1 = s1; u.op0 = op0; u.pulsar = !!pulsar; u.gir = gir||0; u.y = y;
  m.scale.setScalar(s0);
  return m;
}
function vfxRachadura(x, z, esc, dur){
  return _spawnDecal(TEX_RACHADURA, x, z, 0.030, (esc||1.4)*0.82, esc||1.4, dur||2.6, 0.92, THREE.NormalBlending, false, 0);
}
function vfxFissuraLava(x, z, esc, dur){
  return _spawnDecal(TEX_RACHADURA_LAVA, x, z, 0.036, (esc||1.6)*0.75, esc||1.6, dur||2.4, 0.96, THREE.NormalBlending, true, 0);
}
function vfxPocaLava(x, z, esc, dur){
  return _spawnDecal(TEX_RACHADURA_LAVA, x, z, 0.033, (esc||0.45)*0.65, esc||0.45, dur||1.1, 0.85, THREE.NormalBlending, true, 0);
}
function vfxGeadaSolo(x, z, esc, dur){
  return _spawnDecal(TEX_GEADA, x, z, 0.034, (esc||1.5)*0.4, esc||1.5, dur||2.5, 0.9, THREE.NormalBlending, false, 0.12);
}
function vfxOndaAguaSolo(x, z, r0, r1, dur){
  return _spawnDecal(TEX_AGUA_ONDA, x, z, 0.042, r0||0.5, r1||3.2, dur||0.52, 0.90, THREE.NormalBlending, false, 0.55);
}

// ==================== 2) PILARES / LAJES DE ROCHA FRATURADA 3D (TERRA & LAVA) ====================
const _matRochaSismica = _registrarMatTempo(MAT_ROCHA_TERRA[0].clone());
_matRochaSismica.uniforms.uSismico.value = 0.88;
const poolRochas = []; let iRocha = 0;
for(let i=0;i<34;i++){
  const baseMat = MAT_ROCHA_TERRA[i % MAT_ROCHA_TERRA.length];
  const m = new THREE.Mesh(GEO_ROCHAS_3D[i % GEO_ROCHAS_3D.length], baseMat);
  m.visible = false;
  m.userData = {t:0, max:1.2, esp:0, sx:1, sy:1, sz:1, altMax:1, ehLava:false, baseMat, poeiraFeita:false, poeiraFim:false};
  cena.add(m); poolRochas.push(m);
}
function vfxRochaEmergir(x, z, escX, escY, escZ, incX, incZ, rotY, espera, dur, ehLava, sismico){
  const m = poolRochas[iRocha++%poolRochas.length];
  m.material = ehLava ? MAT_ROCHA_LAVA : (sismico ? _matRochaSismica : m.userData.baseMat);
  m.position.set(x, -escY*0.9, z);
  m.rotation.set(incX||0, rotY!==undefined?rotY:Math.random()*6.283, incZ||0);
  m.scale.set(escX, escY, escZ);
  m.visible = false;
  const u = m.userData;
  u.t = u.max = dur||1.15; u.esp = espera||0;
  u.sx = escX; u.sy = escY; u.sz = escZ; u.altMax = escY; u.ehLava = !!ehLava;
  u.poeiraFeita = false; u.poeiraFim = false;
}

// ==================== 3) ESPINHOS / CRISTAIS DE GELO 3D (FRESNEL) ====================
const geoEspGelo = new THREE.ConeGeometry(0.32, 1.85, 5);
geoEspGelo.translate(0, 0.90, 0);
const poolEspGelo = []; let iEspG = 0;
for(let i=0;i<26;i++){
  const m = new THREE.Mesh(geoEspGelo, MAT_CRISTAL_GELO);
  m.visible = false;
  m.userData = {t:0, max:1.05, esp:0, esc:1, quebrou:false};
  cena.add(m); poolEspGelo.push(m);
}
function vfxCristalEmergir(x, z, esc, incX, incZ, rotY, espera, dur){
  const m = poolEspGelo[iEspG++%poolEspGelo.length];
  m.position.set(x, -1.6*esc, z);
  m.rotation.set(incX||0, rotY||Math.random()*6.283, incZ||0);
  m.scale.set(esc*(0.75+Math.random()*0.45), esc*(0.8+Math.random()*0.55), esc*(0.75+Math.random()*0.45));
  m.visible = false;
  const u = m.userData;
  u.t = u.max = dur||1.05; u.esp = espera||0; u.esc = esc; u.quebrou = false;
}

// ==================== 4) FITAS AERODINÂMICAS 3D (AR & CORRENTES) ====================
const poolFitas = []; let iFita = 0;
for(let i=0;i<24;i++){
  const mat = _registrarMatTempo(MAT_VENTO_3D.clone());
  const m = new THREE.Mesh(i%3===0 ? GEO_FITA_ESPIRAL : GEO_FITA_3D, mat);
  m.visible = false;
  m.userData = {t:0, max:0.4, r0:0.8, r1:2.8, sy0:0.8, sy1:1.3, vy:1.2, vrot:10, mat, espera:0};
  cena.add(m); poolFitas.push(m);
}
function vfxFitaVento(x, y, z, r0, r1, vy, vrot, dur, incX, incZ, cor, espiral){
  const m = poolFitas[iFita++%poolFitas.length];
  m.geometry = espiral ? GEO_FITA_ESPIRAL : GEO_FITA_3D;
  m.visible = true;
  m.position.set(x, y, z);
  m.rotation.set(incX||0, Math.random()*6.283, incZ||0);
  const u = m.userData;
  u.mat.uniforms.uCor.value.setHex(cor||0xcffaf2);
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = 0.88;
  u.t = u.max = dur||0.42; u.r0 = r0||0.8; u.r1 = r1||2.8;
  u.sy0 = espiral ? 0.65 : 0.9; u.sy1 = espiral ? 1.55 : 1.15;
  u.vy = vy||1.0; u.vrot = vrot||11; u.espera = 0;
  m.scale.set(u.r0, u.sy0, u.r0);
}

// ==================== 5) ONDAS QUEBRANDO 3D DE ÁGUA (POOL MULTI-ONDA!) ====================
const poolTsunami = []; let iTsu = 0;
for(let i=0;i<4;i++){
  const mat = _registrarMatTempo(MAT_ONDA_AGUA.clone());
  const m = new THREE.Mesh(GEO_ONDA_CURVA, mat);
  m.visible = false;
  m.userData = {t:0, max:0.65, r0:0.8, r1:5.5, h:1.0, mat, vrot:0};
  cena.add(m); poolTsunami.push(m);
}
function vfxTsunami(x, z, r0, r1, alt, dur){
  const m = poolTsunami[iTsu++%poolTsunami.length];
  m.visible = true;
  m.position.set(x, -0.02, z);
  m.rotation.y = Math.random()*6.283;
  const u = m.userData;
  u.r0 = r0||0.8; u.r1 = r1||5.2; u.h = alt||1.0;
  u.t = u.max = dur||0.62;
  u.vrot = (Math.random()<0.5?1:-1) * 0.45;
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = 0;
  m.scale.set(u.r0, u.h*0.65, u.r0);
}

// ==================== 6) JATOS / CORRENTES CURVAS 3D DE ÁGUA ====================
const poolJatosAgua = []; let iJato = 0;
for(let i=0;i<16;i++){
  const mat = _registrarMatTempo(MAT_JATO_AGUA.clone());
  const m = new THREE.Mesh(GEO_JATO_3D, mat);
  m.visible = false;
  m.userData = {t:0, max:0.55, w:1, h:2.5, mat, splash:false, px:0, pz:0, curva:0.5};
  cena.add(m); poolJatosAgua.push(m);
}
function vfxJatoAgua3D(x, z, ang, larg, alt, curva, dur){
  const m = poolJatosAgua[iJato++%poolJatosAgua.length];
  m.visible = true;
  m.position.set(x, -0.05, z);
  m.rotation.set(0, ang!==undefined?ang:Math.random()*6.283, 0);
  const u = m.userData;
  u.w = larg||0.9; u.h = alt||2.6; u.curva = curva===undefined?0.45:curva;
  u.t = u.max = dur||0.56; u.splash = false; u.px = x; u.pz = z;
  u.mat.uniforms.uCurva.value = u.curva;
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = 0.9;
  m.scale.set(u.w, 0.2, u.w);
}

// ==================== 7) CHAMAS 3D VOLUMÉTRICAS (COMBUSTÃO REAL!) ====================
const poolChamas3D = []; let iCh3 = 0;
for(let i=0;i<26;i++){
  const mat = _registrarMatTempo(MAT_CHAMA_3D.clone());
  const m = new THREE.Mesh(GEO_CHAMA_3D, mat);
  m.visible = false;
  m.userData = {t:0, max:0.65, vx:0, vy:1.2, vz:0, s0:0.6, s1:1.2, h0:0.8, h1:2.0, vrot:2.5, mat, intens:1};
  cena.add(m); poolChamas3D.push(m);
}
function vfxChama3D(x, y, z, vx, vy, vz, s0, s1, h0, h1, dur, intens){
  const m = poolChamas3D[iCh3++%poolChamas3D.length];
  m.visible = true;
  m.position.set(x, y, z);
  m.rotation.set((Math.random()-0.5)*0.18, Math.random()*6.283, (Math.random()-0.5)*0.18);
  const u = m.userData;
  u.vx = vx||0; u.vy = vy===undefined?1.0:vy; u.vz = vz||0;
  u.s0 = s0||0.65; u.s1 = s1||1.15; u.h0 = h0||0.7; u.h1 = h1||1.9;
  u.t = u.max = dur||0.62; u.intens = intens||1.0;
  u.vrot = (Math.random()<0.5?1:-1) * (1.8 + Math.random()*2.6);
  u.mat.uniforms.uIntens.value = u.intens;
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = 0.94;
  m.scale.set(u.s0, u.h0, u.s0);
}

// ==================== 8) FUMAÇA 3D VOLUMÉTRICA (FULIGEM, POEIRA, NÉVOA) ====================
const poolFumaca3D = []; let iFu3 = 0;
for(let i=0;i<16;i++){
  const mat = _registrarMatTempo(MAT_FUMACA_3D.clone());
  const m = new THREE.Mesh(GEO_FUMACA_3D, mat);
  m.visible = false;
  m.userData = {t:0, max:1.1, vx:0, vy:1.4, vz:0, s0:0.4, s1:1.6, op0:0.75, vrot:1.0, mat};
  cena.add(m); poolFumaca3D.push(m);
}
function vfxFumaca3D(x, y, z, vx, vy, vz, cor, s0, s1, dur, op0, quente){
  const m = poolFumaca3D[iFu3++%poolFumaca3D.length];
  m.visible = true;
  m.position.set(x, y, z);
  m.rotation.set(Math.random()*6.283, Math.random()*6.283, Math.random()*6.283);
  const u = m.userData;
  u.vx = vx||0; u.vy = vy===undefined?1.2:vy; u.vz = vz||0;
  u.s0 = s0||0.45; u.s1 = s1||1.55; u.op0 = op0===undefined?0.72:op0;
  u.t = u.max = dur||1.05;
  u.vrot = (Math.random()-0.5)*1.8;
  u.mat.uniforms.uCor.value.setHex(cor||0x2d2320);
  u.mat.uniforms.uQuente.value = quente||0.0;
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = u.op0;
  m.scale.setScalar(u.s0);
}

// ==================== 9) FUNIL / VÓRTICE 3D (TORNADO, MAELSTROM, CICLONE DE FOGO) ====================
const poolFunis = []; let iFun = 0;
for(let i=0;i<6;i++){
  const mat = _registrarMatTempo(MAT_FUNIL_3D.clone());
  const m = new THREE.Mesh(GEO_FUNIL_3D, mat);
  m.visible = false;
  m.userData = {t:0, max:0.85, r0:0.6, r1:1.6, h:1.2, vrot:6.5, mat};
  cena.add(m); poolFunis.push(m);
}
function vfxFunil3D(x, z, modo, r0, r1, alt, dur, vrot){
  const m = poolFunis[iFun++%poolFunis.length];
  m.visible = true;
  m.position.set(x, 0.0, z);
  m.rotation.y = Math.random()*6.283;
  const u = m.userData;
  u.r0 = r0||0.6; u.r1 = r1||1.45; u.h = alt||1.15;
  u.t = u.max = dur||0.85; u.vrot = vrot||7.0;
  u.mat.uniforms.uModo.value = modo==='agua'?1:(modo==='fogo'?3:4);
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = 0.92;
  m.scale.set(u.r0, u.h*0.4, u.r0);
}

// ==================== 10) DOMO 3D DE EXPANSÃO / PRESSÃO / COMBUSTÃO ====================
const poolDomos3D = []; let iDom = 0;
const _DOMO_MODO = {nenhum:4, agua:1, terra:2, fogo:3, ar:4, gelo:5, lava:6, raio:7};
for(let i=0;i<10;i++){
  const mat = _registrarMatTempo(MAT_DOMO_3D.clone());
  const m = new THREE.Mesh(GEO_DOMO_3D, mat);
  m.visible = false;
  m.userData = {t:0, max:0.48, r0:0.4, r1:3.2, sy:0.85, op0:0.9, mat};
  cena.add(m); poolDomos3D.push(m);
}
function vfxDomo3D(x, z, ch, r0, r1, sy, dur, op0, yBase){
  const m = poolDomos3D[iDom++%poolDomos3D.length];
  m.visible = true;
  m.position.set(x, yBase||0.02, z);
  m.rotation.y = Math.random()*6.283;
  const u = m.userData;
  u.r0 = r0||0.45; u.r1 = r1||3.2; u.sy = sy||0.85;
  u.op0 = op0===undefined?0.9:op0;
  u.t = u.max = dur||0.48;
  u.mat.uniforms.uModo.value = _DOMO_MODO[ch] || 4;
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = u.op0;
  m.scale.set(u.r0, u.r0*u.sy, u.r0);
}

// ==================== 11) ANEL TÉRMICO DE COMBUSTÃO NO SOLO (FOGO) ====================
const poolTermico = []; let iTer = 0;
const _geoTermico = new THREE.PlaneGeometry(2, 2);
for(let i=0;i<6;i++){
  const mat = _registrarMatTempo(MAT_ANEL_TERMICO.clone());
  const m = new THREE.Mesh(_geoTermico, mat);
  m.rotation.x = -Math.PI/2;
  m.visible = false;
  m.userData = {t:0, max:1.4, r0:0.6, r1:3.6, mat};
  cena.add(m); poolTermico.push(m);
}
function vfxAnelTermico(x, z, r0, r1, dur){
  const m = poolTermico[iTer++%poolTermico.length];
  m.visible = true;
  m.position.set(x, 0.038, z);
  m.rotation.set(-Math.PI/2, 0, Math.random()*6.283);
  const u = m.userData;
  u.r0 = r0||0.6; u.r1 = r1||3.4; u.t = u.max = dur||1.4;
  u.mat.uniforms.uProg.value = 0;
  u.mat.uniforms.uOpacity.value = 0.94;
  m.scale.setScalar(u.r0);
}

// ==================== 12) COREOGRAFIAS BASE (NÍVEL 1 + BASE DE FUSÕES) ====================
// Nível 1 é contido, legível, 100% 3D e com identidade própria; níveis 2 e 3 evoluem em magias-visual.js!
function dispararSetpieceReforcado(ch, x, z, dirX, dirZ){
  const th = Math.atan2(dirX, dirZ);
  if(ch === 'agua'){
    // Nível 1: onda curva 3D contida + domo de respingo + 4 jatos curvos frontais
    vfxTsunami(x, z, 0.55, 2.9, 0.72, 0.48);
    vfxDomo3D(x, z, 'agua', 0.4, 2.0, 0.72, 0.36, 0.78);
    vfxOndaAguaSolo(x, z, 0.5, 3.0, 0.52);
    for(let i=0;i<4;i++){
      const a = th + (i-1.5)*0.55;
      vfxJatoAgua3D(x+Math.sin(a)*0.35, z+Math.cos(a)*0.35, a, 0.78, 1.9+Math.random()*0.6, 0.85, 0.48);
    }
    for(let i=0;i<10;i++){
      const a = Math.random()*6.283, sp = 1.6+Math.random()*3.2;
      vfxGota(x, 0.35, z, Math.cos(a)*sp, 3.8+Math.random()*3.2, Math.sin(a)*sp, i%2===0?0xeefbff:0x2eb6ff, 0.46, 0.20+Math.random()*0.12, 16, false);
    }
    vfxFumaca3D(x, 0.35, z, dirX*0.8, 0.6, dirZ*0.8, 0xd8f5ff, 0.5, 1.35, 0.55, 0.30, 0.0);
  }
  else if(ch === 'terra'){
    // Nível 1: cunha de 3 rochas fraturadas 3D + rachadura + poeira volumétrica densa
    vfxRachadura(x, z, 2.1, 2.8);
    for(let i=0;i<3;i++){
      const off = (i-1)*0.58;
      const rx = x + Math.cos(th)*off + dirX*(1-Math.abs(i-1))*0.35;
      const rz = z - Math.sin(th)*off + dirZ*(1-Math.abs(i-1))*0.35;
      const sc = i===1 ? 1.25 : 0.9;
      vfxRochaEmergir(rx, rz, sc*0.95, sc*1.45, sc*0.82, dirZ*0.28, -dirX*0.28, th+(i-1)*0.3, i*0.03, 1.15, false, false);
    }
    for(let i=0;i<4;i++){
      const a = Math.random()*6.283;
      vfxFumaca3D(x+Math.cos(a)*0.5, 0.28, z+Math.sin(a)*0.5, Math.cos(a)*1.4, 0.6+Math.random()*0.7, Math.sin(a)*1.4, 0x9b8063, 0.45, 1.25, 0.72, 0.55, 0.0);
    }
  }
  else if(ch === 'fogo'){
    // Nível 1: combustão 3D real (domo térmico + 4 línguas de chama 3D + fumaça escura + anel de brasa)
    vfxAnelTermico(x, z, 0.4, 2.2, 1.1);
    vfxDomo3D(x, z, 'fogo', 0.45, 2.0, 0.85, 0.36, 0.88);
    for(let i=0;i<4;i++){
      const a = th + (i/4)*6.283;
      const r = 0.25 + Math.random()*0.35;
      vfxChama3D(x+Math.cos(a)*r, 0.0, z+Math.sin(a)*r, Math.cos(a)*0.6, 0.9+Math.random()*0.8, Math.sin(a)*0.6, 0.52, 0.95, 0.65, 1.65+Math.random()*0.4, 0.56, 1.0);
    }
    vfxFumaca3D(x, 0.85, z, 0, 1.8, 0, 0x2c201e, 0.42, 1.35, 0.92, 0.52, 0.85);
    for(let i=0;i<6;i++){
      const a = Math.random()*6.283;
      vfxOrbe(x, 0.4, z, Math.cos(a)*2.2, 2.2+Math.random()*2.5, Math.sin(a)*2.2, 0xffd359, 0.55, 0.16, 0.02, -2.5, 1.4, 0, 3.0);
    }
  }
  else if(ch === 'ar'){
    // Nível 1: funil 3D contido + 3 fitas aerodinâmicas 3D + domo de pressão transparente
    vfxFunil3D(x, z, 'ar', 0.42, 1.05, 0.72, 0.52, 8.5);
    vfxDomo3D(x, z, 'ar', 0.35, 2.6, 0.72, 0.34, 0.72);
    for(let i=0;i<3;i++){
      vfxFitaVento(x, 0.28+i*0.42, z, 0.55+i*0.12, 2.5+i*0.3, 1.4+i*0.4, (i%2===0?1:-1)*13, 0.38+i*0.04, (Math.random()-0.5)*0.18, (Math.random()-0.5)*0.18, i%2===0?0xffffff:0x95f5e8, i===0);
    }
    for(let i=0;i<10;i++){
      const a = Math.random()*6.283, sp = 5.0+Math.random()*4;
      vfxRisco(x, 0.35+Math.random()*1.0, z, Math.cos(a)*sp, (Math.random()-0.2)*1.6, Math.sin(a)*sp, i%2===0?0xffffff:0x9ff5e8, 0.22, 0.55, 1.35, 0, 2.8);
    }
  }
  else if(ch === 'gelo'){
    vfxGeadaSolo(x, z, 2.3, 2.8);
    vfxDomo3D(x, z, 'gelo', 0.4, 2.3, 0.75, 0.38, 0.75);
    for(let i=0;i<6;i++){
      const a = th + (i-2.5)*0.32;
      const dist = 0.4 + (i%2)*0.45;
      const cx = x + Math.sin(a)*dist, cz = z + Math.cos(a)*dist;
      const sc = 0.85 + Math.random()*0.5;
      vfxCristalEmergir(cx, cz, sc, Math.cos(a)*0.34, -Math.sin(a)*0.34, a, i*0.03, 1.25);
    }
    for(let i=0;i<5;i++){
      const a = Math.random()*6.283;
      vfxFumaca3D(x+Math.cos(a)*0.8, 0.32, z+Math.sin(a)*0.8, Math.cos(a)*1.6, -0.15, Math.sin(a)*1.6, 0xd8f5ff, 0.45, 1.35, 0.85, 0.34, 0.0);
    }
  }
  else if(ch === 'lava'){
    vfxFissuraLava(x, z, 2.5, 3.0);
    vfxDomo3D(x, z, 'lava', 0.45, 2.4, 0.82, 0.40, 0.88);
    for(let i=0;i<5;i++){
      const a = Math.random()*6.283, r = 0.45 + Math.random()*1.0;
      const sc = 0.85 + Math.random()*0.55;
      vfxRochaEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc*0.9, sc*1.65, sc*0.85, (Math.random()-0.5)*0.4, (Math.random()-0.5)*0.4, a, i*0.035, 1.35, true, false);
    }
    for(let i=0;i<14;i++){
      const a = Math.random()*6.283, sp = 2.0+Math.random()*4.4;
      vfxGota(x, 0.4, z, Math.cos(a)*sp, 4.2+Math.random()*4.8, Math.sin(a)*sp, i%3===0?0xffe066:(i%3===1?0xff5212:0xb01804), 0.65+Math.random()*0.25, 0.28+Math.random()*0.2, 21, true);
    }
    for(let i=0;i<4;i++){
      const a = Math.random()*6.283;
      vfxFumaca3D(x+Math.cos(a)*0.6, 0.6, z+Math.sin(a)*0.6, Math.cos(a)*1.2, 1.8+Math.random()*1.2, Math.sin(a)*1.2, 0x261c1a, 0.45, 1.45, 0.9, 0.56, 0.85);
    }
  }
  else if(ch === 'raio'){
    vfxDomo3D(x, z, 'raio', 0.4, 2.8, 0.78, 0.28, 0.86);
    if(typeof relampagoCeu === 'function') relampagoCeu(x, z, 3);
    for(let i=0;i<6;i++){
      const a = i/6*6.283 + Math.random()*0.4;
      const r = 2.4 + Math.random()*1.4;
      relampago(x, 0.2, z, x+Math.cos(a)*r, 0.12, z+Math.sin(a)*r);
    }
  }
}

function dispararSetpieceUlt(ch, x, z){
  if(ch === 'agua'){
    vfxTsunami(x, z, 0.9, 4.8, 1.15, 0.64);
    vfxDomo3D(x, z, 'agua', 0.6, 3.6, 0.78, 0.48, 0.86);
    vfxOndaAguaSolo(x, z, 1.0, 5.4, 0.70);
    for(let i=0;i<6;i++){
      const a = i/6*6.283;
      vfxJatoAgua3D(x+Math.cos(a)*1.0, z+Math.sin(a)*1.0, Math.atan2(Math.cos(a), Math.sin(a)), 1.05, 2.8+Math.random()*0.8, 1.25, 0.62);
    }
    for(let i=0;i<18;i++){
      const a = Math.random()*6.283, sp = 2.6+Math.random()*5.0;
      vfxGota(x+Math.cos(a)*0.6, 0.45, z+Math.sin(a)*0.6, Math.cos(a)*sp, 4.8+Math.random()*4.8, Math.sin(a)*sp, i%3===0?0xeefbff:(i%3===1?0x3ec0ff:0x146fd8), 0.65, 0.28+Math.random()*0.18, 16, false);
    }
    for(let i=0;i<5;i++){
      const a = i/5*6.283;
      vfxFumaca3D(x+Math.cos(a)*1.2, 0.5, z+Math.sin(a)*1.2, Math.cos(a)*2.4, 1.0, Math.sin(a)*2.4, 0xdcf6ff, 0.6, 1.75, 0.75, 0.34, 0.0);
    }
  }
  else if(ch === 'terra'){
    vfxRachadura(x, z, 3.6, 3.6);
    vfxDomo3D(x, z, 'terra', 0.6, 3.4, 0.55, 0.45, 0.62);
    for(let i=0;i<6;i++){
      const a = i/6*6.283 + (Math.random()-0.5)*0.2;
      const r = 1.9 + Math.random()*0.7;
      const sc = 1.0 + Math.random()*0.45;
      vfxRochaEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc*1.05, sc*1.75, sc*0.85, Math.sin(a)*0.34, -Math.cos(a)*0.34, -a, i*0.03, 1.38, false, false);
    }
    for(let i=0;i<6;i++){
      const a = i/6*6.283;
      vfxFumaca3D(x+Math.cos(a)*1.1, 0.35, z+Math.sin(a)*1.1, Math.cos(a)*2.2, 0.85+Math.random()*0.8, Math.sin(a)*2.2, i%2===0?0xa68968:0x6d543c, 0.6, 1.85, 0.92, 0.62, 0.0);
    }
  }
  else if(ch === 'fogo'){
    vfxAnelTermico(x, z, 0.7, 3.8, 1.45);
    vfxDomo3D(x, z, 'fogo', 0.6, 3.4, 0.95, 0.50, 0.94);
    vfxChama3D(x, 0.0, z, 0, 0.8, 0, 1.1, 1.9, 1.2, 2.8, 0.78, 1.15);
    for(let i=0;i<6;i++){
      const a = i/6*6.283;
      const r = 1.15 + Math.random()*0.5;
      vfxChama3D(x+Math.cos(a)*r, 0.0, z+Math.sin(a)*r, Math.cos(a)*1.6, 1.2+Math.random()*1.0, Math.sin(a)*1.6, 0.68, 1.25, 0.8, 2.1, 0.68, 1.05);
    }
    for(let i=0;i<5;i++){
      const a = Math.random()*6.283;
      vfxFumaca3D(x+Math.cos(a)*1.0, 1.0+Math.random()*0.9, z+Math.sin(a)*1.0, Math.cos(a)*1.4, 2.2+Math.random()*1.6, Math.sin(a)*1.4, 0x2a1f1c, 0.58, 1.9, 1.15, 0.60, 0.9);
    }
  }
  else if(ch === 'ar'){
    vfxFunil3D(x, z, 'ar', 0.6, 1.75, 1.15, 0.78, 10.5);
    vfxDomo3D(x, z, 'ar', 0.6, 4.4, 0.82, 0.44, 0.80);
    for(let i=0;i<6;i++){
      vfxFitaVento(x, 0.35+i*0.48, z, 0.8+i*0.18, 4.2+i*0.35, 2.0+i*0.4, (i%2===0?1:-1)*15, 0.52+i*0.04, (Math.random()-0.5)*0.22, (Math.random()-0.5)*0.22, i%2===0?0xffffff:0x8ff4e8, i%2===0);
    }
    for(let i=0;i<18;i++){
      const a = Math.random()*6.283, sp = 6.5+Math.random()*5;
      vfxRisco(x, 0.5+Math.random()*1.6, z, Math.cos(a)*sp, (Math.random()-0.15)*2.6, Math.sin(a)*sp, i%2===0?0xffffff:0x9ff5e8, 0.28, 0.72, 1.65, 0, 2.4);
    }
  }
  else if(ch === 'gelo'){
    vfxGeadaSolo(x, z, 4.5, 3.8);
    vfxDomo3D(x, z, 'gelo', 0.6, 4.2, 0.80, 0.46, 0.78);
    for(let i=0;i<10;i++){
      const a = i/10*6.283;
      const r = 2.1 + (i%2)*1.0;
      const sc = 1.15 + (i%2)*0.45;
      vfxCristalEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc, Math.sin(a)*0.32, -Math.cos(a)*0.32, a, i*0.025, 1.55);
    }
    for(let i=0;i<6;i++){
      const a = i/6*6.283;
      vfxFumaca3D(x+Math.cos(a)*1.4, 0.45, z+Math.sin(a)*1.4, Math.cos(a)*2.6, -0.1, Math.sin(a)*2.6, 0xdcf6ff, 0.65, 1.9, 1.05, 0.42, 0.0);
    }
  }
  else if(ch === 'lava'){
    vfxFissuraLava(x, z, 4.6, 4.0);
    vfxDomo3D(x, z, 'lava', 0.7, 4.0, 0.90, 0.52, 0.90);
    for(let i=0;i<9;i++){
      const a = i/9*6.283 + (Math.random()-0.5)*0.22;
      const r = 2.0 + Math.random()*1.4;
      const sc = 1.15 + Math.random()*0.6;
      vfxRochaEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc, sc*2.0, sc*0.9, Math.sin(a)*0.35, -Math.cos(a)*0.35, -a, i*0.03, 1.65, true, false);
    }
    for(let i=0;i<22;i++){
      const a = Math.random()*6.283, sp = 2.5+Math.random()*6.2;
      vfxGota(x+Math.cos(a)*0.5, 0.5, z+Math.sin(a)*0.5, Math.cos(a)*sp, 5.5+Math.random()*5.8, Math.sin(a)*sp, i%3===0?0xffe066:(i%3===1?0xff4d12:0xa81604), 0.78, 0.34+Math.random()*0.22, 21, true);
    }
    for(let i=0;i<6;i++){
      const a = i/6*6.283;
      vfxFumaca3D(x+Math.cos(a)*1.4, 1.0+Math.random()*0.9, z+Math.sin(a)*1.4, Math.cos(a)*2.0, 2.2+Math.random()*1.6, Math.sin(a)*2.0, 0x261c1a, 0.65, 2.1, 1.15, 0.60, 0.9);
    }
  }
  else if(ch === 'raio'){
    vfxDomo3D(x, z, 'raio', 0.6, 4.6, 0.86, 0.36, 0.92);
    if(typeof relampagoCeu === 'function') relampagoCeu(x, z, 5);
    for(let i=0;i<8;i++){
      const a = i/8*6.283 + Math.random()*0.3;
      const r = 3.8 + Math.random()*2.0;
      relampago(x, 0.25, z, x+Math.cos(a)*r, 0.14, z+Math.sin(a)*r);
      if(i%2===0) relampago(x+Math.cos(a)*r, 0.14, z+Math.sin(a)*r, x+Math.cos(a+0.45)*r*1.15, 0.14, z+Math.sin(a+0.45)*r*1.15);
    }
  }
}

// ==================== 13) UPDATE DE TODOS OS POOLS 3D ====================
function atualizarVfxElementos(dt){
  if(dt<=0) return;
  const agora = performance.now()*0.001;

  for(const m of poolDecals){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 3);
    m.scale.setScalar(u.s0 + (u.s1 - u.s0)*ease);
    if(u.gir) m.rotation.z += u.gir*dt;
    let op = k < 0.08 ? k/0.08 : (k < 0.55 ? 1 : Math.pow(1 - (k-0.55)/0.45, 1.4));
    if(u.pulsar) op *= 0.82 + 0.18*Math.sin(agora*10 + m.id);
    m.material.opacity = op * u.op0;
  }

  for(const m of poolRochas){
    const u = m.userData; if(u.t <= 0) continue;
    if(u.esp > 0){ u.esp -= dt; continue; }
    m.visible = true; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    let hNorm = 0;
    if(k < 0.13){
      const e = k/0.13;
      // Overshoot seco transmitindo peso real!
      hNorm = 1 - Math.pow(1-e, 3) + Math.sin(e*Math.PI)*0.14;
      if(!u.poeiraFeita){
        u.poeiraFeita = true;
        vfxFumaca(m.position.x, 0.25, m.position.z, (Math.random()-0.5)*1.8, 1.1, (Math.random()-0.5)*1.8, u.ehLava?0x2b1e1b:0x9c8266, 0.58, 0.38, 1.35, 0.55, -0.3, 2.5);
      }
    } else if(k < 0.66){
      hNorm = 1.0;
    } else {
      const e = (k-0.66)/0.34;
      hNorm = 1 - e*e;
      if(!u.poeiraFim && e > 0.35){
        u.poeiraFim = true;
        vfxFumaca(m.position.x, 0.18, m.position.z, (Math.random()-0.5)*1.2, 0.55, (Math.random()-0.5)*1.2, u.ehLava?0x2b1e1b:0x8a7055, 0.55, 0.35, 1.1, 0.40, 0.0, 2.5);
      }
    }
    m.position.y = (-u.altMax*0.95) + u.altMax*0.95*hNorm;
  }

  for(const m of poolEspGelo){
    const u = m.userData; if(u.t <= 0) continue;
    if(u.esp > 0){ u.esp -= dt; continue; }
    m.visible = true; u.t -= dt;
    if(u.t <= 0){
      m.visible = false;
      if(!u.quebrou){
        u.quebrou = true;
        for(let i=0;i<3;i++){
          vfxCristal(m.position.x, 0.7*u.esc, m.position.z, (Math.random()-0.5)*4, 1.8+Math.random()*2.8, (Math.random()-0.5)*4, i===0?0xffffff:0x8be6ff, 0.45, 0.24, 15);
        }
      }
      continue;
    }
    const k = 1 - u.t/u.max;
    let hNorm = 0;
    if(k < 0.12) hNorm = 1 - Math.pow(1 - k/0.12, 3);
    else if(k < 0.78) hNorm = 1.0;
    else hNorm = 1 - (k-0.78)/0.22;
    m.position.y = (-1.6*u.esc) + (1.6*u.esc)*hNorm;
  }

  for(const m of poolFitas){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 3);
    const r = u.r0 + (u.r1 - u.r0)*ease;
    const sy = u.sy0 + (u.sy1 - u.sy0)*ease;
    m.scale.set(r, sy, r);
    m.position.y += u.vy*dt;
    m.rotation.y += u.vrot*dt;
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = Math.min(1, k*5.5) * Math.pow(1-k, 0.85) * 0.92;
  }

  for(const m of poolTsunami){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 2.4);
    const r = u.r0 + (u.r1 - u.r0)*ease;
    // Onda ergue rápido, quebra em altura máxima no meio e recolhe
    const hEnv = Math.sin(Math.min(1, k*1.12)*Math.PI*0.92);
    m.scale.set(r, u.h*(0.55 + hEnv*0.65), r);
    m.rotation.y += u.vrot*dt;
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = Math.min(1, k*5.0) * (1 - Math.pow(k, 1.65));
  }

  for(const m of poolJatosAgua){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ergue = k < 0.24 ? (1 - Math.pow(1 - k/0.24, 3)) : 1.0 - (k-0.24)*0.32;
    const wEnv = (0.75 + Math.sin(k*Math.PI)*0.45) * (1 - k*0.42);
    m.scale.set(u.w*wEnv, Math.max(0.05, u.h*ergue), u.w*wEnv);
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = Math.min(1, k*6.0) * Math.pow(1-k, 0.72) * 0.94;
    if(!u.splash && k > 0.26){
      u.splash = true;
      const sx = u.px + Math.sin(m.rotation.y)*u.curva*u.w;
      const sz = u.pz + Math.cos(m.rotation.y)*u.curva*u.w;
      vfxGota(sx, Math.min(3.5, u.h*0.85), sz, Math.sin(m.rotation.y)*2.4, 2.2, Math.cos(m.rotation.y)*2.4, 0xeefbff, 0.36, 0.24, 15, false);
    }
  }

  for(const m of poolChamas3D){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 2.2);
    m.position.x += u.vx*dt;
    m.position.y += u.vy*dt;
    m.position.z += u.vz*dt;
    u.vx *= Math.max(0, 1 - 1.8*dt);
    u.vz *= Math.max(0, 1 - 1.8*dt);
    m.rotation.y += u.vrot*dt;
    const sx = u.s0 + (u.s1 - u.s0)*Math.sin(k*Math.PI*0.8);
    const sy = u.h0 + (u.h1 - u.h0)*ease;
    m.scale.set(sx, sy, sx);
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = (k < 0.10 ? k/0.10 : Math.pow(1 - (k-0.10)/0.90, 0.95)) * 0.96;
  }

  for(const m of poolFumaca3D){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 2.2);
    m.position.x += u.vx*dt;
    m.position.y += u.vy*dt;
    m.position.z += u.vz*dt;
    u.vx *= Math.max(0, 1 - 2.0*dt);
    u.vz *= Math.max(0, 1 - 2.0*dt);
    m.rotation.y += u.vrot*dt;
    m.rotation.x += u.vrot*0.4*dt;
    m.scale.setScalar(u.s0 + (u.s1 - u.s0)*ease);
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = (k < 0.16 ? k/0.16 : Math.pow(1 - (k-0.16)/0.84, 1.15)) * u.op0;
  }

  for(const m of poolFunis){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const rise = k < 0.18 ? (1 - Math.pow(1 - k/0.18, 3)) : 1.0;
    const ease = 1 - Math.pow(1-k, 2.0);
    const r = u.r0 + (u.r1 - u.r0)*ease;
    m.scale.set(r, u.h*(0.2 + rise*0.95), r);
    m.rotation.y += u.vrot*dt;
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = Math.min(1, k*5.5) * Math.pow(1 - k, 0.72) * 0.90;
  }

  for(const m of poolDomos3D){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 3.0);
    const r = u.r0 + (u.r1 - u.r0)*ease;
    m.scale.set(r, r*u.sy*(1.0 - k*0.18), r);
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = Math.min(1, k*7.0) * Math.pow(1 - k, 0.95) * u.op0;
  }

  for(const m of poolTermico){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 2.6);
    m.scale.setScalar(u.r0 + (u.r1 - u.r0)*ease);
    u.mat.uniforms.uProg.value = k;
    u.mat.uniforms.uOpacity.value = Math.min(1, k*6.0) * Math.pow(1 - k, 0.85) * 0.94;
  }
}
