// js/sistema/pausa.js
// Tela de pausa e remapeamento de teclas.

let pausaAberta=false, vistaConfig=false, capturando=null, lockAntes=false, travouAntes=false;
const elPausa=document.getElementById('pausa'), pV1=document.getElementById('pVista1'), pV2=document.getElementById('pVista2');
function mostrarPausa(){ vistaConfig=false; pV1.hidden=false; pV2.hidden=true; }
function mostrarConfig(){ vistaConfig=true; pV1.hidden=true; pV2.hidden=false; renderConfig(); }
function abrirPausa(travado0){
  if(pausaAberta || menu.classList.contains('aberto')) return;
  lockAntes = !!travado0 || document.pointerLockElement===tela;
  pausaAberta=true; pausado=true; elPausa.classList.add('aberto'); mostrarPausa();
  for(const k in teclas) teclas[k]=false;
  toque.x=toque.y=0; idAndar=null; idCamera=null; pino.style.left=pino.style.top='';
  if(document.pointerLockElement) document.exitPointerLock();
}
function fecharPausa(relock){
  cancelarCaptura(); pausaAberta=false; pausado=false; elPausa.classList.remove('aberto');
  if(relock && lockAntes){ try{ const p=tela.requestPointerLock(); if(p && p.catch) p.catch(()=>{}); }catch(_){} }
}
function tratarEsc(){
  if(capturando){ cancelarCaptura(); return; }
  if(pausaAberta){ if(vistaConfig) mostrarPausa(); else fecharPausa(false); }
  else if(menu.classList.contains('aberto')) alternarMenu(false);
  else abrirPausa();
}
function cancelarCaptura(){ if(capturando){ capturando=null; renderConfig(); } }
function capturar(code){
  if(code==='Escape'){ cancelarCaptura(); return; }
  const a=capturando;
  if(['frente','tras','esq','dir'].includes(a) && code.startsWith('Mouse')) return;
  const outro=acaoDe(code);
  if(outro && outro!==a) cfg.bind[outro]=cfg.bind[a];
  cfg.bind[a]=code; capturando=null; salvarCfg(); renderConfig();
}
function renderConfig(){
  const l=document.getElementById('cfgLista'); l.innerHTML='';
  const r0=document.createElement('div'); r0.className='crow';
  r0.innerHTML='<span>Assistência de mira<br><small>Mira no inimigo mais próximo visível na tela. Não vale com a câmera travada.</small></span>';
  const bm=document.createElement('button'); bm.className='ckey'+(cfg.mira?' on':''); bm.textContent=cfg.mira?'Ligada':'Desligada';
  bm.onclick=()=>{ cfg.mira=!cfg.mira; salvarCfg(); renderConfig(); };
  r0.appendChild(bm); l.appendChild(r0);
  for(const k in NOMES){
    const r=document.createElement('div'); r.className='crow';
    const s=document.createElement('span'); s.textContent=NOMES[k];
    const b=document.createElement('button'); b.className='ckey'+(capturando===k?' esp':'');
    b.textContent = capturando===k ? 'Pressione…' : nomeTecla(cfg.bind[k]);
    b.onclick=()=>{ capturando = capturando===k ? null : k; renderConfig(); };
    r.append(s,b); l.appendChild(r);
  }
  const rEsc=document.createElement('div'); rEsc.className='crow'; rEsc.innerHTML='<span>Pausar</span><span class="ckey fixo">Esc</span>'; l.appendChild(rEsc);
}
document.addEventListener('mousedown',e=>{
  if(!capturando) return;
  e.preventDefault(); e.stopPropagation(); capturar('Mouse'+e.button);
},true);
document.getElementById('bPausa').addEventListener('click',()=>abrirPausa());
document.getElementById('pContinuar').addEventListener('click',()=>fecharPausa(true));
document.getElementById('pConfig').addEventListener('click',mostrarConfig);
document.getElementById('cfgVoltar').addEventListener('click',mostrarPausa);
document.getElementById('cfgPadrao').addEventListener('click',()=>{ capturando=null; cfg.bind={...PADRAO}; salvarCfg(); renderConfig(); });
document.addEventListener('pointerlockchange',()=>{
  if(document.pointerLockElement===tela){ travouAntes=true; return; }
  if(travouAntes){ travouAntes=false; if(!pausado && !altAtivo) abrirPausa(true); }
});

