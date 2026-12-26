// js/elementos/agua.js
// Elemento ÁGUA: lentidão; respingos fluidos, gotas alongadas e névoa.

const aguaTxt=()=>descMagia('agua');
function respingar(x,y,z,n,f){
  const q = n || 10, spMax = f || 4;
  for(let i=0;i<q;i++){
    const a=Math.random()*6.283, s=(0.35+Math.random()*0.8)*spMax;
    if(typeof vfxGota==='function'){
      vfxGota(x,y,z, Math.cos(a)*s, 2.2+Math.random()*spMax*0.9, Math.sin(a)*s, i%3===0?0xeefbff:(i%3===1?0x42c2ff:0x1472d8), 0.45+Math.random()*0.32, 0.22+Math.random()*0.18, 16, false);
    } else gota(x,y,z,Math.cos(a)*s,2+Math.random()*spMax,Math.sin(a)*s,0.5+Math.random()*0.4);
  }
  if(typeof vfxFumaca==='function'){
    const nv = Math.max(2, Math.round(q*0.22));
    for(let i=0;i<nv;i++){
      const a=Math.random()*6.283, s=0.8+Math.random()*spMax*0.4;
      vfxFumaca(x+(Math.random()-0.5)*0.4, Math.max(0.25,y*0.8), z+(Math.random()-0.5)*0.4, Math.cos(a)*s, 0.8+Math.random()*1.2, Math.sin(a)*s, 0xd8f5ff, 0.48+Math.random()*0.22, 0.28, 1.05, 0.30, 0.3, 2.6);
    }
  }
  if(y < 0.7 && typeof vfxOndaAguaSolo==='function'){
    vfxOndaAguaSolo(x, z, 0.5, Math.min(4.2, spMax*0.65), 0.52);
  }
}
const matAgua=()=>new THREE.MeshBasicMaterial({color:0x4fb8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false,fog:false});
function arco(r0,r1,len){ const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,28,1,-Math.PI/2-len/2,len),matAgua()); m.rotation.x=-Math.PI/2; return m; }
const fxRaiz=new THREE.Group(); cena.add(fxRaiz);
const fxSlash=arco(1.1,2.5,1.7); fxRaiz.add(fxSlash);
const fxGiro=new THREE.Group(); fxRaiz.add(fxGiro);
for(let i=0;i<3;i++){ const a=arco(1.7,2.7,1.1); a.rotation.z=i*2.094; fxGiro.add(a); }
const fxColuna=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.9,2.4,18,1,true),matAgua()); fxColuna.visible=false; cena.add(fxColuna);
const fxAnel=new THREE.Mesh(new THREE.RingGeometry(0.8,1,36),matAgua()); fxAnel.rotation.x=-Math.PI/2; fxAnel.visible=false; cena.add(fxAnel);
const fxCupula=new THREE.Mesh(new THREE.SphereGeometry(1,28,14,0,Math.PI*2,0,Math.PI/2),matAgua()); fxCupula.visible=false; cena.add(fxCupula);
let fxT=0, fxTipo=0, fxMarca=false; const fxPos=new THREE.Vector3();
function atualizarFx(dt){
  if(dt===0) return;
  atualizarParticulas(dt);
  emitirParticulasEspada();
  fxRaiz.visible=false; fxT=0; fxColuna.visible=fxAnel.visible=fxCupula.visible=false;
  if(!aguaOn || armaEq!=='espada') return;
  const p=heroi.position, ativo=tAtq>0, pr=ativo?1-tAtq/durAtq:0;
  if(ativo&&(tipoAtq===2||tipoAtq===4)){
    const ult=tipoAtq===4, ang=Math.random()*6.283, r=ult?3.3:2.2;
    const gx=p.x+Math.sin(ang)*r, gy=1+p.y, gz=p.z+Math.cos(ang)*r;
    if(typeof vfxGota==='function') vfxGota(gx,gy,gz, Math.cos(ang)*4.2, 1.4+Math.random()*2.0, -Math.sin(ang)*4.2, Math.random()<0.4?0xeefbff:0x36b8ff, 0.42, 0.24, 14, false);
  }
  if(ativo&&tipoAtq===3&&pr<0.65){
    const ang=Math.random()*6.283, r=1.6+Math.random();
    const bx=p.x+Math.sin(heroi.rotation.y)*0.8, bz=p.z+Math.cos(heroi.rotation.y)*0.8;
    if(typeof vfxGota==='function') vfxGota(bx+Math.cos(ang)*r,1.6+p.y+Math.random(),bz+Math.sin(ang)*r, -Math.cos(ang)*r*2.6,-0.6,-Math.sin(ang)*r*2.6, 0x8de2ff, 0.36, 0.20, 4, false);
  }
  if(!ativo) fxMarca=false;
}
