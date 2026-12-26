// js/inimigos/sombrio.js
// Inimigo "Sombrio": o corpo do Ares, com cores escuras, olhos vermelhos e espada negra.
// O modelo é copiado da ficha do Ares (personagem/lista/heroi.js): se ele mudar, o Sombrio muda junto.
// Cada parte vira uma malha só (leve para ter dezenas em campo).

const VIDA_SOMBRIO=500;
let geosSombrio=null;

// roda o montar() do Ares anotando as caixas em vez de criar as peças no herói
function copiarCorpoAres(){
  const caixas=[], blocoReal=bloco, balancoReal=balanco;
  bloco=(pai,cor,w,h,d,x,y,z)=>{ const o=new THREE.Object3D(); o.position.set(x,y,z); caixas.push({pai,cor,w,h,d,o}); return o; };
  balanco=(pai,x,y,z,rx,rz)=>{ const o=new THREE.Object3D(); o.position.set(x,y,z); o.rotation.set(rx||0,0,rz||0); o.userData.pai=pai; return o; };
  try{ PERSONAGENS.heroi.montar(); } finally{ bloco=blocoReal; balanco=balancoReal; }
  return caixas;
}
const OLHO_ARES=0x2a1a14;
function escurecer(hex){
  const c=new THREE.Color(hex), l=c.r*0.3+c.g*0.59+c.b*0.11;
  c.lerp(new THREE.Color(l,l,l),0.45).multiplyScalar(0.34); c.b+=0.035; c.r+=0.008;
  return c;
}
// junta várias caixas em uma geometria com cor por vértice
function juntar(lista){
  const pos=[], nor=[], cor=[];
  for(const {geo,matriz,c} of lista){
    const g=geo.toNonIndexed(); g.applyMatrix4(matriz);
    pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array);
    for(let i=0;i<g.attributes.position.count;i++) cor.push(c.r,c.g,c.b);
    g.dispose(); geo.dispose();
  }
  const r=new THREE.BufferGeometry();
  r.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  r.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  r.setAttribute('color',new THREE.Float32BufferAttribute(cor,3));
  r.computeBoundingSphere(); return r;
}
function criarGeosSombrio(){
  const partes={tronco:[],pernaE:[],pernaD:[],bracoE:[],bracoD:[],olhos:[]};
  const M=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
  const braco=new THREE.Matrix4().makeRotationX(-1.05);   // braço da espada: para a frente
  for(const k of copiarCorpoAres()){
    let pai=k.pai; k.o.updateMatrix(); const m=k.o.matrix.clone();
    while(pai && pai.userData && pai.userData.pai){ pai.updateMatrix(); m.premultiply(pai.matrix); pai=pai.userData.pai; }
    let parte='tronco';
    if(pai===cabeca) m.premultiply(M(0,1.22,0));
    else if(pai===lencoPG) m.premultiply(M(-0.08,1.14,-0.22));
    else if(pai===pernaE) parte='pernaE';
    else if(pai===pernaD) parte='pernaD';
    else if(pai===bracoE) parte='bracoE';
    else if(pai===bracoD){ parte='bracoD'; m.premultiply(braco); }
    else if(pai!==corpo) continue;                        // braços articulados de arma: não usa
    if(k.cor===0xffffff && k.w<0.06) continue;            // brilho branco do olho
    const olho=k.cor===OLHO_ARES;
    partes[olho?'olhos':parte].push({geo:olho?new THREE.BoxGeometry(k.w*1.15,k.h*0.7,k.d):new THREE.BoxGeometry(k.w,k.h,k.d),
      matriz:olho?M(0,0,0.015).multiply(m):m, c:olho?new THREE.Color(0xff1a10):escurecer(k.cor)});
  }
  // espada negra com fio vermelho, na mão da frente
  const mao=new THREE.Vector3(0,-0.6,0).applyMatrix4(braco);
  for(const [w,h,d,z,hex] of [[0.07,0.07,0.34,0.02,0x17131a],[0.09,0.34,0.08,0.22,0x3a2a30],[0.05,0.16,0.9,0.7,0x25232c],[0.056,0.035,0.86,0.69,0x9c1c1c]])
    partes.bracoD.push({geo:new THREE.BoxGeometry(w,h,d),matriz:M(mao.x,mao.y,mao.z+z),c:new THREE.Color(hex)});
  const geos={}; for(const k in partes) geos[k]=juntar(partes[k]);
  geos.olhoMat=new THREE.MeshBasicMaterial({vertexColors:true,fog:false});
  geos.contorno=[0.05,0.13,0.23].map(e=>[
    [new THREE.BoxGeometry(0.66+e*2,1.0+e*2,0.42+e*2),0,0.75,0],
    [new THREE.BoxGeometry(0.88+e*2,0.95+e*2,0.88+e*2),0,1.68,0],
    [new THREE.BoxGeometry(0.1+e*2,0.2+e*2,1.3+e*2),mao.x,mao.y,mao.z+0.55]]);
  return geos;
}

function criarSombrio(x,z){
  const G=geosSombrio||(geosSombrio=criarGeosSombrio());
  const grupo=new THREE.Group(); grupo.position.set(x,0,z); grupo.rotation.y=Math.random()*6.283; cena.add(grupo);
  const material=new THREE.MeshLambertMaterial({vertexColors:true});
  const malha=(geo,pai,px,py,pz,mat)=>{ const m=new THREE.Mesh(geo,mat||material); m.position.set(px,py,pz); pai.add(m); return m; };
  const corpoB=malha(G.tronco,grupo,0,0,0); malha(G.olhos,grupo,0,0,0,G.olhoMat);
  const pE=malha(G.pernaE,grupo,-0.17,0.62,0), pD=malha(G.pernaD,grupo,0.17,0.62,0);
  const bE=malha(G.bracoE,grupo,-0.42,1.18,0);
  const bracoB=new THREE.Group(); bracoB.position.set(0.42,1.18,0); grupo.add(bracoB); malha(G.bracoD,bracoB,0,0,0);
  const contornos=[], matsC=[];
  [0.7,0.35,0.15].forEach((op,i)=>{
    const mat=new THREE.MeshBasicMaterial({color:0xffe033,side:THREE.BackSide,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
    mat.userData.base=op; matsC.push(mat);
    G.contorno[i].forEach(([geo,cx,cy,cz],j)=>{ const m=malha(geo,j===2?bracoB:grupo,cx,cy,cz,mat); m.visible=false; contornos.push(m); });
  });
  const clonar=o=>{ const m=o.clone(); m.material=o.material.clone(); m.visible=false; cena.add(m); return m; };
  const halo=alvoBoneco.halo.clone(); halo.position.y=2.75; halo.visible=false; grupo.add(halo);
  const ud=alvoBoneco.bloco.userData; alvoBoneco.bloco.userData={}; const bloco=alvoBoneco.bloco.clone(); alvoBoneco.bloco.userData=ud; bloco.visible=false; cena.add(bloco);
  const a=novoAlvo({grupo, corpoB, bracoB, contornos, matsC, onda:clonar(alvoBoneco.onda), ondaFill:clonar(alvoBoneco.ondaFill), halo, bloco, material,
    max:VIDA_SOMBRIO, lasca:0x2b2433});
  grupo.add(criarSombraContato(0.9));
  a.tB=1+Math.random()*2;
  let passo=Math.random()*6, andando=0;
  a.animar=(dt,dist)=>{
    if(dt<=0) return;
    andando+=((dist>dt*0.5?1:0)-andando)*Math.min(1,dt*10); passo+=dt*9;
    const s=Math.sin(passo)*0.6*andando;
    pE.rotation.x=s; pD.rotation.x=-s; bE.rotation.x=-s*0.8;
    if(a.estB==='espera') bracoB.rotation.x=0.3+s*0.3;
  };
  a.sumir=()=>{ const q=grupo.position;
    for(let i=0;i<10;i++) vfxFumaca(q.x+(Math.random()-0.5)*1.4,0.3+Math.random()*0.8,q.z+(Math.random()-0.5)*1.4,(Math.random()-0.5)*1.2,0.8+Math.random(),(Math.random()-0.5)*1.2,0x2a1838,0.8,0.4,1.4,0.6,0.2,1.8);
    for(let i=0;i<8;i++) vfxOrbe(q.x+(Math.random()-0.5),0.4+Math.random(),q.z+(Math.random()-0.5),(Math.random()-0.5),1.5+Math.random()*1.5,(Math.random()-0.5),0xff2a2a,0.6,0.18,0.02,-1,1.4,0,2);
  };
  return a;
}
