// js/personagem/habilidades.js
// Árvore de habilidades UNIVERSAL (vale para todos os personagens). Edite os ramos aqui.
// Cada item de 'niveis' é o que aquele nível libera; arvore[id] guarda o nível atual (0 = nada).
const RAMOS=[
  {id:'pulo',    nome:'Pulo duplo',        niveis:['1 pulo no ar','2 pulos no ar','3 pulos no ar']},
  {id:'dash',    nome:'Dash',              niveis:['Dash (recarga 0,7 s)','Recarga pela metade','3 dashes, recarga só no último']},
  {id:'esquiva', nome:'Esquiva perfeita',  niveis:['Câmera lenta por 2 s','Dobra o tempo: 4 s'], requer:'dash'},
  {id:'parry',   nome:'Parry',             niveis:['Aparar golpes','Dobro de atordoamento']},
  {id:'escalar', nome:'Escalar',           niveis:['Subir paredes','Ficar agarrado','Quicar entre paredes']}
];
const arvore={}; for(const r of RAMOS) arvore[r.id]=0;
try{ const sv=JSON.parse(localStorage.getItem('sod-arvore')||'null'); if(sv) for(const r of RAMOS) arvore[r.id]=Math.max(0,Math.min(r.niveis.length,sv[r.id]|0)); }catch(_){}
const salvarArvore=()=>{ try{ localStorage.setItem('sod-arvore',JSON.stringify(arvore)); }catch(_){} };
// libera o próximo nível; hoje sem custo (quando houver pontos de habilidade, cobre aqui)
function desbloquear(id){
  const r=RAMOS.find(x=>x.id===id);
  if(arvore[id]>=r.niveis.length || (r.requer && !arvore[r.requer])) return false;
  arvore[id]++; salvarArvore(); return true;
}
function zerarArvore(){ for(const r of RAMOS) arvore[r.id]=0; parede=null; salvarArvore(); }
