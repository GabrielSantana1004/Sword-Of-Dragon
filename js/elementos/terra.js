// js/elementos/terra.js
// Elemento TERRA: empurrão (knockback); pedras angulares e poeira densa.

function pTerra(x,y,z,vx,vy,vz,vida){
  if(typeof vfxEstilha==='function'){
    vfxEstilha(x,y,z,vx,vy,vz, Math.random()<0.5?0x8d6e47:0x5a412a, 0x000000, vida||0.6, 0.7+Math.random()*0.6, 20, true, 'rocha');
    return;
  }
  gota(x,y,z,vx,vy,vz,vida);
}
const kbR={t:0,T:0.3,dx:0,dz:0,d:0};
function empurrar(dx,dz,d){ const n=Math.hypot(dx,dz)||1; kbR.dx=dx/n; kbR.dz=dz/n; kbR.d=d; kbR.t=kbR.T=0.3; }
const terraTxt=()=>descMagia('terra');
const terraArma=a=>'';
