// js/combate/mira-assistida.js
// Assistência de mira (auto-alvo).

let mirandoAssist=false, yawMira=null;
const vMira=new THREE.Vector3();
function alvoMira(){
  let melhor=null, md=1e9;
  for(const a of alvos){
    if(a.hpB<=0) continue;
    const al=a.grupo.position;
    vMira.set(al.x,1.2,al.z).project(camera);
    if(vMira.z>1 || Math.abs(vMira.x)>1 || Math.abs(vMira.y)>1) continue;
    const d=Math.hypot(al.x-heroi.position.x,al.z-heroi.position.z);
    if(d<md && d<30){ md=d; melhor=al; }
  }
  return melhor;
}
