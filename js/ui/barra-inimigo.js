// js/ui/barra-inimigo.js
// Barras de vida e atordoamento que acompanham o inimigo na tela.

const caixaB = document.getElementById('barraB'), caixaAt = document.getElementById('barraAt'), barraAt = document.getElementById('atordB'), vB = new THREE.Vector3();
function posicionarBarra(){
  vB.set(boneco.position.x,2.7,boneco.position.z).project(camera);
  if(hpB<=0 || (armaEq!=='arco' && tipoB==='parry' && (estB==='aviso' || estB==='golpe')) || vB.z>1 || Math.hypot(boneco.position.x-heroi.position.x,boneco.position.z-heroi.position.z)>30){ caixaB.style.display='none'; caixaAt.style.display='none'; return; }
  const trB='translate('+((vB.x*0.5+0.5)*innerWidth)+'px,'+((-vB.y*0.5+0.5)*innerHeight)+'px)';
  caixaB.style.display='block'; caixaB.style.transform=trB;
  caixaAt.style.display='block'; caixaAt.style.transform=trB;
}
