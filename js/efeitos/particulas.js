// js/efeitos/particulas.js
// Pool legado (compatibilidade com chamadas diretas) + helpers elementais mais naturais.
// Redireciona quando o novo sistema (vfx-particulas.js) está ativo.

const gotas=[], geoG=new THREE.SphereGeometry(0.06,6,4);
for(let i=0;i<60;i++){
  const m=new THREE.Mesh(geoG,new THREE.MeshBasicMaterial({color:0x9fdcff,transparent:true,opacity:0.9,fog:false,depthWrite:false}));
  m.visible=false; m.userData={v:new THREE.Vector3(),t:0,max:1}; cena.add(m); gotas.push(m);
}
let gi=0;
function gota(x,y,z,vx,vy,vz,vida){
  if(typeof vfxGota === 'function'){
    vfxGota(x,y,z,vx,vy,vz, Math.random()<0.35?0xeefbff:0x36b8ff, vida||0.48, 0.20+Math.random()*0.14, 14, false);
    return;
  }
  const m=gotas[gi++%gotas.length]; m.visible=true; m.material.color.setHex(0x9fdcff); m.position.set(x,y,z);
  m.userData.v.set(vx,vy,vz); m.userData.t=m.userData.max=vida; m.scale.setScalar(0.6+Math.random()*0.9);
}
function atualizarParticulas(dt){
  if(dt===0) return;
  for(const m of gotas){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    u.v.y-=12*dt; m.position.addScaledVector(u.v,dt); m.material.opacity=0.9*Math.min(1,u.t/(u.max*0.6));
  }
}
