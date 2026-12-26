// js/efeitos/faiscas.js
// Faíscas de impacto (parry cinemático / choque de armas).

const faiscas=[];
const geoF=new THREE.BoxGeometry(0.055,0.055,0.055), matF=new THREE.MeshBasicMaterial({color:0xfff0a0,fog:false});
for(let i=0;i<14;i++){ const m=new THREE.Mesh(geoF,matF); m.visible=false; m.userData={v:new THREE.Vector3(),t:0}; cena.add(m); faiscas.push(m); }
function explodir(x,y,z){
  const pal = typeof vfxAtual==='function' ? vfxAtual() : {faisca:0xfff0a0, primaria:0xffe066, nucleo:0xffffff, luz:0xffe4a8, forma:'aco'};
  matF.color.setHex(pal.faisca);
  const usarCaixas = pal.forma==='aco' || pal.forma==='eletrico';
  for(const m of faiscas){
    if(!usarCaixas){ m.visible=false; continue; }
    m.visible=true; m.position.set(x,y,z);
    m.userData.v.set((Math.random()-0.5)*8, Math.random()*5+1, (Math.random()-0.5)*8);
    m.userData.t=0.35+Math.random()*0.18; m.scale.setScalar(1);
  }
  if(typeof vfxRajada==='function'){
    vfxRajada(x,y,z,pal,20,8.0);
    if(pal.forma!=='terra') vfxStarburst(x,y,z,pal,2.2,0.28);
    pulsoLuzImpacto(x,y,z,pal.luz,pal.forma==='terra'?2.8:6.8,16,0.32);
  }
}
function atualizarFaiscas(dt){
  for(const m of faiscas){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y-=15*dt; m.position.addScaledVector(u.v,dt); m.scale.setScalar(Math.min(1,u.t*3));
  }
}
