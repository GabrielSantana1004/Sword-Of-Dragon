// js/ui/troca-mapa.js
// Botão "Área" (tecla M): alterna entre a arena de treino e o campo aberto. Mostra FPS e inimigos restantes.
const bMapa=document.getElementById('bMapa'), painelTeste=document.getElementById('painelTeste');

function irParaMapa(id){
  cineT=0; tAtq=0; tPerfeita=0; tela.style.filter=''; parede=null; tQuique=0; vy=0;
  carregarMapa(id);
  definirAlvos(mapaAtual.criarInimigos ? mapaAtual.criarInimigos() : [alvoBoneco]);
  heroi.position.set(...pontoRespawn()); heroi.rotation.y=Math.PI; yaw=0; hpJ=VIDA_MAX; energia=ENERGIA_MAX;
  bMapa.innerHTML='<small>Área</small>'+mapaAtual.nome;
  bElemB.firstElementChild.textContent=mapaAtual.criarInimigos?'Inimigos':'Boneco';
}
function trocarMapa(){ irParaMapa(mapaAtual===MAPAS['arena-treino']?'campo-aberto':'arena-treino'); }
bMapa.addEventListener('click',()=>{ trocarMapa(); bMapa.blur(); });
addEventListener('keydown',e=>{ if(e.code==='KeyM' && !e.repeat && !pausado && !capturando && !acaoDe(e.code)) trocarMapa(); });

let _fpsN=0, _fpsT=performance.now();
function atualizarPainelTeste(){
  _fpsN++; const t=performance.now(); if(t-_fpsT<500) return;
  const vivos=alvos.filter(a=>a!==alvoBoneco && a.hpB>0).length;
  painelTeste.textContent=Math.round(_fpsN*1000/(t-_fpsT))+' FPS'+(mapaAtual.criarInimigos?' · Inimigos '+vivos+'/30':'');
  _fpsN=0; _fpsT=t;
}
