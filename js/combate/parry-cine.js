// js/combate/parry-cine.js
// Parry (choque de armas), cinemática da câmera e escudo; atordoamento do inimigo.

let cineT=0, cineSpark=false, cineEscudo=false;
const cineB2=new THREE.Vector3();
const escudoG=new THREE.Group(); escudoG.visible=false; cena.add(escudoG);
const escudoDisc=new THREE.Mesh(new THREE.CircleGeometry(1.5,6),matAgua()); escudoG.add(escudoDisc);
const escudoAnel=new THREE.Mesh(new THREE.RingGeometry(1.36,1.5,6),matAgua()); escudoAnel.material.opacity=0.85; escudoG.add(escudoAnel); const CINE=1.45, cineM=new THREE.Vector3(), cineD=new THREE.Vector3(), cineLado=new THREE.Vector3(), cineH0=new THREE.Vector3(), cineH1=new THREE.Vector3(), cineB0=new THREE.Vector3(), cineB1=new THREE.Vector3();
const flashC=new THREE.Mesh(new THREE.SphereGeometry(0.35,12,8),new THREE.MeshBasicMaterial({color:0xfff6c0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,fog:false,depthWrite:false}));
cena.add(flashC);
const CINE_VARS=[
  {l:0.9,f:-1.3,alt0:0.35,altE:0.3,roll:0.12,dc0:3.8,dcE:1.1,look:1.5,v:1},
  {l:0.9,f:-1.0,alt0:0.3,altE:0.2,roll:0.16,dc0:3.2,dcE:0.8,look:1.5,v:0.6},
  {l:0.55,f:2.2,alt0:0.3,altE:0.3,roll:-0.1,dc0:3.6,dcE:1.0,look:1.5,v:0.85},
  {l:0.35,f:-3.2,alt0:0.6,altE:0.2,roll:0.08,dc0:3.4,dcE:0.8,look:1.4,v:1},
  {l:0.8,f:-0.6,alt0:3.0,altE:-0.8,roll:0.05,dc0:3.4,dcE:0.8,look:1.2,v:0.8},
  {l:1.0,f:0.2,alt0:0.12,altE:0.15,roll:-0.2,dc0:2.8,dcE:0.6,look:1.6,v:0.5},
  {l:0.9,f:-0.2,alt0:0.9,altE:0,roll:0.1,dc0:2.4,dcE:0.3,look:1.5,v:0.7},
  {l:0.5,f:2.6,alt0:2.6,altE:-0.6,roll:-0.08,dc0:3.6,dcE:0.9,look:1.4,v:0.8},
  {l:0.3,f:3.4,alt0:0.5,altE:0.2,roll:0.1,dc0:3.4,dcE:0.8,look:1.5,v:0.9},
  {l:0.5,f:0,alt0:5.0,altE:-1.4,roll:0,dc0:2.4,dcE:0.4,look:1.0,v:0.75},
  {l:1.0,f:-0.8,alt0:1.2,altE:0.3,roll:0.06,dc0:5.0,dcE:2.0,look:1.5,v:1},
  {l:0.9,f:-0.4,alt0:0.4,altE:0.2,roll:0.14,dc0:4.4,dcE:2.2,look:1.5,v:0.55}
];
let cineV=1, cineVar=CINE_VARS[0], cineUlt=-1, cineSg=1;
function iniciarCine(hp,bp){
  let dx=bp.x-hp.x, dz=bp.z-hp.z; const d=Math.hypot(dx,dz)||1; dx/=d; dz/=d;
  cineD.set(dx,0,dz); cineM.set((hp.x+bp.x)/2,0,(hp.z+bp.z)/2); cineLado.set(-dz,0,dx);
  cineH0.set(hp.x,0,hp.z); cineB0.set(bp.x,0,bp.z);
  cineEscudo = armaEq==='cajado';
  const sh=cineEscudo?2.0:1.15, sb=cineEscudo?2.9:1.15;
  cineH1.set(limitar(cineM.x-dx*sh),0,limitar(cineM.z-dz*sh)); cineB1.set(limitar(cineM.x+dx*sb),0,limitar(cineM.z+dz*sb));
  cineB2.set(limitar(cineM.x+dx*1.15),0,limitar(cineM.z+dz*1.15));
  heroi.rotation.y=Math.atan2(dx,dz); boneco.rotation.y=Math.atan2(-dx,-dz);
  let vi; do{ vi=Math.floor(Math.random()*CINE_VARS.length); }while(vi===cineUlt);
  cineUlt=vi;
  const base=CINE_VARS[vi], sg=-cineSg; cineSg=sg;
  cineVar={...base,l:base.l*sg,roll:base.roll*sg}; cineV=base.v*0.85;
  cineT=CINE*cineV; cineSpark=false;
}
function somarAtord(n){
  if(atordado) return;
  atordB=Math.min(100,atordB+n);
  if(atordB>=100){ atordado=true; tAtord=10; estB='espera'; tB=0.5; atingiuB=true; for(const c of contornos) c.visible=false; }
}
