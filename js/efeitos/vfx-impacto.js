// js/efeitos/vfx-impacto.js
// Efeitos de impacto diferenciados por elemento (sem starburst neon genérico para tudo!),
// ondas de choque 3D, números de dano flutuantes e parry coerente com o elemento.

// ===== Starbursts de impacto (usado de forma contida: aço, raio, gelo, parry) =====
const poolImp = []; let iImp = 0;
for(let i=0;i<10;i++){
  const g = new THREE.Group(); g.visible=false;
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1,1), new THREE.MeshBasicMaterial({
    map:TEX_BRILHO, color:0xffffff, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, depthWrite:false, fog:false
  }));
  const cruz1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.14), new THREE.MeshBasicMaterial({
    map:TEX_BRILHO, color:0xffffff, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, depthWrite:false, fog:false
  }));
  const cruz2 = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 1), new THREE.MeshBasicMaterial({
    map:TEX_BRILHO, color:0xffffff, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, depthWrite:false, fog:false
  }));
  const anel = new THREE.Mesh(new THREE.RingGeometry(0.78, 1.0, 32), new THREE.MeshBasicMaterial({
    color:0xffffff, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, side:THREE.DoubleSide, depthWrite:false, fog:false
  }));
  g.add(halo, cruz1, cruz2, anel);
  g.userData = {t:0, max:0.3, esc:1, halo, cruz1, cruz2, anel};
  cena.add(g); poolImp.push(g);
}

// Ondas de choque horizontais no solo
const poolSolo = []; let iSolo = 0;
const geoSolo = new THREE.RingGeometry(0.80, 1.0, 36);
for(let i=0;i<10;i++){
  const m = new THREE.Mesh(geoSolo, new THREE.MeshBasicMaterial({
    color:0xffffff, transparent:true, opacity:0,
    blending:THREE.AdditiveBlending, side:THREE.DoubleSide, depthWrite:false, fog:false
  }));
  m.rotation.x = -Math.PI/2; m.visible=false; m.userData={t:0, max:0.4, r0:0.4, r1:3};
  cena.add(m); poolSolo.push(m);
}

function vfxOndaSolo(x,z,cor,r0,r1,dur){
  const m = poolSolo[iSolo++%poolSolo.length];
  m.visible=true; m.position.set(x, 0.06, z);
  m.material.color.setHex(cor); m.material.opacity=0.88;
  const u=m.userData; u.t=u.max=dur||0.38; u.r0=r0||0.4; u.r1=r1||2.8;
  m.scale.setScalar(u.r0);
}

function vfxStarburst(x,y,z,pal,esc,dur){
  const g = poolImp[iImp++%poolImp.length];
  const u = g.userData;
  g.visible=true; g.position.set(x,y,z);
  u.t = u.max = dur||0.24; u.esc = esc||1;
  u.halo.material.color.setHex(pal.primaria);
  u.cruz1.material.color.setHex(pal.nucleo);
  u.cruz2.material.color.setHex(pal.nucleo);
  u.anel.material.color.setHex(pal.faisca);
  const rot = Math.random()*Math.PI;
  u.cruz1.rotation.z = rot; u.cruz2.rotation.z = rot;
}

// ===== Números de dano flutuantes (DOM projetado) =====
const vfxCamada = document.getElementById('vfxCamada');
const poolNums = [];
const _vNum = new THREE.Vector3();
if(vfxCamada){
  for(let i=0;i<16;i++){
    const el = document.createElement('div');
    el.className = 'vfxNum'; el.style.display='none';
    vfxCamada.appendChild(el);
    poolNums.push({el, t:0, max:0.85, pos:new THREE.Vector3(), vy:2.2, vx:0});
  }
}
let iNum = 0;
function vfxNumero(x,y,z,texto,cssCor,classe){
  if(!poolNums.length) return;
  const n = poolNums[iNum++%poolNums.length];
  n.el.textContent = texto;
  n.el.className = 'vfxNum' + (classe?' '+classe:'');
  n.el.style.color = cssCor || '#fff';
  n.el.style.setProperty('--glow', cssCor || '#fff');
  n.el.style.display = 'block';
  n.pos.set(x+(Math.random()-0.5)*0.6, y, z+(Math.random()-0.5)*0.4);
  n.vx = (Math.random()-0.5)*1.4;
  n.vy = classe==='ult' ? 3.2 : (classe==='status' ? 1.8 : 2.5);
  n.t = n.max = classe==='ult' ? 1.15 : (classe==='status' ? 0.8 : 0.9);
}

// Disparo diferenciado no acerto do jogador (preserva 100% da lógica/dano!)
function vfxAoAcertar(dm, dx, dz, dist){
  const bp = boneco.position;
  const ch = vfxChaveAtual();
  const pal = VFX_PALETA[ch];
  const invD = 1/(dist||1);
  const hx = bp.x + dx*invD*0.42;
  const hy = 1.25 + (Math.random()-0.5)*0.3;
  const hz = bp.z + dz*invD*0.42;
  const forte = tipoAtq===3 || atordado;
  const ult = tipoAtq===4;
  const esc = ult ? 2.5 : (forte ? 1.85 : (tipoAtq===2 ? 1.4 : 1.15));

  // Cada elemento reage ao impacto com comportamento 3D PRÓPRIO (sem flare neon genérico!):
  if(ch === 'agua'){
    if(typeof vfxOndaAguaSolo==='function') vfxOndaAguaSolo(bp.x, bp.z, 0.5, ult?4.6:(forte?3.2:2.2), ult?0.62:0.46);
    if(typeof vfxDomo3D==='function') vfxDomo3D(bp.x, bp.z, 'agua', 0.35, ult?2.8:(forte?2.0:1.35), 0.72, 0.34, 0.78);
    pulsoLuzImpacto(hx, hy, hz, pal.luz, ult?5.0:(forte?3.6:2.4), 11, 0.22);
  }
  else if(ch === 'terra'){
    // Impacto físico pesado e seco: rachadura no chão + rochas + poeira 3D densa, SEM flare neon!
    if(typeof vfxRachadura==='function') vfxRachadura(bp.x, bp.z, ult?3.2:(forte?2.1:1.3), 2.4);
    if(typeof vfxFumaca3D==='function') vfxFumaca3D(bp.x, 0.3, bp.z, 0, 0.75, 0, 0x9c8266, 0.45, ult?2.2:(forte?1.6:1.15), 0.68, 0.58, 0.0);
    pulsoLuzImpacto(hx, hy, hz, pal.luz, ult?2.0:(forte?1.3:0.7), 8, 0.14);
  }
  else if(ch === 'fogo'){
    // Combustão 3D real: domo térmico + chama esculpida + fumaça escura iluminada por baixo
    if(typeof vfxDomo3D==='function') vfxDomo3D(bp.x, bp.z, 'fogo', 0.35, ult?2.8:(forte?1.9:1.3), 0.88, 0.32, 0.88);
    if(typeof vfxChama3D==='function') vfxChama3D(hx, 0.2, hz, 0, 1.0, 0, 0.45, ult?1.1:0.78, 0.55, ult?2.2:1.45, 0.42, forte||ult?1.2:0.95);
    if(typeof vfxAnelTermico==='function' && (forte || ult)) vfxAnelTermico(bp.x, bp.z, 0.4, ult?3.4:2.2, 1.15);
    pulsoLuzImpacto(hx, hy, hz, pal.luz, ult?6.5:(forte?4.6:3.2), 14, 0.26);
  }
  else if(ch === 'ar'){
    // Pressão e velocidade: fitas aerodinâmicas 3D cruzadas + domo de choque Fresnel translúcido
    if(typeof vfxFitaVento==='function'){
      vfxFitaVento(hx, hy, hz, 0.35, ult?3.4:(forte?2.3:1.7), 0.2, 16, 0.28, 0.45, -0.3, 0xffffff, false);
      vfxFitaVento(hx, hy, hz, 0.35, ult?3.0:(forte?2.0:1.4), -0.1, -14, 0.26, -0.45, 0.3, 0x9ff5e8, true);
    }
    if(typeof vfxDomo3D==='function') vfxDomo3D(bp.x, bp.z, 'ar', 0.35, ult?3.0:(forte?2.1:1.45), 0.78, 0.30, 0.80);
    pulsoLuzImpacto(hx, hy, hz, pal.luz, 2.2, 10, 0.16);
  }
  else if(ch === 'gelo'){
    // Congelamento: estrela de geada no chão + brilho cristalino nítido
    if(typeof vfxGeadaSolo==='function') vfxGeadaSolo(bp.x, bp.z, ult?3.0:(forte?2.2:1.45), 2.2);
    vfxStarburst(hx, hy, hz, pal, esc*0.88, 0.22);
    pulsoLuzImpacto(hx, hy, hz, pal.luz, ult?5.6:(forte?4.0:2.8), 12, 0.24);
  }
  else if(ch === 'lava'){
    // Rocha derretida: fissura incandescente pulsando + impacto pesado
    if(typeof vfxFissuraLava==='function') vfxFissuraLava(bp.x, bp.z, ult?3.2:(forte?2.2:1.35), 2.4);
    vfxStarburst(hx, hy, hz, pal, esc*0.65, 0.18);
    pulsoLuzImpacto(hx, hy, hz, pal.luz, ult?6.5:(forte?4.6:3.0), 14, 0.28);
  }
  else if(ch === 'raio'){
    // Descarga rápida: clarão agudo ultra-curto + arcos saltando para o solo
    vfxStarburst(hx, hy, hz, pal, esc*1.12, 0.14);
    vfxOndaSolo(bp.x, bp.z, 0xa8ccff, 0.35, ult?4.6:(forte?3.0:2.0), 0.22);
    pulsoLuzImpacto(hx, hy, hz, 0xaad2ff, ult?9.5:(forte?7.2:5.2), 18, 0.14);
    relampago(hx, hy+1.6, hz, bp.x+(Math.random()-0.5)*0.8, 0.12, bp.z+(Math.random()-0.5)*0.8, forte||ult?1.5:1.0, 0.16);
    if(forte || ult) relampago(hx, hy+0.3, hz, bp.x+(Math.random()-0.5)*2.2, 0.12, bp.z+(Math.random()-0.5)*2.2, 1.0, 0.15);
  }
  else {
    // Aço (sem elemento)
    vfxStarburst(hx, hy, hz, pal, esc*0.9, 0.20);
    vfxOndaSolo(bp.x, bp.z, pal.primaria, 0.4, ult?3.8:(forte?2.6:1.7), 0.28);
    pulsoLuzImpacto(hx, hy, hz, pal.luz, ult?5.2:(forte?3.8:2.6), 12, 0.20);
  }

  vfxRajada(hx, hy, hz, pal, ult?22:(forte?15:10), ult?8.5:(forte?6.8:5.2), -dx*invD, -dz*invD);

  // Lascas de madeira do boneco (menos em Ar para manter a sensação de leveza)
  const nMad = ch==='ar' ? 1 : (ult?5:2);
  for(let i=0;i<nMad;i++){
    const a=Math.random()*6.283, sp=2+Math.random()*4;
    vfxEstilha(hx,hy,hz, Math.cos(a)*sp-dx*invD*2, 2.2+Math.random()*3.2, Math.sin(a)*sp-dz*invD*2, alvoAtual.lasca, 0x000000, 0.55+Math.random()*0.25, 0.55, 19, true, 'rocha');
  }

  const pesoCam = (ch==='terra'||ch==='lava') ? 1.35 : (ch==='ar' ? 0.72 : 1.0);
  if(ult){ pulsoVinheta(pal.css, 0.30, 0.32); sacudirCamera(0.24*pesoCam, 0.28); }
  else if(forte){ sacudirCamera(0.14*pesoCam, 0.18); }
  else sacudirCamera(0.06*pesoCam, 0.10);

  vfxNumero(bp.x, 2.45, bp.z, golpeCritico?dm+'!':''+dm, (golpeCritico||atordado)?'#fff07a':pal.css, ult?'ult':(forte||golpeCritico?'forte':''));
}

// Parry colorido e físico coerente com o elemento equipado
function vfxParryChoque(hp, bp){
  const ch = vfxChaveAtual();
  const pal = VFX_PALETA[ch];
  const mx = (hp.x+bp.x)/2, mz = (hp.z+bp.z)/2;
  escudoDisc.material.color.setHex(pal.primaria);
  escudoAnel.material.color.setHex(pal.nucleo);
  flashC.material.color.setHex(pal.nucleo);
  vfxStarburst(mx, 1.4, mz, pal, 2.4, 0.40);
  if(ch==='agua' && typeof vfxOndaAguaSolo==='function') vfxOndaAguaSolo(mx, mz, 0.6, 4.4, 0.56);
  else if(ch==='terra' && typeof vfxRachadura==='function') vfxRachadura(mx, mz, 2.4, 2.6);
  else if(ch==='lava' && typeof vfxFissuraLava==='function') vfxFissuraLava(mx, mz, 2.4, 2.6);
  else if(ch==='gelo' && typeof vfxGeadaSolo==='function') vfxGeadaSolo(mx, mz, 2.4, 2.6);
  else {
    vfxOndaSolo(mx, mz, pal.nucleo, 0.5, 4.4, 0.46);
    vfxOndaSolo(mx, mz, pal.primaria, 0.4, 3.4, 0.40);
  }
  vfxRajada(mx, 1.4, mz, pal, 24, 8.6);
  if(ch==='raio') relampagoCeu(mx, mz, 2);
  pulsoLuzImpacto(mx, 1.6, mz, pal.luz, 7.8, 17, 0.45);
  pulsoVinheta(pal.css, 0.36, 0.34);
  sacudirCamera(0.24, 0.28);
  vfxNumero(mx, 2.8, mz, 'PARRY!', pal.css, 'parry');
}

function atualizarVfxImpactos(dtA){
  const cq = camera.quaternion;
  for(const g of poolImp){
    if(!g.visible) continue;
    const u=g.userData; u.t-=dtA;
    if(u.t<=0){ g.visible=false; continue; }
    const k = 1 - u.t/u.max;
    const inv = Math.pow(1-k, 1.5);
    g.quaternion.copy(cq);
    u.halo.scale.setScalar(u.esc*(0.8 + k*1.9)); u.halo.material.opacity = inv*0.82;
    u.cruz1.scale.set(u.esc*(1.3 + k*3.2), u.esc*(1.0-k*0.6), 1); u.cruz1.material.opacity = inv*0.95;
    u.cruz2.scale.set(u.esc*(1.0-k*0.6), u.esc*(1.3 + k*3.2), 1); u.cruz2.material.opacity = inv*0.95;
    u.anel.scale.setScalar(u.esc*(0.35 + (1-Math.pow(1-k,3))*1.8)); u.anel.material.opacity = inv*0.78;
  }
  for(const m of poolSolo){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dtA;
    if(u.t<=0){ m.visible=false; continue; }
    const k = 1 - u.t/u.max;
    const ease = 1 - Math.pow(1-k, 3);
    m.scale.setScalar(u.r0 + (u.r1 - u.r0)*ease);
    m.material.opacity = Math.pow(1-k, 1.3)*0.86;
  }
  for(const n of poolNums){
    if(n.t<=0) continue;
    n.t -= dtA;
    if(n.t<=0){ n.el.style.display='none'; continue; }
    const k = 1 - n.t/n.max;
    n.pos.x += n.vx*dtA; n.pos.y += n.vy*dtA;
    n.vy *= Math.max(0, 1 - 2.6*dtA);
    _vNum.copy(n.pos).project(camera);
    if(_vNum.z > 1){ n.el.style.opacity='0'; continue; }
    const sx = (_vNum.x*0.5+0.5)*innerWidth;
    const sy = (-_vNum.y*0.5+0.5)*innerHeight;
    const pop = k<0.14 ? (0.65 + (k/0.14)*0.65) : (k<0.3 ? (1.3 - ((k-0.14)/0.16)*0.3) : 1.0);
    const op = k>0.6 ? Math.max(0, 1-(k-0.6)/0.4) : 1;
    n.el.style.transform = 'translate('+sx.toFixed(1)+'px,'+sy.toFixed(1)+'px) translate(-50%,-50%) scale('+pop.toFixed(2)+')';
    n.el.style.opacity = op.toFixed(2);
  }
}
