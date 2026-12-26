// js/nucleo/camera.js
// Câmera: terceira pessoa, por cima do ombro (mira) e cinemática do parry.

// altura que a câmera está acompanhando: segue o personagem por inteiro, com um leve amortecimento
let camAlt=0;
function seguirAltura(y,dt){
  camAlt+=(y-camAlt)*(1-Math.exp(-12*dt));
  camAlt=Math.max(y-0.8,Math.min(y+0.8,camAlt));   // nunca deixa o personagem escapar do quadro
  return camAlt;
}
// quanto da distância dá para usar sem uma parede ficar entre a câmera e o personagem (0 a 1)
function folgaCamera(ax,ay,az,bx,by,bz){
  for(let i=1;i<=40;i++){
    const t=i/40, x=ax+(bx-ax)*t, y=ay+(by-ay)*t, z=az+(bz-az)*t;
    if(paredes.some(w=>y<w.h+0.2 && Math.abs(x-w.x)<w.l/2+0.25 && Math.abs(z-w.z)<w.p/2+0.25)) return Math.max(0.3,(i-1)/40);
  }
  return 1;
}
function atualizarCamera(Q){
  const {s,c}=Q;
  const p = heroi.position;
  const ombro = travado && (armaEq==='cajado'||armaEq==='arco');
  if(!ombro && pitch<pitchMin()) pitch=pitchMin();
  const alt=seguirAltura(p.y,Q.dt);
  if(ombro){
    camOmbro();
    camera.position.copy(_cam);
    camera.lookAt(_cam.x+_f.x,_cam.y+_f.y,_cam.z+_f.z);
  } else {
    const d=zoom, ay=1.4+alt;
    const bx=p.x+s*d*Math.cos(pitch), by=ay+d*Math.sin(pitch), bz=p.z+c*d*Math.cos(pitch);
    let k=folgaCamera(p.x,ay,p.z,bx,by,bz);          // aproxima quando há parede no caminho
    if(by<0.35) k=Math.min(k,(ay-0.35)/(ay-by));     // na visão baixa, não entra no chão
    camera.position.set(p.x+(bx-p.x)*k, ay+(by-ay)*k, p.z+(bz-p.z)*k);
    camera.lookAt(p.x,ay,p.z);
  }
}
function atualizarCameraCine(Q){
  const p = heroi.position;
  const {s,c}=Q;
  if(cineT>0){
    const V=cineVar, ts=(CINE*cineV-cineT)/cineV, rest=cineT/cineV;
    const b0=Math.min(Math.min(1,ts/0.3),Math.min(1,rest/0.25)), b=b0*b0*(3-2*b0);
    const eu=Math.min(1,Math.max(0,(ts-0.3)/(CINE-0.55))), e=eu*eu*(3-2*eu), dc=V.dc0-V.dcE*e+(cineEscudo?1.3:0);
    const m=Math.min(1,ts/0.25), me=m*m*(3-2*m);
    heroi.position.x=cineH0.x+(cineH1.x-cineH0.x)*me; heroi.position.z=cineH0.z+(cineH1.z-cineH0.z)*me;
    boneco.position.x=cineB0.x+(cineB1.x-cineB0.x)*me; boneco.position.z=cineB0.z+(cineB1.z-cineB0.z)*me;
    if(cineEscudo){ const lu=Math.min(1,Math.max(0,(ts-0.2)/0.25)), lk=lu*lu*(3-2*lu); boneco.position.x+=(cineB2.x-boneco.position.x)*lk; boneco.position.z+=(cineB2.z-boneco.position.z)*lk; }
    { const kb=Math.min(1,Math.max(0,(ts-0.45)/0.25)), kk=kb*kb*(3-2*kb)*0.9;
      heroi.position.x=limitar(heroi.position.x-cineD.x*kk); heroi.position.z=limitar(heroi.position.z-cineD.z*kk);
      boneco.position.x=limitar(boneco.position.x+cineD.x*kk); boneco.position.z=limitar(boneco.position.z+cineD.z*kk); }
    const px=camera.position.x, py=camera.position.y, pz=camera.position.z;
    const cx=cineM.x+cineLado.x*dc*V.l+cineD.x*V.f, cy=V.alt0+V.altE*e, cz=cineM.z+cineLado.z*dc*V.l+cineD.z*V.f;
    camera.position.set(px+(cx-px)*b, py+(cy-py)*b, pz+(cz-pz)*b);
    const tremeu=(ts>0.45&&ts<0.7);
    const sx=tremeu?(Math.random()-0.5)*0.06:0, sy=tremeu?(Math.random()-0.5)*0.06:0, ny=1.4+p.y;
    camera.lookAt(p.x+(cineM.x+sx-p.x)*b, ny+(V.look+sy-ny)*b, p.z+(cineM.z-p.z)*b);
    camera.rotateZ(V.roll*b);
    const imp=0.45, ap=Math.min(1,Math.max(0,(ts-0.2)/(imp-0.2))), tremor=ts>=imp ? Math.sin(ts*70)*0.05 : 0;
    corpo.rotation.y=0; pernaE.rotation.y=pernaD.rotation.y=0; poseParry(ap,tremor);
    bracoB.rotation.x=-1.5+1.2*ap+tremor;
    if(ts>=imp && !cineSpark){ cineSpark=true; explodir(cineM.x,1.4,cineM.z); }
    const fk=(ts-imp)/0.25;
    flashC.position.set(cineM.x,1.4,cineM.z);
    flashC.material.opacity=(fk>0&&fk<1)?0.9*(1-fk):0;
    flashC.scale.setScalar(0.6+Math.max(0,fk)*2.5);
    if(cineEscudo){
      const sk=Math.min(1,ts/0.3), sc=0.2+0.8*(sk*sk*(3-2*sk));
      escudoG.visible=true; escudoG.position.set(cineM.x,1.3,cineM.z); escudoG.quaternion.setFromUnitVectors(_z,cineD);
      escudoG.scale.setScalar(sc*(1+((fk>0&&fk<1)?0.1*Math.sin(fk*Math.PI):0)));
      escudoDisc.material.opacity=0.3+((fk>0&&fk<1)?0.55*(1-fk):0);
    } else escudoG.visible=false;
  } else { flashC.material.opacity=0; escudoG.visible=false; }
  aplicarShakeCamera();
}
