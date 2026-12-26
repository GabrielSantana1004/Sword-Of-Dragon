// js/sistema/config.js
// Configurações do jogador (teclas) salvas no navegador.

// ===== configurações, pausa e assistência de mira =====
const PADRAO={frente:'KeyW',tras:'KeyS',esq:'KeyA',dir:'KeyD',pular:'Space',esquivar:'KeyQ',atq1:'Mouse0',atq2:'Mouse2',reforcado:'KeyF',ulti:'KeyR',trava:'ShiftLeft',personagem:'KeyE',cursor:'AltLeft'};
const NOMES={frente:'Andar para frente',tras:'Andar para trás',esq:'Andar para a esquerda',dir:'Andar para a direita',pular:'Pular',esquivar:'Esquivar',atq1:'Ataque 1',atq2:'Ataque 2',reforcado:'Ataque reforçado',ulti:'Ultimate',trava:'Travar câmera',personagem:'Menu do personagem',cursor:'Mostrar cursor (segurar)'};
const cfg={mira:false,bind:{...PADRAO}};
try{
  const sv=JSON.parse(localStorage.getItem('sod-cfg')||'null');
  if(sv){ cfg.mira=!!sv.mira; for(const k in PADRAO) if(sv.bind && typeof sv.bind[k]==='string') cfg.bind[k]=sv.bind[k]; }
}catch(_){}
function salvarCfg(){ try{ localStorage.setItem('sod-cfg',JSON.stringify(cfg)); }catch(_){} }
const norm=c=>c.replace(/^(Shift|Alt|Control|Meta)(Left|Right)$/,'$1');
const acaoDe=c=>{ const n=norm(c); for(const k in cfg.bind) if(norm(cfg.bind[k])===n) return k; return null; };
function nomeTecla(c){
  if(c.startsWith('Mouse')) return ['Botão esquerdo','Botão do meio','Botão direito','Botão extra 1','Botão extra 2'][+c.slice(5)]||c;
  const m={Space:'Espaço',ShiftLeft:'Shift',ShiftRight:'Shift',AltLeft:'Alt',AltRight:'Alt',ControlLeft:'Ctrl',ControlRight:'Ctrl',ArrowUp:'Seta ↑',ArrowDown:'Seta ↓',ArrowLeft:'Seta ←',ArrowRight:'Seta →'};
  return m[c] || c.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Numpad/,'Num ');
}
function executar(a){
  switch(a){
    case 'pular': pular(); break;
    case 'esquivar': esquivar(); break;
    case 'atq1': atacar(); break;
    case 'atq2': atacar2(); break;
    case 'reforcado': reforcado(); break;
    case 'ulti': ulti(); break;
    case 'trava': bTrava.click(); break;
    case 'personagem': alternarMenu(); break;
  }
}
