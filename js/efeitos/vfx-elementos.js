// js/efeitos/vfx-elementos.js
// Setpieces 3D e decalques de solo próprios de cada elemento:
// rachaduras, fissuras/poças de lava, superfície congelada, ondas de espuma,
// espinhos/lajes de rocha 3D (Terra & Lava), cristais Fresnel 3D (Gelo),
// fitas/hélices de vento (Ar) e parede de tsunami (Água).

// ==================== 1) DECALQUES NO SOLO ====================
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
  return _spawnDecal(TEX_AGUA_ONDA, x, z, 0.042, r0||0.5, r1||3.2, dur||0.52, 0.92, THREE.NormalBlending, false, 0.55);
}

// ==================== 2) PILARES / LAJES DE ROCHA 3D (TERRA & LAVA) ====================
const geoRocha3D = new THREE.DodecahedronGeometry(0.46, 0);
geoRocha3D.translate(0, 0.28, 0); // pivô na base
const matRochaTerra = [
  new THREE.MeshLambertMaterial({color:0x7c5a3a}),
  new THREE.MeshLambertMaterial({color:0x5d432c}),
  new THREE.MeshLambertMaterial({color:0x936e48})
];
const poolRochas = []; let iRocha = 0;
for(let i=0;i<26;i++){
  const m = new THREE.Mesh(geoRocha3D, matRochaTerra[i%3]);
  m.visible = false;
  m.userData = {t:0, max:1.2, esp:0, sx:1, sy:1, sz:1, altMax:1, ehLava:false, baseMat:matRochaTerra[i%3], poeiraFeita:false};
  cena.add(m); poolRochas.push(m);
}
function vfxRochaEmergir(x, z, escX, escY, escZ, incX, incZ, rotY, espera, dur, ehLava){
  const m = poolRochas[iRocha++%poolRochas.length];
  m.material = ehLava ? MAT_ROCHA_LAVA : m.userData.baseMat;
  m.position.set(x, -escY*0.65, z);
  m.rotation.set(incX||0, rotY||Math.random()*6.283, incZ||0);
  m.scale.set(escX, escY, escZ);
  m.visible = false;
  const u = m.userData;
  u.t = u.max = dur||1.15; u.esp = espera||0;
  u.sx = escX; u.sy = escY; u.sz = escZ; u.altMax = escY; u.ehLava = !!ehLava; u.poeiraFeita = false;
}

// ==================== 3) ESPINHOS / CRISTAIS DE GELO 3D (FRESNEL) ====================
const geoEspGelo = new THREE.ConeGeometry(0.32, 1.85, 5);
geoEspGelo.translate(0, 0.90, 0); // pivô na base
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

// ==================== 4) FITAS DE VENTO 3D (AR) ====================
function _criarGeoFitaVento(raio, esp, ang){
  const g = new THREE.TorusGeometry(raio, esp, 4, 24, ang);
  g.rotateX(Math.PI/2);
  g.scale(1, 0.35, 1); // achata em lâmina/fita aerodinâmica
  return g;
}
const geoFitaVento = _criarGeoFitaVento(1.0, 0.055, Math.PI*1.35);
const poolFitas = []; let iFita = 0;
for(let i=0;i<16;i++){
  const m = new THREE.Mesh(geoFitaVento, new THREE.MeshBasicMaterial({
    color:0xcffaf2, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false
  }));
  m.visible = false;
  m.userData = {t:0, max:0.4, r0:0.8, r1:2.8, vy:1.2, vrot:10, incX:0, incZ:0};
  cena.add(m); poolFitas.push(m);
}
function vfxFitaVento(x, y, z, r0, r1, vy, vrot, dur, incX, incZ, cor){
  const m = poolFitas[iFita++%poolFitas.length];
  m.visible = true;
  m.position.set(x, y, z);
  m.rotation.set(incX||0, Math.random()*6.283, incZ||0);
  m.material.color.setHex(cor||0xcffaf2);
  m.material.opacity = 0.85;
  const u = m.userData;
  u.t = u.max = dur||0.38; u.r0 = r0||0.8; u.r1 = r1||2.8; u.vy = vy||1.0; u.vrot = vrot||11;
  m.scale.setScalar(u.r0);
}

// ==================== 5) PAREDE / TSUNAMI RADIAL DE ÁGUA ====================
const geoOndaTsunami = new THREE.CylinderGeometry(1.15, 0.92, 1.85, 32, 4, true);
geoOndaTsunami.translate(0, 0.9, 0);
const meshTsunami = new THREE.Mesh(geoOndaTsunami, MAT_ONDA_AGUA);
meshTsunami.visible = false;
cena.add(meshTsunami);
let _tsunamiT = 0, _tsunamiMax = 0.65, _tsunamiR0 = 0.8, _tsunamiR1 = 5.5, _tsunamiH = 1.0;

function vfxTsunami(x, z, r0, r1, alt, dur){
  meshTsunami.visible = true;
  meshTsunami.position.set(x, 0, z);
  _tsunamiR0 = r0||0.8; _tsunamiR1 = r1||5.2; _tsunamiH = alt||1.0;
  _tsunamiT = _tsunamiMax = dur||0.62;
}

// ==================== 6) COREOGRAFIAS DE REFORÇADO & ULTIMATE POR ELEMENTO ====================
function dispararSetpieceReforcado(ch, x, z, dirX, dirZ){
  const th = Math.atan2(dirX, dirZ);
  if(ch === 'agua'){
    vfxTsunami(x, z, 0.6, 3.6, 0.95, 0.52);
    vfxOndaAguaSolo(x, z, 0.8, 3.8, 0.62);
    vfxOndaAguaSolo(x, z, 0.5, 2.5, 0.45);
    for(let i=0;i<18;i++){
      const a = Math.random()*6.283, sp = 1.8+Math.random()*4.2;
      vfxGota(x, 0.4, z, Math.cos(a)*sp, 4.5+Math.random()*4.5, Math.sin(a)*sp, i%2===0?0xeefbff:0x2eb6ff, 0.55+Math.random()*0.25, 0.28+Math.random()*0.2, 16, false);
    }
    for(let i=0;i<8;i++){
      const a = Math.random()*6.283;
      vfxFumaca(x+Math.cos(a)*0.8, 0.5, z+Math.sin(a)*0.8, Math.cos(a)*2.2, 1.5+Math.random()*1.5, Math.sin(a)*2.2, 0xd8f5ff, 0.6, 0.45, 1.6, 0.36, 0.3, 2.5);
    }
  }
  else if(ch === 'terra'){
    vfxRachadura(x, z, 2.4, 3.2);
    // leque de 5 espinhos/lajes de rocha emergindo para frente!
    for(let i=0;i<5;i++){
      const off = (i-2)*0.48;
      const d = 0.2 + Math.abs(i-2)*0.25;
      const rx = x + Math.cos(th)*off + dirX*(1.2-d)*0.5;
      const rz = z - Math.sin(th)*off + dirZ*(1.2-d)*0.5;
      const sc = 0.95 + (2-Math.abs(i-2))*0.28;
      vfxRochaEmergir(rx, rz, sc*0.9, sc*1.75, sc*0.8, dirZ*0.32, -dirX*0.32, th, i*0.028, 1.25, false);
    }
    for(let i=0;i<10;i++){
      const a = Math.random()*6.283, sp = 1.6+Math.random()*3.4;
      vfxFumaca(x+Math.cos(a)*0.6, 0.25, z+Math.sin(a)*0.6, Math.cos(a)*sp, 0.9+Math.random()*1.6, Math.sin(a)*sp, 0x9b8063, 0.72+Math.random()*0.3, 0.55, 1.85, 0.6, -0.2, 2.6);
    }
  }
  else if(ch === 'fogo'){
    vfxRachadura(x, z, 1.8, 2.2);
    for(let i=0;i<14;i++){
      const a = Math.random()*6.283, r = Math.random()*0.9;
      vfxChama(x+Math.cos(a)*r, 0.35, z+Math.sin(a)*r, Math.cos(a)*1.8, 2.8+Math.random()*3.4, Math.sin(a)*1.8, i%3===0?0xfff2a6:(i%3===1?0xff7a1a:0xd92606), 0.48+Math.random()*0.25, 0.65, 1.45, 1.4);
    }
    for(let i=0;i<8;i++){
      const a = Math.random()*6.283, r = Math.random()*1.1;
      vfxFumaca(x+Math.cos(a)*r, 0.9+Math.random()*1.2, z+Math.sin(a)*r, Math.cos(a)*1.2, 2.2+Math.random()*2.0, Math.sin(a)*1.2, 0x2a1f1c, 0.85+Math.random()*0.3, 0.5, 1.85, 0.55, -1.5, 1.6);
    }
  }
  else if(ch === 'ar'){
    for(let i=0;i<5;i++){
      vfxFitaVento(x, 0.25+i*0.42, z, 0.6+i*0.15, 3.2+i*0.35, 1.8+i*0.5, (i%2===0?1:-1)*14, 0.42+i*0.04, (Math.random()-0.5)*0.22, (Math.random()-0.5)*0.22, i%2===0?0xffffff:0x95f5e8);
    }
    for(let i=0;i<18;i++){
      const a = Math.random()*6.283, sp = 5.5+Math.random()*5;
      vfxRisco(x, 0.4+Math.random()*1.2, z, Math.cos(a)*sp, (Math.random()-0.2)*2.0, Math.sin(a)*sp, i%2===0?0xffffff:0x9ff5e8, 0.26, 0.7, 1.5, 0, 2.8);
    }
  }
  else if(ch === 'gelo'){
    vfxGeadaSolo(x, z, 2.3, 2.8);
    // 6 estacas de gelo Fresnel inclinando para frente
    for(let i=0;i<6;i++){
      const a = th + (i-2.5)*0.32;
      const dist = 0.4 + (i%2)*0.45;
      const cx = x + Math.sin(a)*dist, cz = z + Math.cos(a)*dist;
      const sc = 0.85 + Math.random()*0.5;
      vfxCristalEmergir(cx, cz, sc, Math.cos(a)*0.34, -Math.sin(a)*0.34, a, i*0.03, 1.25);
    }
    for(let i=0;i<8;i++){
      const a = Math.random()*6.283;
      vfxFumaca(x+Math.cos(a)*0.9, 0.35, z+Math.sin(a)*0.9, Math.cos(a)*2.0, -0.1, Math.sin(a)*2.0, 0xd8f5ff, 0.85, 0.45, 1.65, 0.38, 1.2, 2.2);
    }
  }
  else if(ch === 'lava'){
    vfxFissuraLava(x, z, 2.5, 3.0);
    for(let i=0;i<5;i++){
      const a = Math.random()*6.283, r = 0.45 + Math.random()*1.0;
      const sc = 0.85 + Math.random()*0.55;
      vfxRochaEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc*0.9, sc*1.65, sc*0.85, (Math.random()-0.5)*0.4, (Math.random()-0.5)*0.4, a, i*0.035, 1.35, true);
    }
    for(let i=0;i<16;i++){
      const a = Math.random()*6.283, sp = 2.0+Math.random()*4.4;
      vfxGota(x, 0.4, z, Math.cos(a)*sp, 4.2+Math.random()*4.8, Math.sin(a)*sp, i%3===0?0xffe066:(i%3===1?0xff5212:0xb01804), 0.65+Math.random()*0.25, 0.28+Math.random()*0.2, 21, true);
    }
    for(let i=0;i<7;i++){
      const a = Math.random()*6.283;
      vfxFumaca(x+Math.cos(a)*0.6, 0.7, z+Math.sin(a)*0.6, Math.cos(a)*1.4, 2.0+Math.random()*1.8, Math.sin(a)*1.4, 0x261c1a, 0.85, 0.45, 1.75, 0.56, -1.2, 1.8);
    }
  }
  else if(ch === 'raio'){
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
    vfxTsunami(x, z, 1.0, 6.2, 1.55, 0.72);
    vfxOndaAguaSolo(x, z, 1.2, 6.8, 0.78);
    vfxOndaAguaSolo(x, z, 0.6, 4.8, 0.56);
    for(let i=0;i<30;i++){
      const a = Math.random()*6.283, sp = 3.0+Math.random()*6.5;
      vfxGota(x+Math.cos(a)*0.8, 0.5, z+Math.sin(a)*0.8, Math.cos(a)*sp, 5.5+Math.random()*5.8, Math.sin(a)*sp, i%3===0?0xeefbff:(i%3===1?0x3ec0ff:0x146fd8), 0.72, 0.34+Math.random()*0.22, 16, false);
    }
    for(let i=0;i<14;i++){
      const a = i/14*6.283;
      vfxFumaca(x+Math.cos(a)*1.6, 0.6, z+Math.sin(a)*1.6, Math.cos(a)*3.8, 1.6+Math.random()*1.5, Math.sin(a)*3.8, 0xdcf6ff, 0.78, 0.65, 2.3, 0.38, 0.2, 2.2);
    }
  }
  else if(ch === 'terra'){
    vfxRachadura(x, z, 4.6, 4.2);
    // anel tectônico de 10 lajes de rocha 3D!
    for(let i=0;i<10;i++){
      const a = i/10*6.283 + (Math.random()-0.5)*0.2;
      const r = 2.4 + Math.random()*1.2;
      const sc = 1.2 + Math.random()*0.65;
      vfxRochaEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc*1.05, sc*2.1, sc*0.85, Math.sin(a)*0.36, -Math.cos(a)*0.36, -a, i*0.025, 1.55, false);
    }
    for(let i=0;i<16;i++){
      const a = i/16*6.283, sp = 2.8+Math.random()*3.8;
      vfxFumaca(x+Math.cos(a)*1.4, 0.3, z+Math.sin(a)*1.4, Math.cos(a)*sp, 1.2+Math.random()*2.0, Math.sin(a)*sp, i%2===0?0xa68968:0x6d543c, 0.95+Math.random()*0.35, 0.75, 2.6, 0.64, -0.1, 2.2);
    }
  }
  else if(ch === 'fogo'){
    vfxRachadura(x, z, 3.6, 3.0);
    for(let i=0;i<24;i++){
      const a = Math.random()*6.283, r = Math.random()*2.2;
      vfxChama(x+Math.cos(a)*r, 0.4+Math.random()*0.8, z+Math.sin(a)*r, Math.cos(a)*3.5, 3.2+Math.random()*4.2, Math.sin(a)*3.5, i%3===0?0xfff2a6:(i%3===1?0xff7614:0xc81c04), 0.62+Math.random()*0.3, 0.85, 2.1, 1.4);
    }
    for(let i=0;i<14;i++){
      const a = Math.random()*6.283, r = Math.random()*1.8;
      vfxFumaca(x+Math.cos(a)*r, 1.2+Math.random()*1.6, z+Math.sin(a)*r, Math.cos(a)*2.2, 2.8+Math.random()*2.8, Math.sin(a)*2.2, 0x2a1f1c, 1.1+Math.random()*0.35, 0.7, 2.6, 0.62, -1.5, 1.5);
    }
  }
  else if(ch === 'ar'){
    for(let i=0;i<9;i++){
      vfxFitaVento(x, 0.35+i*0.52, z, 0.9+i*0.2, 5.4+i*0.45, 2.4+i*0.5, (i%2===0?1:-1)*15, 0.56+i*0.04, (Math.random()-0.5)*0.24, (Math.random()-0.5)*0.24, i%2===0?0xffffff:0x8ff4e8);
    }
    for(let i=0;i<26;i++){
      const a = Math.random()*6.283, sp = 7.5+Math.random()*6;
      vfxRisco(x, 0.5+Math.random()*1.8, z, Math.cos(a)*sp, (Math.random()-0.15)*3.0, Math.sin(a)*sp, i%2===0?0xffffff:0x9ff5e8, 0.32, 0.85, 1.75, 0, 2.4);
    }
  }
  else if(ch === 'gelo'){
    vfxGeadaSolo(x, z, 4.5, 3.8);
    // coroa radial de 10 grandes cristais Fresnel!
    for(let i=0;i<10;i++){
      const a = i/10*6.283;
      const r = 2.1 + (i%2)*1.0;
      const sc = 1.15 + (i%2)*0.45;
      vfxCristalEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc, Math.sin(a)*0.32, -Math.cos(a)*0.32, a, i*0.025, 1.55);
    }
    for(let i=0;i<14;i++){
      const a = i/14*6.283;
      vfxFumaca(x+Math.cos(a)*1.4, 0.45, z+Math.sin(a)*1.4, Math.cos(a)*3.5, 0.0, Math.sin(a)*3.5, 0xdcf6ff, 1.05, 0.65, 2.35, 0.44, 1.0, 2.0);
    }
  }
  else if(ch === 'lava'){
    vfxFissuraLava(x, z, 4.6, 4.0);
    for(let i=0;i<9;i++){
      const a = i/9*6.283 + (Math.random()-0.5)*0.22;
      const r = 2.0 + Math.random()*1.4;
      const sc = 1.15 + Math.random()*0.6;
      vfxRochaEmergir(x+Math.cos(a)*r, z+Math.sin(a)*r, sc, sc*2.0, sc*0.9, Math.sin(a)*0.35, -Math.cos(a)*0.35, -a, i*0.03, 1.65, true);
    }
    for(let i=0;i<26;i++){
      const a = Math.random()*6.283, sp = 2.5+Math.random()*6.2;
      vfxGota(x+Math.cos(a)*0.5, 0.5, z+Math.sin(a)*0.5, Math.cos(a)*sp, 5.5+Math.random()*5.8, Math.sin(a)*sp, i%3===0?0xffe066:(i%3===1?0xff4d12:0xa81604), 0.78, 0.34+Math.random()*0.22, 21, true);
    }
    for(let i=0;i<14;i++){
      const a = Math.random()*6.283;
      vfxFumaca(x+Math.cos(a)*1.4, 1.0+Math.random()*1.2, z+Math.sin(a)*1.4, Math.cos(a)*2.2, 2.5+Math.random()*2.5, Math.sin(a)*2.2, 0x261c1a, 1.15, 0.65, 2.5, 0.6, -1.2, 1.6);
    }
  }
  else if(ch === 'raio'){
    if(typeof relampagoCeu === 'function') relampagoCeu(x, z, 5);
    for(let i=0;i<8;i++){
      const a = i/8*6.283 + Math.random()*0.3;
      const r = 3.8 + Math.random()*2.0;
      relampago(x, 0.25, z, x+Math.cos(a)*r, 0.14, z+Math.sin(a)*r);
      if(i%2===0) relampago(x+Math.cos(a)*r, 0.14, z+Math.sin(a)*r, x+Math.cos(a+0.45)*r*1.15, 0.14, z+Math.sin(a+0.45)*r*1.15);
    }
  }
}

// ==================== 7) UPDATE DE TODOS OS SETPIECES ====================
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
    if(k < 0.14){
      const e = k/0.14;
      // overshoot rápido (impacto seco!)
      hNorm = 1 - Math.pow(1-e, 3) + Math.sin(e*Math.PI)*0.12;
      if(!u.poeiraFeita){
        u.poeiraFeita = true;
        vfxFumaca(m.position.x, 0.25, m.position.z, (Math.random()-0.5)*1.5, 1.0, (Math.random()-0.5)*1.5, u.ehLava?0x2b1e1b:0x9c8266, 0.55, 0.35, 1.25, 0.52, -0.3, 2.5);
      }
    } else if(k < 0.65){
      hNorm = 1.0;
    } else {
      const e = (k-0.65)/0.35;
      hNorm = 1 - e*e;
    }
    m.position.y = (-u.altMax*0.7) + u.altMax*0.72*hNorm;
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
    if(k < 0.12){
      hNorm = 1 - Math.pow(1 - k/0.12, 3);
    } else if(k < 0.78){
      hNorm = 1.0;
    } else {
      const e = (k-0.78)/0.22;
      hNorm = 1 - e;
    }
    m.position.y = (-1.6*u.esc) + (1.6*u.esc)*hNorm;
  }

  for(const m of poolFitas){
    if(!m.visible) continue;
    const u = m.userData; u.t -= dt;
    if(u.t <= 0){ m.visible = false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 3);
    m.scale.setScalar(u.r0 + (u.r1 - u.r0)*ease);
    m.position.y += u.vy*dt;
    m.rotation.y += u.vrot*dt;
    m.material.opacity = Math.pow(1-k, 1.25)*0.82;
  }

  if(_tsunamiT > 0){
    _tsunamiT = Math.max(0, _tsunamiT - dt);
    const k = 1 - _tsunamiT/_tsunamiMax;
    const ease = 1 - Math.pow(1-k, 2.5);
    const r = _tsunamiR0 + (_tsunamiR1 - _tsunamiR0)*ease;
    meshTsunami.scale.set(r, _tsunamiH*(0.75 + Math.sin(Math.min(1, k*1.6)*Math.PI)*0.45), r);
    MAT_ONDA_AGUA.uniforms.uProg.value = k;
    MAT_ONDA_AGUA.uniforms.uOpacity.value = Math.min(1, k*4.5) * (1 - Math.pow(k, 1.8));
    if(_tsunamiT === 0) meshTsunami.visible = false;
  }
}
