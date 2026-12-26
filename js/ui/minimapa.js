// js/ui/minimapa.js
// Minimapa 2D: herói fixo no centro (seta); o mundo gira conforme a câmera.
// A seta mostra para onde o personagem está virado em relação à câmera.

const miniC=document.getElementById('minimapa'), miniX=miniC.getContext('2d');
const MINI_RAIO=18;   // metros visíveis do centro até a borda (diminua para aproximar)
const MINI_CORES={terreno:'#4a6b4f',construcao:'#b08a62',obstaculo:'#aaa397'};
const MINI_ORDEM=['terreno','construcao','obstaculo'];
const _miniDir=new THREE.Vector3();

function miniForma(m){
  const g=miniX; g.fillStyle=m.cor||MINI_CORES[m.tipo]; g.beginPath();
  if(m.pontos) m.pontos.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));
  else if(m.r) g.arc(m.x,m.z,m.r,0,Math.PI*2);
  else {
    g.save(); g.translate(m.x,m.z); g.rotate(-(m.rot||0)); g.rect(-m.l/2,-m.p/2,m.l,m.p); g.restore();
  }
  g.fill();
}

function desenharMinimapa(){
  const t=Math.round(miniC.clientWidth*Math.min(devicePixelRatio,2)); if(!t) return;
  if(miniC.width!==t) miniC.width=miniC.height=t;
  const g=miniX, meio=t/2, k=meio/MINI_RAIO, p=heroi.position;
  camera.getWorldDirection(_miniDir);
  const rumo=Math.atan2(_miniDir.x,_miniDir.z);      // direção para onde a câmera aponta
  const s=Math.sin(rumo)*k, c=Math.cos(rumo)*k;
  g.setTransform(1,0,0,1,0,0);
  g.fillStyle='#10141fdd'; g.fillRect(0,0,t,t);
  // Mundo (x,z): a frente da câmera aponta sempre para cima
  g.setTransform(-c,-s,s,-c, meio+c*p.x-s*p.z, meio+s*p.x+c*p.z);
  g.fillStyle='#28332e'; g.fillRect(-LIMITE,-LIMITE,LIMITE*2,LIMITE*2);
  for(const tipo of MINI_ORDEM) for(const m of marcas) if(m.tipo===tipo && (m.pontos || Math.hypot(m.x-p.x,m.z-p.z)<MINI_RAIO*1.6)) miniForma(m);
  g.strokeStyle='#c8b27c'; g.lineWidth=0.4; g.strokeRect(-LIMITE,-LIMITE,LIMITE*2,LIMITE*2);
  g.fillStyle='#e5564a'; for(const a of alvos) if(a.hpB>0){ g.beginPath(); g.arc(a.grupo.position.x,a.grupo.position.z,0.8,0,Math.PI*2); g.fill(); }
  // Seta do jogador
  g.setTransform(t/100,0,0,t/100,meio,meio);
  g.rotate(rumo-heroi.rotation.y);
  g.beginPath(); g.moveTo(0,-9); g.lineTo(6.5,7); g.lineTo(0,3); g.lineTo(-6.5,7); g.closePath();
  g.fillStyle='#ffd24a'; g.strokeStyle='#1d2433'; g.lineWidth=2; g.stroke(); g.fill();
}
