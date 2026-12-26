// js/sistema/dispositivo.js
// Tipo de entrada (teclado/toque), orientação e tela cheia.

const raiz=document.documentElement;
raiz.dataset.entrada = matchMedia('(hover:hover) and (pointer:fine)').matches ? 'teclado' : 'toque';
const definirEntrada=t=>{ if(raiz.dataset.entrada!==t) raiz.dataset.entrada=t; };
addEventListener('keydown',()=>definirEntrada('teclado'),true);
addEventListener('pointerdown',e=>definirEntrada(e.pointerType==='mouse'?'teclado':'toque'),true);
addEventListener('pointermove',e=>{ if(e.pointerType==='mouse') definirEntrada('teclado'); },true);
let altAtivo=false, voltarTrava=false;
addEventListener('keydown',e=>{
  if(capturando || norm(e.code)!==norm(cfg.bind.cursor)) return;
  e.preventDefault();
  if(altAtivo) return;
  altAtivo=true;
  if(document.pointerLockElement===tela){ voltarTrava=true; document.exitPointerLock(); }
});
addEventListener('keyup',e=>{
  if(capturando || norm(e.code)!==norm(cfg.bind.cursor)) return;
  e.preventDefault();
  altAtivo=false;
  if(voltarTrava && !pausado){ try{ const p=tela.requestPointerLock(); if(p && p.catch) p.catch(()=>{}); }catch(_){} }
  voltarTrava=false;
});
addEventListener('blur',()=>{ altAtivo=false; voltarTrava=false; });
const mqR=matchMedia('(orientation:portrait) and (pointer:coarse)');
let emRetrato=mqR.matches;
mqR.addEventListener('change',e=>{ emRetrato=e.matches; });
document.getElementById('bTela').addEventListener('click',async()=>{
  try{ await document.documentElement.requestFullscreen(); }catch(e){}
  try{ await screen.orientation.lock('landscape'); }catch(e){}
});
