// js/mapas/gerenciador-mapas.js
// Carrega/descarrega mapas. Cada mapa é registrado em MAPAS (ver js/mapas/_modelo-mapa.js).

const MAPAS = {};                 // id -> { limite, respawn, construir(grupo) }
let LIMITE = 24;                  // metade do lado da área jogável (muda a cada mapa)
let mapaAtual = null;
const grupoMapa = new THREE.Group(); cena.add(grupoMapa);
// Marcas do minimapa: cada mapa chama marcar() dentro de construir(), junto do modelo 3D.
//   tipo: 'terreno' | 'construcao' | 'obstaculo'     cor: opcional (ex.: '#3b6ea5' para água)
//   retângulo: {x,z,l,p,rot}   círculo: {x,z,r}   polígono: {pontos:[[x,z],...]}
let marcas=[];
let paredes=[];                   // paredes escaláveis e com colisão: {x,z,l,p,h}
const marcar=m=>marcas.push(m);
// obstáculos redondos (troncos), guardados numa grade para a colisão não percorrer o mapa inteiro
let grade={};
const GRADE_M=4;
function obstaculo(x,z,r){ const k=Math.floor(x/GRADE_M)+','+Math.floor(z/GRADE_M); (grade[k]||(grade[k]=[])).push({x,z,r}); }
function colidirObstaculos(p){
  const i=Math.floor(p.x/GRADE_M), j=Math.floor(p.z/GRADE_M);
  for(let a=i-1;a<=i+1;a++) for(let b=j-1;b<=j+1;b++) for(const o of grade[a+','+b]||[]){
    const dx=p.x-o.x, dz=p.z-o.z, d=Math.hypot(dx,dz), m=o.r+0.35;
    if(d<m && d>0.001){ p.x=o.x+dx/d*m; p.z=o.z+dz/d*m; }
  }
}
function carregarMapa(id){
  const m = MAPAS[id]; if(!m) throw new Error('Mapa inexistente: '+id);
  while(grupoMapa.children.length){ const o=grupoMapa.children[0]; grupoMapa.remove(o); o.traverse(f=>{ if(f.geometry) f.geometry.dispose(); }); }
  marcas=[]; paredes=[]; grade={};
  cena.background.setHex(m.ceu||0x1b2338); cena.fog.color.setHex(m.ceu||0x1b2338);
  [cena.fog.near,cena.fog.far]=m.neblina||[24,62];
  camera.far=m.alcanceCamera||100; camera.updateProjectionMatrix();
  m.construir(grupoMapa);
  LIMITE = m.limite; mapaAtual = m;
}
const pontoRespawn = () => mapaAtual ? mapaAtual.respawn : [0,0,6];
