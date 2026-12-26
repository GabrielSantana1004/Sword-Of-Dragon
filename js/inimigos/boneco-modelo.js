// js/inimigos/boneco-modelo.js
// Modelo do boneco de treino, contornos de aviso e ondas de ataque.

let boneco = new THREE.Group(); boneco.position.set(0,0,-8); cena.add(boneco);
let corpoB = peca(new THREE.CylinderGeometry(0.55,0.55,1.6,16),0xb5651d,0,0.8,0,boneco);
peca(new THREE.SphereGeometry(0.4,16,12),0xc98a4b,0,1.95,0,boneco);
let bracoB = new THREE.Group(); bracoB.position.set(0,1.2,0); boneco.add(bracoB);
peca(new THREE.BoxGeometry(0.2,0.2,1.2),0x6b3d12,0,0,0.6,bracoB);
let contornos = [], matsC = [];
for(const [e,op] of [[0.05,0.7],[0.13,0.35],[0.23,0.15]]){
  const mat = new THREE.MeshBasicMaterial({color:0xffe033, side:THREE.BackSide, transparent:true, opacity:op, depthWrite:false, blending:THREE.AdditiveBlending, fog:false});
  mat.userData.base = op; matsC.push(mat);
  for(const [geo,x,y,z,pai] of [
    [new THREE.CylinderGeometry(0.55+e,0.55+e,1.6+e*2,16),0,0.8,0,boneco],
    [new THREE.SphereGeometry(0.4+e,16,12),0,1.95,0,boneco],
    [new THREE.BoxGeometry(0.2+e*2,0.2+e*2,1.2+e*2),0,0,0.6,bracoB]
  ]){ const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); m.visible=false; pai.add(m); contornos.push(m); }
}
let onda = new THREE.Mesh(new THREE.RingGeometry(0.86,1,48), new THREE.MeshBasicMaterial({color:0xff3b29,transparent:true,opacity:0.75,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
onda.rotation.x=-Math.PI/2; onda.visible=false; cena.add(onda);
let ondaFill = new THREE.Mesh(new THREE.CircleGeometry(1,48), new THREE.MeshBasicMaterial({color:0xff2211,transparent:true,opacity:0.14,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
ondaFill.rotation.x=-Math.PI/2; ondaFill.visible=false; cena.add(ondaFill);
let haloAtord = new THREE.Group(); haloAtord.position.y=2.55; haloAtord.visible=false; boneco.add(haloAtord);
for(let i=0;i<3;i++){
  const st=new THREE.Mesh(new THREE.OctahedronGeometry(0.11,0),new THREE.MeshBasicMaterial({color:0xfff08a,fog:false}));
  const a=i*(Math.PI*2/3); st.position.set(Math.cos(a)*0.58,0,Math.sin(a)*0.58); haloAtord.add(st);
}
const ondaU = new THREE.Mesh(new THREE.RingGeometry(0.88,1,48), new THREE.MeshBasicMaterial({color:0x3d8bff,transparent:true,opacity:0.8,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
ondaU.rotation.x=-Math.PI/2; ondaU.visible=false; cena.add(ondaU);
