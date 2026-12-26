// js/elementos/particulas-arma.js
// Partículas próprias de cada elemento ao longo do arco da espada durante os golpes.

function emitirParticulasEspada(){
  if(!(tAtq>0 && armaEq==='espada')) return;
  const p = heroi.position, th = heroi.rotation.y;
  const a = th + (Math.random()-0.5)*2.1, r = 1.1 + Math.random()*1.55;
  const px = p.x+Math.sin(a)*r, py = 0.7+Math.random()*1.1+p.y, pz = p.z+Math.cos(a)*r;

  if(raioOn && Math.random()<0.85){
    pRaio(px,py,pz, Math.sin(a)*5,(Math.random()-0.5)*3,Math.cos(a)*5, 0.16);
    if(Math.random()<0.25) relampago(px,py,pz, px+(Math.random()-0.5)*1.4, Math.max(0.1,py-0.8), pz+(Math.random()-0.5)*1.4, 0.75, 0.12);
  }
  if(lavaOn && Math.random()<0.85){
    pLava(px,py,pz, Math.sin(a)*2.2, 1.5+Math.random()*2.5, Math.cos(a)*2.2, 0.55);
    if(Math.random()<0.3) vfxFumaca(px,py+0.15,pz, Math.sin(a)*0.8, 1.2, Math.cos(a)*0.8, 0x261c1a, 0.55, 0.22, 0.75, 0.42, -1.0, 2);
  }
  if(geloOn && Math.random()<0.75){
    pGelo(px,py,pz, Math.sin(a)*2.4, 0.6+Math.random()*1.8, Math.cos(a)*2.4, 0.46);
    if(Math.random()<0.35) vfxFumaca(px,py,pz, Math.sin(a)*1.0, -0.35, Math.cos(a)*1.0, 0xd8f5ff, 0.52, 0.25, 0.85, 0.28, 1.0, 2.2);
  }
  if(fogoOn && Math.random()<0.85){
    pFogo(px,py,pz, Math.sin(a)*1.8, 2.0+Math.random()*2.2, Math.cos(a)*1.8, 0.36);
    if(Math.random()<0.28) vfxFumaca(px,py+0.2,pz, Math.sin(a)*0.7, 1.5, Math.cos(a)*0.7, 0x2c201d, 0.56, 0.22, 0.82, 0.38, -1.4, 1.8);
  }
  if(terraOn && Math.random()<0.8){
    pTerra(px,py,pz, Math.sin(a)*2.8, 1.0+Math.random()*1.8, Math.cos(a)*2.8, 0.52);
    if(Math.random()<0.45) vfxFumaca(px, Math.max(0.25,py*0.5), pz, Math.sin(a)*1.5, 0.4, Math.cos(a)*1.5, 0x9c8266, 0.52, 0.32, 1.05, 0.46, 0.2, 2.6);
  }
  if(aguaOn && Math.random()<0.85){
    vfxGota(px,py,pz, Math.sin(a)*3.5, 1.0+Math.random()*2.2, Math.cos(a)*3.5, Math.random()<0.35?0xeefbff:0x32b6ff, 0.42, 0.22, 14, false);
  }
  if(arOn && Math.random()<0.75){
    vfxRisco(px,py,pz, -Math.cos(a)*6.5, (Math.random()-0.5)*1.2, Math.sin(a)*6.5, Math.random()<0.5?0xffffff:0x9ff5e8, 0.2, 0.5, 1.25, 0, 2.8);
  }
}
