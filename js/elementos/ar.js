// js/elementos/ar.js
// Elemento AR: 3 pulos, redução de dano temporária ao acertar; correntes e fitas rápidas de vento.

function pElemAr(x,y,z){
  if(typeof vfxRisco==='function'){
    vfxRisco(x+(Math.random()-0.5)*0.9, y+0.15, z+(Math.random()-0.5)*0.9, (Math.random()-0.5)*4.5, -0.8-Math.random()*2.0, (Math.random()-0.5)*4.5, Math.random()<0.5?0xffffff:0x9ff5e8, 0.26, 0.55, 1.25, 0, 2.8);
    return;
  }
  gota(x+(Math.random()-0.5)*0.8,y+0.1,z+(Math.random()-0.5)*0.8,(Math.random()-0.5)*3,-1-Math.random()*2,(Math.random()-0.5)*3,0.4);
}
const ringsAr=[]; let ringArI=0;
for(let i=0;i<4;i++){
  const m=new THREE.Mesh(new THREE.RingGeometry(0.82,0.96,36),new THREE.MeshBasicMaterial({color:0xd8fff8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false,fog:false}));
  m.rotation.x=-Math.PI/2; m.visible=false; m.userData={t:0}; cena.add(m); ringsAr.push(m);
}
function anelAr(x,y,z){
  const m=ringsAr[ringArI++%ringsAr.length]; m.position.set(x,y+0.05,z); m.userData.t=0.34; m.visible=true;
  if(typeof vfxFitaVento==='function'){
    vfxFitaVento(x, y+0.25, z, 0.5, 2.3, -0.3, 14, 0.34, 0.14, 0, 0xffffff, false);
    vfxFitaVento(x, y+0.08, z, 0.6, 2.7, -0.6, -11, 0.38, -0.1, 0.12, 0x95f5e8, true);
  }
}
function atualizarAr(dt){
  for(const m of ringsAr){
    if(!m.visible) continue;
    m.userData.t-=dt; if(m.userData.t<=0){ m.visible=false; continue; }
    const k=1-m.userData.t/0.34;
    const ease = 1 - Math.pow(1-k, 3);
    m.scale.setScalar(0.35+ease*2.4);
    m.material.opacity=0.82*(1-k);
  }
}
const arTxt=()=>descMagia('ar');
