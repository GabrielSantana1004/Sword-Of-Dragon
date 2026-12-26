// js/main.js
// Ponto de entrada: carrega o mapa e roda o loop do jogo na ordem certa a cada quadro.

carregarMapa('arena-treino');
recalcular(); iniciarPersonagem();
irParaMapa('arena-treino');
const Q = {};   // dados do quadro atual, compartilhados entre as etapas
function atualizarSistemas(Q){
  const {dt,dtM,dtA}=Q;
  const p = heroi.position;
  atualizarTiro();
  atualizarAlvos(dtM);
  atualizarFaiscas(dtA);
  atualizarPoeira(dt);
  atualizarVento(dt,p.x,p.y,p.z,dirEsq.x,dirEsq.z,dashK);
  atualizarUI();
  atualizarFx(dt);
  atualizarCortesVfx(dt);
  atualizarVfxElementos(dt);
  atualizarAuraArma(dt);
  atualizarVfxParticulas(dt);
  atualizarAr(dt);
  atualizarRaios(dt);
  atualizarFeixe();
  atualizarArco();
  atualizarFlechas(dt);
  atualizarVfxImpactos(dtA);
  atualizarLuzesVfx(dtA, dt);
}
render.setAnimationLoop(()=>{
  calcularTempo(Q);
  atualizarMovimento(Q);
  animarAtaqueHeroi(Q);
  cdAtq=Math.max(0,cdAtq-Q.dt);
  atualizarFisicaVertical(Q);
  animarHeroi(Q);
  atualizarSistemas(Q);
  atualizarCamera(Q);
  atualizarCameraCine(Q);
  camera.updateMatrixWorld();
  posicionarBarra(); posicionarElemTag();
  desenharMinimapa();
  if(mapaAtual.atualizar) mapaAtual.atualizar();
  atualizarPainelTeste();
  render.render(cena,camera);
});
