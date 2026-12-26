// js/elementos/build-equipado.js
// Build do jogador: arma equipada, runas, inventário e cálculo do ataque total.

let armaEq=null, aguaOn=false, nucleoOn=false;   // nucleoOn: núcleo neutro colocado em "evoluir runa"
const runasElem=[null,null];
const inv=[{k:'espada'},{k:'cajado'},{k:'arco'},{k:'runa-agua'},{k:'runa-terra'},{k:'runa-fogo'},{k:'runa-ar'},
  {k:'runa-agua'},{k:'runa-terra'},{k:'runa-fogo'},{k:'runa-ar'},      // segunda de cada, para juntar duas iguais
  {k:'livro-1'},{k:'livro-2'},{k:'livro-3'},{k:'nucleo'}];
const temItem=k=>inv.some(i=>i.k===k);
const elementosAtivos=()=>[['agua',aguaOn],['terra',terraOn],['fogo',fogoOn],['ar',arOn],['gelo',geloOn],['lava',lavaOn],['raio',raioOn]].filter(e=>e[1]).map(e=>e[0]);
const bonusBase=a=>elementosAtivos().reduce((s,el)=>s+porArma(magia(el).atq,a),1);   // valores em dados/niveis-magia.js
// o bônus do elemento incide só no dano elemental; o resultado é somado ao ataque
const bonusElemental=a=>DANO_ELEM*(bonusBase(a)-1);
const atqTotal=()=>Math.round(ATQ_BASE+bonusElemental(armaEq));

// efeitos secundários: Raio soma crítico; Ar fortalece quem está fora do chão
const taxaCritAtual=()=>TAXA_CRIT+(raioOn?magia('raio').taxa:0);
const danoCritAtual=()=>DANO_CRIT+(raioOn?magia('raio').critico:0);
const foraDoChao=()=>heroi.position.y-pisoEm(heroi.position)>0.02;
const multNoAr=()=>arOn&&foraDoChao()?1+magia('ar').noAr/100:1;
