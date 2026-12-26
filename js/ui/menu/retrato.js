// js/ui/menu/retrato.js
// Retrato 3D do herói no menu.

function clonarNeutro(){
  const sv=[];
  heroi.traverse(o=>sv.push([o,o.rotation.clone(),o.position.clone(),o.scale.clone()]));
  for(const o of [pernaE,pernaD,bracoE,bracoD,quadril,cabeca,corpo,lencoPG]) o.rotation.set(0,0,0);
  espetos.forEach(m=>{ m.rotation.x=m.userData.rx; });
  pernaE.position.y=pernaD.position.y=0.62; quadril.position.y=0.62; heroi.scale.set(1,1,1);
  poseRepouso();
  const c=heroi.clone(true);
  for(const [o,r,p,s] of sv){ o.rotation.copy(r); o.position.copy(p); o.scale.copy(s); }
  return c;
}
let rP, cenaP, camP, cloneP, rodando=false;
function montarPreview(){
  if(!rP){
    rP=new THREE.WebGLRenderer({canvas:document.getElementById('retrato'),alpha:true,antialias:true});
    rP.setPixelRatio(1); rP.setSize(190,276,false);
    cenaP=new THREE.Scene(); camP=new THREE.PerspectiveCamera(35,190/276,0.1,50);
    camP.position.set(0,1.3,6.5); camP.lookAt(0,1,0);
    cenaP.add(new THREE.HemisphereLight(0xdfe8ff,0x3a3428,1.1));
    const l=new THREE.DirectionalLight(0xfff0d0,0.7); l.position.set(3,5,4); cenaP.add(l);
    const sombra=new THREE.Mesh(new THREE.CircleGeometry(0.9,24),new THREE.MeshBasicMaterial({color:0x2d2858}));
    sombra.rotation.x=-Math.PI/2; sombra.position.y=0.01; cenaP.add(sombra);
  }
  if(cloneP) cenaP.remove(cloneP);
  cloneP=clonarNeutro(); cloneP.position.set(0,0,0); cloneP.rotation.set(0,0,0); cloneP.scale.set(1,1,1); cenaP.add(cloneP);
}
function rodarPreview(){
  if(rodando) return; rodando=true;
  (function f(){ if(!pausado||aba!==1){ rodando=false; return; } cloneP.rotation.y+=0.012; rP.render(cenaP,camP); requestAnimationFrame(f); })();
}
