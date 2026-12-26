// js/personagem/heroi-modelo.js
// Modelo do herói (peças de caixa) e das armas que ele segura.

const heroi = new THREE.Group();
cena.add(heroi);
// Só o esqueleto (juntas) e as armas. A aparência de cada personagem está em personagem/lista/.
const quadril = new THREE.Group(); quadril.position.y=0.62; heroi.add(quadril);   // pivô da inclinação do tronco
const corpo = new THREE.Group(); corpo.position.y=-0.62; quadril.add(corpo);
function perna(x){ const g=new THREE.Group(); g.position.set(x,0.62,0); g.rotation.order='YXZ'; heroi.add(g); return g; }
const pernaE=perna(-0.17), pernaD=perna(0.17);
const lencoPG=new THREE.Group(); lencoPG.position.set(-0.08,1.14,-0.22); corpo.add(lencoPG);   // lenço/capa: voa com a velocidade
const cabeca = new THREE.Group(); cabeca.position.y=1.22; corpo.add(cabeca);   // pivô no pescoço
const espetos=[];                                                             // peças que balançam (cabelo)
function braco(x){ const g=new THREE.Group(); g.position.set(x,1.18,0); corpo.add(g); return g; }
const bracoE=braco(-0.42), bracoD=braco(0.42);
// braços articulados (com arma): ombro -> cotovelo -> mão. São posicionados em heroi-bracos.js
function bracoArticulado(lado){
  const sup=new THREE.Group(), ant=new THREE.Group(), mao=new THREE.Group(); corpo.add(sup,ant,mao);
  return {lado,sup,ant,mao};
}
const bracosArma=[bracoArticulado(-1),bracoArticulado(1)];
// armas: cada grupo é só a arma, apontando para +z; a pose vem do arquivo de cada arma
const pivoEspada = new THREE.Group(); corpo.add(pivoEspada);
const bracoEspada = new THREE.Group(); bracoEspada.rotation.order='YXZ'; pivoEspada.add(bracoEspada);
peca(new THREE.BoxGeometry(0.09,0.09,0.09),0xc9962f,0,-0.2,-0.04,bracoEspada);  // pomo
peca(new THREE.BoxGeometry(0.07,0.07,0.34),0x5b3d2d,0,-0.2,0.15,bracoEspada);   // cabo
peca(new THREE.BoxGeometry(0.09,0.34,0.08),0xc9962f,0,-0.2,0.35,bracoEspada);   // guarda
peca(new THREE.BoxGeometry(0.045,0.17,0.86),0xd5dbe4,0,-0.2,0.81,bracoEspada);  // lâmina
peca(new THREE.BoxGeometry(0.052,0.04,0.84),0x97a1b0,0,-0.2,0.80,bracoEspada);  // vinco
const pontaEsp=peca(new THREE.BoxGeometry(0.043,0.12,0.12),0xd5dbe4,0,-0.2,1.24,bracoEspada); pontaEsp.rotation.x=Math.PI/4;
const bracoCajado = new THREE.Group(); bracoCajado.rotation.order='YXZ'; bracoCajado.visible=false; corpo.add(bracoCajado);
peca(new THREE.BoxGeometry(0.08,0.08,1.7),0x8a5a2b,0,0,0.6,bracoCajado);
peca(new THREE.BoxGeometry(0.13,0.13,0.1),0x5b3d2d,0,0,-0.22,bracoCajado);
peca(new THREE.BoxGeometry(0.14,0.14,0.12),0x5b3d2d,0,0,1.36,bracoCajado);
const orbeCajado=new THREE.Mesh(new THREE.SphereGeometry(0.16,14,10),new THREE.MeshBasicMaterial({color:0xffe4a8,fog:false}));
orbeCajado.position.set(0,0,1.55); bracoCajado.add(orbeCajado);
const haloCajado=new THREE.Mesh(new THREE.SphereGeometry(0.28,12,8),new THREE.MeshBasicMaterial({color:0xffe4a8,transparent:true,opacity:0.32,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
haloCajado.position.set(0,0,1.55); bracoCajado.add(haloCajado);
const bracoArco = new THREE.Group(); bracoArco.rotation.order='YXZ'; bracoArco.visible=false; corpo.add(bracoArco);
const arcoCorpo = new THREE.Group(); bracoArco.add(arcoCorpo);
for(const l of [-1,1]){                                                      // duas lâminas curvas; z = 0.5 é o punho
  const pts=[[0,0.5],[0.22,0.49],[0.42,0.39],[0.56,0.24],[0.64,0.26]];
  for(let i=0;i<pts.length-1;i++){
    const [y0,z0]=pts[i], [y1,z1]=pts[i+1], dy=(y1-y0)*l, dz=z1-z0;
    const m=peca(new THREE.BoxGeometry(0.07,0.07,Math.hypot(dy,dz)+0.04),i===3?0x5b3d2d:0x9a6228,0,(y0+y1)*l/2,(z0+z1)/2,arcoCorpo);
    m.rotation.x=-Math.atan2(dy,dz);
  }
}
peca(new THREE.BoxGeometry(0.09,0.18,0.09),0x5b3d2d,0,0,0.5,arcoCorpo);
const cordas=[-1,1].map(l=>{ const m=peca(new THREE.BoxGeometry(0.016,0.016,1),0xe6e0d0,0,0,0,bracoArco); m.userData.l=l; return m; });
const flechaNock = new THREE.Group(); flechaNock.visible=false; bracoArco.add(flechaNock);
peca(new THREE.BoxGeometry(0.03,0.03,0.72),0x8a5a2b,0,0,0.36,flechaNock);
peca(new THREE.BoxGeometry(0.08,0.08,0.11),0xcfd6dd,0,0,0.76,flechaNock).rotation.z=Math.PI/4;
peca(new THREE.BoxGeometry(0.02,0.11,0.12),0xc5392b,0,0,0.06,flechaNock);
// puxa 0 = corda em repouso, 1 = totalmente puxada
function puxarCorda(puxa){
  const nz=0.24-0.3*puxa;
  for(const m of cordas){
    const dy=m.userData.l*0.56, dz=0.24-nz;
    m.position.set(0,dy/2,(0.24+nz)/2); m.scale.z=Math.hypot(dy,dz); m.rotation.x=-Math.atan2(dy,dz);
  }
  flechaNock.position.z=nz;
}
puxarCorda(0);
