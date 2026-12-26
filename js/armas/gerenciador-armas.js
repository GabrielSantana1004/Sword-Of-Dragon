// js/armas/gerenciador-armas.js
// Equipar/mostrar arma e ícones das armas.

function aplicarArma(){ bracoEspada.visible=armaEq==='espada'; bracoCajado.visible=armaEq==='cajado'; bracoArco.visible=armaEq==='arco'; bracoE.visible=bracoD.visible=!armaEq; for(const b of bracosArma) b.sup.visible=b.ant.visible=b.mao.visible=!!armaEq; }
function iconeArma(k){
  if(k==='arco') return '<svg viewBox="0 0 64 64"><path d="M22 6 Q56 32 22 58" stroke="#7a4b1f" stroke-width="5" fill="none"/><line x1="22" y1="6" x2="22" y2="58" stroke="#e6e0d0" stroke-width="2"/><line x1="22" y1="32" x2="58" y2="32" stroke="#8a5a2b" stroke-width="2"/></svg>';
  return k==='cajado' ? '<svg viewBox="0 0 64 64"><g transform="rotate(45 32 32)"><rect x="30" y="14" width="4" height="46" fill="#8a5a2b"/><circle cx="32" cy="10" r="7" fill="#5aa9ff"/></g></svg>' : '<svg viewBox="0 0 64 64"><g transform="rotate(45 32 32)"><rect x="29" y="4" width="6" height="34" fill="#c28a4b"/><rect x="20" y="38" width="24" height="5" fill="#8a5a2b"/><rect x="29" y="43" width="6" height="14" fill="#6b3d12"/></g></svg>';
}
