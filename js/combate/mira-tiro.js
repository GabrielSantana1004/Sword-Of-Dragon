// js/combate/mira-tiro.js
// Mira por cima do ombro, cálculo do tiro e feixe do cajado.

const fxFeixe=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0x4fb8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
fxFeixe.visible=false; cena.add(fxFeixe);
const _z=new THREE.Vector3(0,0,1), _cam=new THREE.Vector3(), _f=new THREE.Vector3(), _aim=new THREE.Vector3();
const tiroO=new THREE.Vector3(), tiroD=new THREE.Vector3(0,0,1);
let tiroFixo=false;
const pitchMin=()=>(travado && (armaEq==='cajado'||armaEq==='arco')) ? -0.8 : -0.35;
function camOmbro(){
  const p=heroi.position, s=Math.sin(yaw), c=Math.cos(yaw), cp=Math.cos(pitch), sp=Math.sin(pitch);
  const eyeY=1.6+p.y*0.6; let dd=6;
  if(sp<0) dd=Math.min(dd,Math.max(0.8,(eyeY-0.4)/(-sp)));
  _cam.set(p.x+s*dd*cp+c*0.8, eyeY+dd*sp, p.z+c*dd*cp-s*0.8);
  _f.set(-s*cp,-sp,-c*cp);
}
function calcularTiro(){
  const p=heroi.position, th=heroi.rotation.y, fx=Math.sin(th), fz=Math.cos(th);
  tiroO.set(p.x+fx*0.9+Math.cos(th)*0.42, 1.3+p.y, p.z+fz*0.9-Math.sin(th)*0.42);
  if(travado){
    camOmbro();
    let t=60;
    for(const a of alvos){ if(a.hpB<=0) continue; const bp=a.grupo.position;
      const ox=_cam.x-bp.x, oy=_cam.y-1.2, oz=_cam.z-bp.z;
      const b=ox*_f.x+oy*_f.y+oz*_f.z, cc=ox*ox+oy*oy+oz*oz-1.69, disc=b*b-cc;
      if(disc>=0){ const t1=-b-Math.sqrt(disc); if(t1>0 && t1<t) t=t1; }
    }
    if(_f.y<-0.001){ const tg=-_cam.y/_f.y; if(tg>0 && tg<t) t=tg; }
    _aim.set(_cam.x+_f.x*t,_cam.y+_f.y*t,_cam.z+_f.z*t);
    tiroD.subVectors(_aim,tiroO);
    if(tiroD.lengthSq()<4) tiroD.copy(_f);
  } else if(cfg.mira){
    const al=alvoMira();
    if(al) tiroD.set(al.x-tiroO.x,1.2-tiroO.y,al.z-tiroO.z); else tiroD.set(fx,0,fz);
  } else tiroD.set(fx,0,fz);
  tiroD.normalize();
}
function atualizarTiro(){
  if(!(armaEq==='cajado'||armaEq==='arco')) return;
  if(tAtq>0){ if(!tiroFixo){ calcularTiro(); if(1-tAtq/durAtq>=iniAtq) tiroFixo=true; } }
  else { tiroFixo=false; calcularTiro(); }
}
function atualizarFeixe(){
  fxFeixe.visible = false;
  if(typeof atualizarFeixeVisual==='function') atualizarFeixeVisual(Q.dt||0);
}
