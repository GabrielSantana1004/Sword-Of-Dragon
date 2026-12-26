// js/elementos/gelo.js
// Fusão GELO (água+terra): paralisia e quebra.
// Bloco cristalino com shader Fresnel e superfície congelada hexagonal no chão.

function pGelo(x,y,z,vx,vy,vz,vida){
  if(typeof vfxCristal==='function'){
    vfxCristal(x,y,z,vx,vy,vz, Math.random()<0.45?0xffffff:0x8be6ff, vida||0.5, 0.22+Math.random()*0.14, 13);
    return;
  }
  gota(x,y,z,vx,vy,vz,vida);
}

// Bloco de gelo facetado com shader Fresnel + aglomerado de cristais + base congelada
let blocoG = new THREE.Group(); blocoG.visible = false; cena.add(blocoG);
{
  const matCris = typeof MAT_CRISTAL_GELO!=='undefined' ? MAT_CRISTAL_GELO
    : new THREE.MeshBasicMaterial({color:0xaee9ff,transparent:true,opacity:0.55,depthWrite:false,fog:false});
  const nucleo = new THREE.Mesh(new THREE.OctahedronGeometry(1.16, 0), matCris);
  nucleo.scale.set(0.95, 1.58, 0.95); blocoG.add(nucleo);
  const espinhos = [
    [-0.72,-0.55, 0.35,  0.22, 0.48, 0.38, 1.15],
    [ 0.74,-0.52,-0.30, -0.18,-0.44, 0.36, 1.05],
    [ 0.28,-0.68, 0.72,  0.48,-0.16, 0.34, 0.92],
    [-0.36,-0.64,-0.70, -0.46, 0.20, 0.35, 0.96],
    [ 0.48, 0.62, 0.32,  0.28,-0.38, 0.26, 0.78],
    [-0.45, 0.56,-0.34, -0.26, 0.35, 0.24, 0.72]
  ];
  for(const [x,y,z,rx,rz,sx,sy] of espinhos){
    const sp = new THREE.Mesh(new THREE.ConeGeometry(sx, sy*1.5, 5), matCris);
    sp.position.set(x,y,z); sp.rotation.set(rx, Math.random()*3, rz); blocoG.add(sp);
  }
  const geada = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({
    map: typeof TEX_GEADA!=='undefined'?TEX_GEADA:null, color:0xdff8ff,
    transparent:true, opacity:0.86, depthWrite:false, fog:false
  }));
  geada.rotation.x = -Math.PI/2; geada.position.y = -1.56; blocoG.add(geada);
  blocoG.userData.mat = matCris;
  blocoG.userData.geada = geada;
}
function congelar(dm){ ultDm=dm; if(congT<=0 && degeloT<=0){ congT=porArma(magia('gelo').congela); } }
const geloTxt=()=>'Fusão Água + Terra: '+descMagia('gelo')+'. Substitui os efeitos de água e terra.';
