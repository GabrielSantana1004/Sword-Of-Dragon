// js/efeitos/poeira.js
// Poeira de passos, decolagem e aterrissagem.

// poeira do dash, dos passos e da aterrissagem
const poeiras=[], geoP=new THREE.SphereGeometry(0.12,6,4); let poeiraI=0;
for(let i=0;i<32;i++){
  const m=new THREE.Mesh(geoP,new THREE.MeshBasicMaterial({color:0xd9d2bf,transparent:true,opacity:0,depthWrite:false,fog:false}));
  m.visible=false; m.userData={v:new THREE.Vector3(),t:0,max:1,tam:1}; cena.add(m); poeiras.push(m);
}
function poeira(x,z,vx,vz,vida,tam){
  const m=poeiras[poeiraI++%poeiras.length]; m.visible=true; m.position.set(x,0.08,z);
  m.userData.v.set(vx,0.8+Math.random()*0.8,vz); m.userData.t=m.userData.max=vida; m.userData.tam=tam; m.scale.setScalar(tam);
}
function aneisDePoeira(x,z,n,f){
  for(let i=0;i<n;i++){ const a=i/n*6.283+Math.random()*0.5; poeira(x+Math.cos(a)*0.4,z+Math.sin(a)*0.4,Math.cos(a)*f,Math.sin(a)*f,0.4+Math.random()*0.2,0.6+Math.random()*0.6); }
}
function atualizarPoeira(dt){
  if(dt===0) return;
  for(const m of poeiras){
    if(!m.visible) continue;
    const u=m.userData; u.t-=dt;
    if(u.t<=0){ m.visible=false; continue; }
    m.position.addScaledVector(u.v,dt); u.v.multiplyScalar(Math.max(0,1-3*dt));
    const k=u.t/u.max; m.material.opacity=0.55*k; m.scale.setScalar(u.tam*(1.6-0.6*k));
  }
}
