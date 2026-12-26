// js/efeitos/vfx-identidade.js
// Identidade visual unificada (paletas elementais), texturas procedurais, luz dinâmica e tremor de câmera.

const VFX_PALETA = {
  nenhum: { primaria:0xffe4a8, secundaria:0xc4954c, nucleo:0xffffff, luz:0xffdfa0, faisca:0xfff1c4, escura:0x5a4f40, fumaca:0xb8b0a2, css:'#ffe8b6', forma:'aco' },
  agua:   { primaria:0x2ea8ff, secundaria:0x0b4cb8, nucleo:0xeefbff, luz:0x4dc3ff, faisca:0xc8f3ff, escura:0x0d3668, fumaca:0xd8f4ff, css:'#6cd3ff', forma:'fluido' },
  terra:  { primaria:0xc28a4f, secundaria:0x6b4726, nucleo:0xf3e2c4, luz:0xd89c58, faisca:0xe6be84, escura:0x3f2c1c, fumaca:0x9c8266, css:'#e6b16e', forma:'pesado' },
  fogo:   { primaria:0xff6414, secundaria:0xa81600, nucleo:0xfff3b8, luz:0xff7426, faisca:0xffd359, escura:0x2a1410, fumaca:0x2f2523, css:'#ff8e3c', forma:'chama' },
  ar:     { primaria:0x9ff5e8, secundaria:0x3cb5ab, nucleo:0xffffff, luz:0xa8fff0, faisca:0xe8fffa, escura:0x3d6e6a, fumaca:0xd6f7f2, css:'#b8fff2', forma:'vento' },
  gelo:   { primaria:0x8be4ff, secundaria:0x2a88dc, nucleo:0xffffff, luz:0x99eeff, faisca:0xe2f9ff, escura:0x245880, fumaca:0xd4f2ff, css:'#b4f3ff', forma:'cristal' },
  lava:   { primaria:0xff3d12, secundaria:0x780a00, nucleo:0xffe26a, luz:0xff4d1a, faisca:0xffa833, escura:0x22120f, fumaca:0x281e1c, css:'#ff6238', forma:'magma' },
  raio:   { primaria:0x4b8bff, secundaria:0x1632d6, nucleo:0xf2f8ff, luz:0x66a3ff, faisca:0xc8e0ff, escura:0x121d4d, fumaca:0x5b76b8, css:'#7eb2ff', forma:'eletrico' }
};

function vfxChaveAtual(){
  if(geloOn) return 'gelo';
  if(lavaOn) return 'lava';
  if(raioOn) return 'raio';
  if(aguaOn) return 'agua';
  if(terraOn) return 'terra';
  if(fogoOn) return 'fogo';
  if(arOn) return 'ar';
  return 'nenhum';
}
const vfxAtual = () => VFX_PALETA[vfxChaveAtual()];

// Textura radial suave (para brilho aditivo, sombras de contato e halos)
function criarTexRadial(stops, tam){
  const cv = document.createElement('canvas'); cv.width = cv.height = tam||128;
  const ctx = cv.getContext('2d'), r = cv.width/2;
  const g = ctx.createRadialGradient(r,r,0,r,r,r);
  for(const [p,c] of stops) g.addColorStop(p,c);
  ctx.fillStyle = g; ctx.fillRect(0,0,cv.width,cv.height);
  const t = new THREE.CanvasTexture(cv); t.needsUpdate = true; return t;
}

const TEX_BRILHO = criarTexRadial([
  [0,   'rgba(255,255,255,1)'],
  [0.2, 'rgba(255,255,255,0.85)'],
  [0.5, 'rgba(255,255,255,0.28)'],
  [1,   'rgba(255,255,255,0)']
], 128);

const TEX_SOMBRA = criarTexRadial([
  [0,    'rgba(8,12,20,0.62)'],
  [0.55, 'rgba(8,12,20,0.32)'],
  [1,    'rgba(8,12,20,0)']
], 128);

const TEX_ANEL_RUNA = (function(){
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const ctx = cv.getContext('2d'), cx = 128, cy = 128;
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(cx,cy,106,0,Math.PI*2); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx,cy,90,0,Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx,cy,56,0,Math.PI*2); ctx.stroke();
  for(let i=0;i<12;i++){
    const a = i/12*Math.PI*2;
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(a)*58, cy+Math.sin(a)*58);
    ctx.lineTo(cx+Math.cos(a)*88, cy+Math.sin(a)*88);
    ctx.stroke();
    if(i%2===0){
      ctx.beginPath(); ctx.arc(cx+Math.cos(a)*98, cy+Math.sin(a)*98, 4.5, 0, Math.PI*2);
      ctx.fillStyle = '#fff'; ctx.fill();
    }
  }
  const t = new THREE.CanvasTexture(cv); t.needsUpdate = true; return t;
})();

// Sombras suaves de contato no chão para ancorar herói e boneco
function criarSombraContato(raio){
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(raio*2, raio*2),
    new THREE.MeshBasicMaterial({map:TEX_SOMBRA, transparent:true, depthWrite:false, opacity:0.9})
  );
  m.rotation.x = -Math.PI/2; m.position.y = 0.015; return m;
}
const sombraHeroi = criarSombraContato(1.05); cena.add(sombraHeroi);
const sombraBoneco = criarSombraContato(1.2); cena.add(sombraBoneco);

// ===== Iluminação dinâmica =====
const luzArma = new THREE.PointLight(0xffe4a8, 0, 7.5, 1.8); cena.add(luzArma);
const luzAtaque = new THREE.PointLight(0xffe4a8, 0, 12, 1.6); cena.add(luzAtaque);
const luzImpacto = new THREE.PointLight(0xffffff, 0, 14, 1.6); cena.add(luzImpacto);
const luzInimigo = new THREE.PointLight(0x4dc3ff, 0, 7.5, 1.8); cena.add(luzInimigo);

let _luzImpT = 0, _luzImpMax = 0.3, _luzImpInt = 0;
let _luzAtqT = 0, _luzAtqMax = 0.25, _luzAtqInt = 0;

function pulsoLuzImpacto(x, y, z, cor, intensidade, alcance, dur){
  luzImpacto.position.set(x, y, z);
  luzImpacto.color.setHex(cor);
  luzImpacto.distance = alcance || 14;
  _luzImpInt = Math.max(_luzImpInt, intensidade || 4);
  _luzImpT = _luzImpMax = dur || 0.32;
}
function pulsoLuzAtaque(x, y, z, cor, intensidade, alcance, dur){
  luzAtaque.position.set(x, y, z);
  luzAtaque.color.setHex(cor);
  luzAtaque.distance = alcance || 12;
  _luzAtqInt = intensidade || 2.8;
  _luzAtqT = _luzAtqMax = dur || 0.16;
}

// Vinheta sutil de impacto / ult / parry
const elVinheta = document.getElementById('vfxVinheta');
let _vinT = 0, _vinMax = 0.35, _vinOp = 0;
function pulsoVinheta(cssCor, op, dur){
  if(!elVinheta) return;
  elVinheta.style.setProperty('--vinCor', cssCor);
  _vinOp = op || 0.4; _vinT = _vinMax = dur || 0.3;
}

// Micro tremor de câmera (100% visual, sem mexer em posição lógica do herói/câmera base)
let _shakeForca = 0, _shakeT = 0, _shakeMax = 0.2;
function sacudirCamera(forca, dur){
  if(forca >= _shakeForca * (_shakeT / Math.max(0.001, _shakeMax))){
    _shakeForca = forca; _shakeT = _shakeMax = dur || 0.18;
  }
}
function aplicarShakeCamera(){
  if(_shakeT <= 0) return;
  const k = _shakeT / Math.max(0.001, _shakeMax);
  const a = _shakeForca * k * k;
  camera.position.x += (Math.random()-0.5)*2*a;
  camera.position.y += (Math.random()-0.5)*1.5*a;
  camera.position.z += (Math.random()-0.5)*2*a;
}

const _pontaW = new THREE.Vector3();
function obterPontaArma(dst){
  const p = heroi.position, th = heroi.rotation.y;
  if(armaEq==='espada'){
    dst.set(0, -0.2, 1.15); bracoEspada.localToWorld(dst);
  } else if(armaEq==='cajado'){
    dst.set(0, 0, 1.55); bracoCajado.localToWorld(dst);
  } else if(armaEq==='arco'){
    dst.set(0, 0, 0.5); bracoArco.localToWorld(dst);
  } else {
    dst.set(p.x + Math.sin(th)*0.7, p.y + 1.0, p.z + Math.cos(th)*0.7);
  }
  return dst;
}

function atualizarLuzesVfx(dtA, dt){
  // Sombras acompanham X/Z e suavizam com a altura do pulo
  sombraHeroi.position.set(heroi.position.x, 0.015, heroi.position.z);
  const kh = Math.max(0.35, 1 - heroi.position.y*0.14);
  sombraHeroi.scale.setScalar(kh);
  sombraHeroi.material.opacity = 0.85 * kh;

  sombraBoneco.position.set(boneco.position.x, 0.015, boneco.position.z);
  sombraBoneco.visible = !!boneco.parent && (hpB > 0 || boneco.rotation.x < 1.2);

  const pal = vfxAtual();
  const elemAtivo = vfxChaveAtual() !== 'nenhum';
  // Mantém o cristal do cajado sincronizado com o elemento equipado
  if(typeof orbeCajado!=='undefined' && orbeCajado){
    orbeCajado.material.color.setHex(elemAtivo?pal.nucleo:0xffe4a8);
    haloCajado.material.color.setHex(elemAtivo?pal.primaria:0xd49b4b);
    const pC = 0.9+0.18*Math.sin(performance.now()/140);
    haloCajado.scale.setScalar((tAtq>0?1.55:1)*pC);
    haloCajado.material.opacity = (tAtq>0?0.6:0.34);
  }

  // Luz contínua suave na ponta da arma quando há elemento (e brilha mais atacando)
  if(armaEq && (elemAtivo || tAtq > 0)){
    obterPontaArma(_pontaW);
    luzArma.position.copy(_pontaW);
    luzArma.color.setHex(pal.luz);
    const pulso = 0.85 + 0.15*Math.sin(performance.now()/110);
    const alvoI = (tAtq>0 ? 2.4 : (elemAtivo ? 1.15 : 0)) * pulso;
    luzArma.intensity += (alvoI - luzArma.intensity) * Math.min(1, dtA*14);
  } else {
    luzArma.intensity = Math.max(0, luzArma.intensity - dtA*8);
  }

  // Luz de ataque
  if(_luzAtqT > 0){
    _luzAtqT = Math.max(0, _luzAtqT - dtA);
    luzAtaque.intensity = _luzAtqInt * (_luzAtqT / Math.max(0.001, _luzAtqMax));
  } else luzAtaque.intensity = 0;

  // Luz de impacto
  if(_luzImpT > 0){
    _luzImpT = Math.max(0, _luzImpT - dtA);
    const k = _luzImpT / Math.max(0.001, _luzImpMax);
    luzImpacto.intensity = _luzImpInt * k * k;
  } else luzImpacto.intensity = 0;

  // Luz de status no inimigo
  if(hpB > 0 && (congT > 0 || burnT > 0 || tSlow > 0 || atordado)){
    luzInimigo.position.set(boneco.position.x, 1.5, boneco.position.z);
    if(congT > 0){ luzInimigo.color.setHex(0x88eeff); luzInimigo.intensity = 2.0 + 0.5*Math.sin(performance.now()/120); }
    else if(burnT > 0){ luzInimigo.color.setHex(0xff6b1a); luzInimigo.intensity = 1.6 + 0.6*Math.sin(performance.now()/70); }
    else if(atordado){ luzInimigo.color.setHex(0xfff0b0); luzInimigo.intensity = 1.3 + 0.4*Math.sin(performance.now()/90); }
    else { luzInimigo.color.setHex(0x38a8ff); luzInimigo.intensity = 1.1; }
  } else luzInimigo.intensity = 0;

  // Vinheta
  if(elVinheta){
    if(_vinT > 0){
      _vinT = Math.max(0, _vinT - dtA);
      elVinheta.style.opacity = (_vinOp * (_vinT / Math.max(0.001, _vinMax))).toFixed(3);
    } else elVinheta.style.opacity = '0';
  }

  // Shake
  if(_shakeT > 0) _shakeT = Math.max(0, _shakeT - dtA);
}
