// js/elementos/lava.js
// Fusão LAVA (terra+fogo): só bônus de ataque; gotas pesadas de magma que viram poças.

function pLava(x,y,z,vx,vy,vz,vida){
  if(typeof vfxGota==='function'){
    vfxGota(x,y,z,vx,vy,vz, Math.random()<0.3?0xffe066:(Math.random()<0.5?0xff4a18:0xa81604), vida||0.58, 0.24+Math.random()*0.16, 20, true);
    return;
  }
  gota(x,y,z,vx,vy,vz,vida);
}
const lavaTxt=()=>'Fusão Terra + Fogo: '+descMagia('lava')+'. Substitui os efeitos de terra e fogo.';
