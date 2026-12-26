// js/entrada/controles.js
// Teclado, mouse, toque e analógico virtual.

let idAndar = null, origem, idCamera = null, ultimo;
const base = document.getElementById('base'), pino = document.getElementById('pino');
const tela = render.domElement;
tela.style.touchAction='none';
let idZoom=null, segundo, distPinca=0;              // segundo dedo na tela = pinça de zoom
const distancia=()=>Math.hypot(ultimo.x-segundo.x, ultimo.y-segundo.y);
tela.addEventListener('wheel',e=>{ e.preventDefault(); if(!pausado) darZoom(zoom*Math.exp(e.deltaY*0.0012)); },{passive:false});

addEventListener('keydown',e=>{
  if(capturando){ e.preventDefault(); capturar(e.code); return; }
  teclas[e.code]=true;
  if(e.code.startsWith('Arrow')||e.code==='Space') e.preventDefault();
  if(e.repeat) return;
  if(e.code==='Escape'){ tratarEsc(); return; }
  if(pausaAberta) return;
  const a=acaoDe(e.code);
  if(a==='personagem'){ alternarMenu(); return; }
  if(pausado) return;
  executar(a);
});
addEventListener('keyup',e=>teclas[e.code]=false);
addEventListener('blur',()=>{for(const k in teclas) teclas[k]=false;});

function lugar(el,x,y){el.style.display='block'; el.style.left=x+'px'; el.style.top=y+'px';}
function moverAnalogico(e){
  const m=origem.r*0.55;
  let dx=e.clientX-origem.x, dy=e.clientY-origem.y;
  const f=Math.min(1,m/(Math.hypot(dx,dy)||1)); dx*=f; dy*=f;
  toque.x=dx/m; toque.y=-dy/m;
  lugar(pino,origem.x+dx,origem.y+dy);
}
tela.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('mousemove',e=>{
  if(document.pointerLockElement!==tela) return;
  yaw -= e.movementX*0.003;
  pitch = Math.max(pitchMin(),Math.min(PITCH_MAX,pitch+e.movementY*0.0025));
});
tela.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'){
    if(altAtivo || pausado) return;
    if(document.pointerLockElement!==tela) tela.requestPointerLock();
    else executar(acaoDe('Mouse'+e.button));
    return;
  }
  tela.setPointerCapture(e.pointerId);
  const rb=base.getBoundingClientRect(), cx=rb.left+rb.width/2, cy=rb.top+rb.height/2;
  if(e.pointerType!=='mouse' && idAndar===null && Math.hypot(e.clientX-cx,e.clientY-cy)<=rb.width*0.8){
    idAndar=e.pointerId; origem={x:cx,y:cy,r:rb.width/2};
    moverAnalogico(e);
  } else if(idCamera===null){ idCamera=e.pointerId; ultimo={x:e.clientX,y:e.clientY}; }
  else if(idZoom===null){ idZoom=e.pointerId; segundo={x:e.clientX,y:e.clientY}; distPinca=distancia(); }
});
tela.addEventListener('pointermove',e=>{
  if(e.pointerId===idAndar){
    moverAnalogico(e);
  } else if(idZoom!==null && (e.pointerId===idCamera || e.pointerId===idZoom)){
    const q={x:e.clientX,y:e.clientY};
    if(e.pointerId===idCamera) ultimo=q; else segundo=q;
    const d=distancia(); if(d>10 && distPinca>10) darZoom(zoom*distPinca/d); distPinca=d;   // afastar os dedos aproxima
  } else if(e.pointerId===idCamera){
    yaw -= (e.clientX-ultimo.x)*0.006;
    pitch = Math.max(pitchMin(),Math.min(PITCH_MAX,pitch+(e.clientY-ultimo.y)*0.004));
    ultimo={x:e.clientX,y:e.clientY};
  }
});
function soltar(e){
  if(e.pointerId===idAndar){idAndar=null; toque.x=toque.y=0; pino.style.left=pino.style.top='';}
  if(e.pointerId===idZoom) idZoom=null;
  else if(e.pointerId===idCamera){                   // o outro dedo da pinça passa a girar a câmera
    idCamera=idZoom; if(idZoom!==null) ultimo=segundo; idZoom=null;
  }
}
tela.addEventListener('pointerup',soltar);
tela.addEventListener('pointercancel',soltar);

function ajustar(){
  render.setSize(innerWidth,innerHeight);
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize',ajustar); ajustar();
