// js/dados/vantagens.js
// Vantagem e desvantagem entre elementos. Edite aqui.
// FRACO_CONTRA[x] = y  ->  x está em desvantagem contra y (e y em vantagem contra x).
const FRACO_CONTRA={fogo:'agua', agua:'gelo', gelo:'terra', terra:'lava', lava:'ar', ar:'raio', raio:'fogo'};
const MULT_VANTAGEM   ={causa:1.2, sofre:0.7};  // você em vantagem: causa +20% e sofre -30%
const MULT_DESVANTAGEM={causa:0.7, sofre:1.2};  // você em desvantagem: causa -30% e sofre +20%

// 1 = 'meu' tem vantagem sobre 'dele', -1 = desvantagem, 0 = neutro (ou alguém sem elemento)
const relacao=(meu,dele)=>FRACO_CONTRA[dele]===meu ? 1 : FRACO_CONTRA[meu]===dele ? -1 : 0;
// relação do jogador com o inimigo agora (o jogador só tem um elemento ou fusão por vez)
const relacaoAtual=()=>relacao(vfxChaveAtual(),elemBoneco);
const multCausado =()=>({'1':MULT_VANTAGEM.causa,'-1':MULT_DESVANTAGEM.causa})[relacaoAtual()]||1;
const multRecebido=()=>({'1':MULT_VANTAGEM.sofre,'-1':MULT_DESVANTAGEM.sofre})[relacaoAtual()]||1;
const rotuloRelacao=()=>({'1':' (vantagem)','-1':' (desvantagem)'})[relacaoAtual()]||'';
// linha "Forte contra X · fraco contra Y" para as descrições
function textoRelacao(el){
  const forte=Object.keys(FRACO_CONTRA).find(k=>FRACO_CONTRA[k]===el);
  return 'Forte contra '+ELEM[forte].n+' · fraco contra '+ELEM[FRACO_CONTRA[el]].n+'.';
}
