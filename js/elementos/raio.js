// js/elementos/raio.js
// Fusão RAIO (fogo+ar): bônus de ataque, velocidade e dashes em ciclo; relâmpagos ramificados.

function pRaio(x,y,z,vx,vy,vz,vida){
  if(typeof vfxRisco==='function'){
    vfxRisco(x,y,z,vx,vy,vz, Math.random()<0.45?0xffffff:(Math.random()<0.5?0x7cb4ff:0x2f6bff), vida||0.18, 0.78, 1.15, 0, 2.4);
    return;
  }
  gota(x,y,z,vx,vy,vz,vida);
}

// Pool de relâmpagos com 9 segmentos principais + 2 ramificações secundárias (forks) + decaimento e flicker
const bolts=[]; let boltI=0;
{
  const geoB = new THREE.BoxGeometry(1,1,1);
  for(let i=0;i<14;i++){
    const gM = new THREE.MeshBasicMaterial({color:0x2866ff,transparent:true,opacity:0.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
    const cM = new THREE.MeshBasicMaterial({color:0xf2f8ff,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
    const g = new THREE.Group(); g.visible=false;
    const segs = [], forks = [];
    for(let k=0;k<9;k++){ const a=new THREE.Mesh(geoB,gM), c=new THREE.Mesh(geoB,cM); g.add(a,c); segs.push([a,c]); }
    for(let f=0;f<2;f++){
      const fs=[];
      for(let k=0;k<3;k++){ const a=new THREE.Mesh(geoB,gM), c=new THREE.Mesh(geoB,cM); g.add(a,c); fs.push([a,c]); }
      forks.push(fs);
    }
    g.userData = {t:0, max:0.18, gM, cM, segs, forks, p0:new THREE.Vector3(), p1:new THREE.Vector3(), larg:1, jitT:0};
    cena.add(g); bolts.push(g);
  }
}
const _bd=new THREE.Vector3(), _bz=new THREE.Vector3(0,0,1);

function _posicionarSeg(pair, px,py,pz, qx,qy,qz, wHalo, wCore){
  _bd.set(qx-px,qy-py,qz-pz);
  const l = _bd.length() || 0.01;
  _bd.divideScalar(l);
  const mx=(px+qx)*0.5, my=(py+qy)*0.5, mz=(pz+qz)*0.5;
  pair[0].position.set(mx,my,mz); pair[0].quaternion.setFromUnitVectors(_bz,_bd); pair[0].scale.set(wHalo,wHalo,l*1.06); pair[0].visible=true;
  pair[1].position.set(mx,my,mz); pair[1].quaternion.setFromUnitVectors(_bz,_bd); pair[1].scale.set(wCore,wCore,l*1.06); pair[1].visible=true;
}

function _reconstruirBolt(g){
  const u = g.userData;
  const x0=u.p0.x, y0=u.p0.y, z0=u.p0.z, x1=u.p1.x, y1=u.p1.y, z1=u.p1.z;
  const N = u.segs.length;
  const len = Math.hypot(x1-x0, y1-y0, z1-z0);
  const j = Math.min(0.85, len*0.17);
  let px=x0, py=y0, pz=z0;
  const pts = [];
  for(let i=0;i<N;i++){
    const f = (i+1)/N;
    let qx = x0+(x1-x0)*f, qy = y0+(y1-y0)*f, qz = z0+(z1-z0)*f;
    if(i<N-1){
      const midEnv = Math.sin(f*Math.PI);
      qx += (Math.random()-0.5)*j*2*midEnv;
      qy += (Math.random()-0.5)*j*1.6*midEnv;
      qz += (Math.random()-0.5)*j*2*midEnv;
    }
    qy = Math.max(0.04, qy);
    const taper = 1.15 - f*0.42;
    _posicionarSeg(u.segs[i], px,py,pz, qx,qy,qz, 0.14*u.larg*taper, 0.042*u.larg*taper);
    pts.push([qx,qy,qz]);
    px=qx; py=qy; pz=qz;
  }
  // Ramificações secundárias saindo de pontos intermediários
  for(let fi=0; fi<u.forks.length; fi++){
    const fs = u.forks[fi];
    const idx = fi===0 ? 2 : 5;
    let fx=pts[idx][0], fy=pts[idx][1], fz=pts[idx][2];
    const dx = (Math.random()-0.5)*len*0.42;
    const dy = (Math.random()-0.6)*len*0.28;
    const dz = (Math.random()-0.5)*len*0.42;
    const mostrar = len > 1.1;
    for(let k=0;k<fs.length;k++){
      if(!mostrar){ fs[k][0].visible=false; fs[k][1].visible=false; continue; }
      const nx = fx + dx*0.4 + (Math.random()-0.5)*j*0.8;
      const ny = Math.max(0.04, fy + dy*0.4 + (Math.random()-0.5)*j*0.7);
      const nz = fz + dz*0.4 + (Math.random()-0.5)*j*0.8;
      const tf = (1 - k*0.26) * 0.58 * u.larg;
      _posicionarSeg(fs[k], fx,fy,fz, nx,ny,nz, 0.10*tf, 0.03*tf);
      fx=nx; fy=ny; fz=nz;
    }
  }
}

function relampago(x0,y0,z0,x1,y1,z1,larg,dur){
  const g = bolts[boltI++%bolts.length];
  const u = g.userData;
  u.p0.set(x0,y0,z0); u.p1.set(x1,y1,z1);
  u.larg = larg || 1.0;
  u.t = u.max = dur || 0.17;
  u.jitT = 0.045;
  u.gM.opacity = 0.62; u.cM.opacity = 1.0;
  g.visible = true;
  _reconstruirBolt(g);
}

// Descarga vertical épica do céu para Reforçado / Ultimate / impacto forte
function relampagoCeu(x, z, qtd){
  const n = qtd || 1;
  for(let i=0;i<n;i++){
    const ox = x + (i===0?0:(Math.random()-0.5)*2.4);
    const oz = z + (i===0?0:(Math.random()-0.5)*2.4);
    relampago(ox+(Math.random()-0.5)*1.4, 12+Math.random()*3, oz+(Math.random()-0.5)*1.4, ox, 0.08, oz, i===0?2.2:1.2, i===0?0.32:0.22);
  }
  if(typeof vfxOndaSolo==='function') vfxOndaSolo(x, z, 0x99ccff, 0.3, n>3?4.5:2.8, 0.28);
  if(typeof pulsoLuzImpacto==='function') pulsoLuzImpacto(x, 2.2, z, 0xa8d0ff, n>3?9.5:7.0, 20, 0.22);
}

function atualizarRaios(dt){
  for(const g of bolts){
    if(!g.visible) continue;
    const u = g.userData;
    u.t -= dt;
    if(u.t <= 0){ g.visible = false; continue; }
    u.jitT -= dt;
    if(u.jitT <= 0){ u.jitT = 0.045; _reconstruirBolt(g); }
    const k = u.t / Math.max(0.001, u.max);
    const flick = 0.65 + 0.35 * Math.sin(u.t*95.0);
    u.gM.opacity = 0.62 * k * flick;
    u.cM.opacity = Math.min(1, k*1.5) * flick;
  }
}

function relampagosDash(p,n){
  for(let i=0;i<n;i++){
    const y0 = p.y+0.85+Math.random()*0.75, atras = 1.2+Math.random()*2.8, lado = (Math.random()-0.5)*2.8;
    relampago(p.x,y0,p.z, p.x-dirEsq.x*atras-dirEsq.z*lado, Math.max(0.1, p.y+(Math.random()-0.2)*2.0), p.z-dirEsq.z*atras+dirEsq.x*lado, 0.85, 0.19);
  }
}
const raioTxt=()=>'Fusão Fogo + Ar: '+descMagia('raio')+'. Substitui os efeitos de fogo e ar.';
