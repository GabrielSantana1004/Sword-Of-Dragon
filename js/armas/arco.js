// js/armas/arco.js
// Arma ARCO: flechas com ponta, rastro e impacto no chão diferenciados por elemento.

const flechas=[], geoHaste=new THREE.CylinderGeometry(0.028,0.028,1,6), geoPonta=new THREE.ConeGeometry(0.08,0.26,6);
const geoRastroFl=new THREE.ConeGeometry(0.075,2.4,8,1,true);
geoRastroFl.rotateX(-Math.PI/2); geoRastroFl.translate(0,0,-1.05);
const geoCoreFl=new THREE.ConeGeometry(0.032,1.65,6,1,true);
geoCoreFl.rotateX(-Math.PI/2); geoCoreFl.translate(0,0,-0.7);
const matHaste=new THREE.MeshBasicMaterial({color:0x8a5a2b,fog:false});
for(let i=0;i<30;i++){
  const g=new THREE.Group();
  const h=new THREE.Mesh(geoHaste,matHaste); h.rotation.x=Math.PI/2; g.add(h);
  const mPt=new THREE.MeshBasicMaterial({color:0xcfd6dd,fog:false});
  const pt=new THREE.Mesh(geoPonta,mPt); pt.rotation.x=Math.PI/2; pt.position.z=0.55; g.add(pt);
  const mRt=new THREE.MeshBasicMaterial({color:0xffe4a8,transparent:true,opacity:0.55,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
  const rt=new THREE.Mesh(geoRastroFl,mRt); g.add(rt);
  const mCr=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.82,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
  const cr=new THREE.Mesh(geoCoreFl,mCr); g.add(cr);
  g.visible=false; g.userData={v:new THREE.Vector3(),t:0,esp:0,mPt,mRt,mCr,rt,cr,cor:0xffe4a8,corN:0xffffff,ch:'nenhum',caiu:false};
  cena.add(g); flechas.push(g);
}
let flI=0;
function configurarCorFlecha(u){
  const ch = vfxChaveAtual();
  const pal = VFX_PALETA[ch];
  u.ch = ch; u.cor = pal.primaria; u.corN = pal.nucleo;
  u.mPt.color.setHex(pal.primaria);
  u.mRt.color.setHex(pal.primaria);
  u.mCr.color.setHex(pal.nucleo);
  // Terra usa NormalBlending denso e não aditivo neon
  u.mRt.blending = (ch==='terra'||ch==='agua'||ch==='lava') ? THREE.NormalBlending : THREE.AdditiveBlending;
  u.mRt.opacity = ch==='terra' ? 0.42 : (ch==='ar' ? 0.35 : 0.56);
  u.mCr.opacity = ch==='terra' ? 0.0 : (ch==='ar' ? 0.65 : 0.80);
  u.mRt.needsUpdate = true;
  u.rt.visible = true; u.cr.visible = (ch!=='terra'); u.caiu = false;
}
function lancarFlecha(x,y,z,dx,dz,vel,vida,esc,esp,vy){
  const g=flechas[flI++%flechas.length]; g.position.set(x,y,z);
  if(vy) g.rotation.set(Math.PI/2,0,0); else g.rotation.set(0,Math.atan2(dx,dz),0);
  g.userData.v.set(dx*vel,vy||0,dz*vel); g.userData.t=vida; g.userData.esp=esp||0;
  configurarCorFlecha(g.userData);
  g.scale.set(esc,esc,esc); g.visible=false;
}
const _d3=new THREE.Vector3();
function lancarFlecha3(ox,oy,oz,dx,dy,dz,vel,vida,esc){
  const g=flechas[flI++%flechas.length]; g.position.set(ox,oy,oz);
  _d3.set(dx,dy,dz).normalize(); g.quaternion.setFromUnitVectors(_z,_d3);
  g.userData.v.set(_d3.x*vel,_d3.y*vel,_d3.z*vel); g.userData.t=vida; g.userData.esp=0;
  configurarCorFlecha(g.userData);
  g.scale.set(esc,esc,esc); g.visible=false;
}
function dispararFlechas(){
  const p=heroi.position, f=heroi.rotation.y, fx=Math.sin(f), fz=Math.cos(f);
  const range=alcAtq, vel=55, o=tiroO, d=tiroD;
  const ch=vfxChaveAtual(), pal=VFX_PALETA[ch];
  if(ch==='ar' && typeof vfxFitaVento==='function'){
    vfxFitaVento(o.x, o.y, o.z, 0.25, 1.35, 0, 14, 0.22, Math.PI/2, 0, 0xffffff);
  } else if(ch!=='terra'){
    vfxStarburst(o.x, o.y, o.z, pal, tipoAtq>=3?1.3:0.9, 0.16);
  }
  vfxRajada(o.x, o.y, o.z, pal, tipoAtq>=3?12:6, 4.4, d.x, d.z);
  pulsoLuzAtaque(o.x, o.y, o.z, pal.luz, ch==='terra'?1.4:(tipoAtq>=3?4.2:2.4), 10, 0.14);
  if(tipoAtq===1) lancarFlecha3(o.x,o.y,o.z,d.x,d.y,d.z,vel,range/vel,1);
  else if(tipoAtq===2){ for(const a of [-0.16,0,0.16]){ const ca=Math.cos(a), sa=Math.sin(a); lancarFlecha3(o.x,o.y,o.z,d.x*ca+d.z*sa,d.y,-d.x*sa+d.z*ca,vel,range/vel,1); } }
  else if(tipoAtq===3){
    lancarFlecha3(o.x,o.y,o.z,d.x,d.y,d.z,vel*1.3,range/(vel*1.3),2.4);
    sacudirCamera(0.11, 0.16);
  }
  else {
    const w=larguraAtq, L=Math.min(range,30);
    for(let i=0;i<20;i++){ const s=2+Math.random()*(L-2), la=(Math.random()-0.5)*2*w; lancarFlecha(p.x+fx*s-fz*la,14,p.z+fz*s+fx*la,0,0,0,1.2,1.4,Math.random()*0.5,-34); }
    for(const a of alvos){ const bp=a.grupo.position, rx=bp.x-p.x, rz=bp.z-p.z, al=rx*fx+rz*fz, la=Math.abs(-rx*fz+rz*fx);
      if(a.hpB>0 && al>0 && al<=range && la<=w+0.55) for(let i=0;i<8;i++) lancarFlecha(bp.x+(Math.random()-0.5)*2.4,14,bp.z+(Math.random()-0.5)*2.4,0,0,0,1.2,1.4,0.1+Math.random()*0.4,-34); }
    pulsoVinheta(pal.css, 0.24, 0.32);
    sacudirCamera(0.18, 0.24);
  }
}
function atualizarArco(){
  if(armaEq!=='arco' || !(tAtq>0) || flechaLancada) return;
  if(1-tAtq/durAtq>=iniAtq){ flechaLancada=true; dispararFlechas(); }
}
function atualizarFlechas(dt){
  if(dt===0) return;
  for(const g of flechas){
    const u=g.userData; if(u.t<=0) continue;
    if(u.esp>0){ u.esp-=dt; continue; }
    g.visible=true; u.t-=dt;
    if(u.t<=0){ g.visible=false; continue; }
    g.position.addScaledVector(u.v,dt);
    // Impacto no chão diferenciado por elemento (chuva de flechas da Ultimate!)
    if(g.position.y<0.05 && u.v.y<0){
      g.position.y=0.05; u.v.set(0,0,0); u.t=Math.min(u.t,0.35);
      u.rt.visible=false; u.cr.visible=false;
      if(!u.caiu){
        u.caiu=true;
        const x=g.position.x, z=g.position.z, ch=u.ch;
        if(ch==='agua'){
          if(typeof vfxOndaAguaSolo==='function') vfxOndaAguaSolo(x,z,0.2,1.5,0.42);
          if(typeof vfxJatoAgua3D==='function' && Math.random()<0.55) vfxJatoAgua3D(x,z,Math.random()*6.283,0.48,1.15,0.45,0.34);
          for(let i=0;i<3;i++) vfxGota(x,0.15,z,(Math.random()-0.5)*3,2+Math.random()*2,(Math.random()-0.5)*3,0x8de2ff,0.35,0.18,16,false);
        } else if(ch==='terra'){
          if(typeof vfxRachadura==='function' && Math.random()<0.45) vfxRachadura(x,z,0.7,1.8);
          if(typeof vfxRochaEmergir==='function' && Math.random()<0.4) vfxRochaEmergir(x,z,0.42,0.75,0.42,0,0,Math.random()*6.283,0,0.75,false,false);
          vfxFumaca(x,0.2,z,(Math.random()-0.5)*1.4,0.8,(Math.random()-0.5)*1.4,0x9c8266,0.55,0.3,1.0,0.48,0.1,2.4);
          pTerra(x,0.2,z,(Math.random()-0.5)*3,2+Math.random()*2,(Math.random()-0.5)*3,0.45);
        } else if(ch==='fogo'){
          if(typeof vfxChama3D==='function' && Math.random()<0.7) vfxChama3D(x,0.0,z,0,0.8,0,0.32,0.55,0.35,1.05,0.34,1.0);
          else vfxChama(x,0.2,z,(Math.random()-0.5)*0.6,1.8,(Math.random()-0.5)*0.6,0xff8218,0.34,0.45,0.95,1.5);
          if(Math.random()<0.45) vfxFumaca(x,0.4,z,0,1.4,0,0x2c201d,0.55,0.24,0.85,0.38,-1.2,1.8);
        } else if(ch==='lava'){
          if(typeof vfxPocaLava==='function') vfxPocaLava(x,z,0.55,1.4);
          pLava(x,0.2,z,(Math.random()-0.5)*3,2+Math.random()*2,(Math.random()-0.5)*3,0.42);
        } else if(ch==='gelo'){
          if(typeof vfxGeadaSolo==='function' && Math.random()<0.5) vfxGeadaSolo(x,z,0.8,1.8);
          pGelo(x,0.2,z,(Math.random()-0.5)*3,2+Math.random()*2,(Math.random()-0.5)*3,0.42);
        } else if(ch==='raio'){
          vfxOndaSolo(x,z,0xa8ccff,0.15,1.3,0.24);
          if(Math.random()<0.45) relampago(x,3.5+Math.random()*2,z,x,0.08,z,0.8,0.14);
        } else if(ch==='ar'){
          if(typeof vfxFitaVento==='function' && Math.random()<0.65) vfxFitaVento(x,0.25,z,0.3,1.4,0.7,14,0.26,0.15,0,0xffffff,false);
          else vfxOndaSolo(x,z,0xd4fff8,0.2,1.6,0.28);
        } else {
          vfxOndaSolo(x,z,u.cor,0.15,1.2,0.28);
        }
      }
      continue;
    }
    // Rastros em voo por elemento
    const x=g.position.x, y=g.position.y, z=g.position.z, ch=u.ch;
    if(ch==='agua' && Math.random()<0.65) vfxGota(x,y,z,(Math.random()-0.5)*1.5,0.4,(Math.random()-0.5)*1.5,Math.random()<0.4?0xeefbff:0x36b8ff,0.26,0.16,12,false);
    else if(ch==='fogo' && Math.random()<0.65) vfxChama(x,y,z,(Math.random()-0.5)*0.6,0.8,(Math.random()-0.5)*0.6,Math.random()<0.35?0xffe885:0xff6e18,0.26,0.26,0.52,1.8);
    else if(ch==='lava' && Math.random()<0.65) vfxGota(x,y,z,(Math.random()-0.5)*1.0,0.2,(Math.random()-0.5)*1.0,Math.random()<0.35?0xffe066:0xff4a18,0.34,0.18,18,true);
    else if(ch==='gelo' && Math.random()<0.65) vfxCristal(x,y,z,(Math.random()-0.5)*1.2,0.2,(Math.random()-0.5)*1.2,Math.random()<0.45?0xffffff:0x8be6ff,0.32,0.16,8);
    else if(ch==='terra' && Math.random()<0.55) vfxFumaca(x,y,z,(Math.random()-0.5)*0.8,0.2,(Math.random()-0.5)*0.8,0x9c8266,0.36,0.18,0.58,0.38,0.2,2.4);
    else if(ch==='raio' && Math.random()<0.6) vfxRisco(x,y,z,(Math.random()-0.5)*6,(Math.random()-0.5)*4,(Math.random()-0.5)*6,u.corN,0.13,0.75,0.75,0,2);
    else if(ch==='ar' && Math.random()<0.65) vfxRisco(x,y,z,(Math.random()-0.5)*2,(Math.random()-0.5)*1,(Math.random()-0.5)*2,0xd8fff8,0.18,0.45,1.2,0,2.5);
    else if(Math.random()<0.55) vfxOrbe(x,y,z,(Math.random()-0.5),(Math.random()-0.5),0,u.cor,0.2,0.2*Math.min(1.4,g.scale.x),0.02,1.5,2.5,0);
  }
}
// Poses: ver o comentário em espada.js. O punho fica em z=0.5; puxa = quanto a corda está puxada.
const ARCO_GUARDA={x:0.3, y:0.94,z:0.27, rx:0.6, ry:-1.35,rz:-0.1, tw:0.1,  puxa:0, mira:0};
const ARCO_DASH  ={x:0.06, y:1.0, z:-0.08,rx:0.9, ry:-0.6,rz:-0.6, tw:0.2,  puxa:0, mira:0};
const ARCO_AR    ={x:0.02, y:1.12,z:0.06, rx:0.1, ry:-0.2,rz:-0.3, tw:0.45, puxa:0.2, mira:0};
function poseArco(pr,t,a){                 // a = instante em que a flecha sai
  const rz = t===2 ? -1.25 : -0.12;        // ataque 2 (três flechas): arco deitado
  const rx = t===4 ? -0.85 : 0;            // ultimate (chuva): aponta para o céu
  const y  = t===4 ? 1.42 : 1.24;
  const p=(puxa,z,extra)=>({x:0.45,y,z:z-0.04,rx:rx+(extra||0),ry:0,rz,tw:1.05,puxa,mira:1});
  return quadros(pr,[
    [0,ARCO_GUARDA],
    [a*0.4, p(0.1,0.24)],                   // levanta o arco e vira de lado
    [a*0.85,p(1,0.24)],                     // puxa a corda até o rosto
    [a,     p(t===3?1.15:1,0.24)],          // segura a mira
    [a+0.05,p(0,0.3,-0.12)],                // solta: o arco dá o coice
    [Math.min(0.92,a+0.2),p(0,0.25)],
    [1,ARCO_GUARDA]]);
}
