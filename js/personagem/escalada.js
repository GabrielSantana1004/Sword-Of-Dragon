// js/personagem/escalada.js
// Paredes (colisão, topo) e escalada: 1 = sobe, 2 = fica agarrado, 3 = quica para longe.
// As paredes são do mapa: cada uma é {x,z,l,p,h} (centro, largura, profundidade, altura).
const RAIO_CORPO=0.35, VEL_ESCALADA=4;
let parede=null, tQuique=0, quique={x:0,z:0}, tSemAgarrar=0;

// empurra uma posição para fora das paredes mais altas que ela
function colidirParedes(p){
  colidirObstaculos(p);
  for(const w of paredes){
    if(p.y>=w.h-0.05) continue;
    const mx=w.l/2+RAIO_CORPO, mz=w.p/2+RAIO_CORPO, dx=p.x-w.x, dz=p.z-w.z;
    if(Math.abs(dx)>=mx || Math.abs(dz)>=mz) continue;
    if(mx-Math.abs(dx)<mz-Math.abs(dz)) p.x=w.x+(dx<0?-mx:mx); else p.z=w.z+(dz<0?-mz:mz);
  }
}
// altura do chão embaixo do personagem (0, ou o topo de uma parede)
function pisoEm(p){
  let h=0;
  for(const w of paredes) if(p.y>=w.h-0.3 && Math.abs(p.x-w.x)<w.l/2+0.2 && Math.abs(p.z-w.z)<w.p/2+0.2) h=Math.max(h,w.h);
  return h;
}
// parede encostada e a direção que aponta para FORA dela
function paredeAoLado(p){
  for(const w of paredes){
    if(p.y>=w.h-0.05) continue;
    const mx=w.l/2+RAIO_CORPO, mz=w.p/2+RAIO_CORPO, dx=p.x-w.x, dz=p.z-w.z;
    if(Math.abs(dz)<w.p/2 && Math.abs(Math.abs(dx)-mx)<0.08) return {w,nx:Math.sign(dx),nz:0};
    if(Math.abs(dx)<w.l/2 && Math.abs(Math.abs(dz)-mz)<0.08) return {w,nx:0,nz:Math.sign(dz)};
  }
  return null;
}
function quicar(){
  quique={x:parede.nx,z:parede.nz}; tQuique=0.5; vy=11; saltosAr=0; parede=null; tSemAgarrar=0.12;
  heroi.rotation.y=Math.atan2(quique.x,quique.z);
}
// chamada no lugar da gravidade enquanto agarrado; devolve false se não há o que escalar
function atualizarEscalada(dt){
  tSemAgarrar=Math.max(0,tSemAgarrar-dt);
  const p=heroi.position, lado=arvore.escalar>0 && tEsq<=0 && tSemAgarrar<=0 ? paredeAoLado(p) : null;
  if(!lado){ parede=null; return false; }
  const rumo=entrada.n>0.05 ? entrada.x*lado.nx+entrada.z*lado.nz : 0;   // <0 = indo contra a parede
  const empurra=rumo<-0.3, solta=rumo>0.3;
  const chegouQuicando=tQuique>0 && arvore.escalar>=3;
  if(solta && parede){ parede=null; tSemAgarrar=0.25; return false; }
  if(!(empurra || chegouQuicando || (parede && arvore.escalar>=2))){ parede=null; return false; }
  parede=lado; tQuique=0; saltosAr=0; vy=0;
  heroi.rotation.y=Math.atan2(-lado.nx,-lado.nz);
  if(empurra){
    p.y+=VEL_ESCALADA*dt;
    if(p.y>=lado.w.h){ p.y=lado.w.h; p.x-=lado.nx*(RAIO_CORPO+0.3); p.z-=lado.nz*(RAIO_CORPO+0.3); parede=null; }   // sobe no topo
  }
  return true;
}
