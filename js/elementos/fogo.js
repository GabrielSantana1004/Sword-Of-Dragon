// js/elementos/fogo.js
// Elemento FOGO: queimadura por aplicações; línguas de chama orgânicas e brasas.

function pFogo(x,y,z,vx,vy,vz,vida){
  if(typeof vfxChama3D==='function' && Math.random()<0.65){
    vfxChama3D(x, Math.max(0.05,y-0.25), z, vx*0.35, Math.max(0.5,vy*0.45), vz*0.35, 0.24, 0.44, 0.30, 0.78, vida||0.38, 1.0);
    return;
  }
  if(typeof vfxChama==='function'){
    vfxChama(x,y,z,vx,vy,vz, Math.random()<0.35?0xffe885:(Math.random()<0.5?0xff6e18:0xd42206), vida||0.42, 0.36+Math.random()*0.22, 0.85+Math.random()*0.35, 1.6);
    return;
  }
  gota(x,y,z,vx,vy,vz,vida);
}
// cada acerto recalcula o dano e renova a duração; o relógio da próxima aplicação não reinicia
function queimar(dm){
  const m=magia('fogo');
  burnDm=Math.max(1,Math.round(dm*porArma(m.queima)/100));
  burnInt=porArma(m.intervalo);
  if(burnT<=0) burnTick=burnInt;
  burnT=porArma(m.dur); burnRest=Math.round(burnT/burnInt);
}
const fogoTxt=()=>descMagia('fogo');
