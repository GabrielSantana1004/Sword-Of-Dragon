// js/elementos/gerenciador-elementos.js
// Aplica runas: calcula quais elementos/fusões estão ativos e nomes.

// Elementos que nunca podem ser equipados juntos (só existem Gelo, Lava e Raio como fusões).
const OPOSTOS={agua:['fogo','ar'],fogo:['agua'],terra:['ar'],ar:['terra','agua']};
const conflito=r=>runasElem.find(x=>OPOSTOS[r].includes(x));
const runaBloqueada=r=>!!conflito(r);
const avisoBloqueio=r=>'Bloqueada: a runa de '+ELEM[r].n+' não combina com a de '+ELEM[conflito(r)].n+'. Descarte a runa equipada para liberar.';
const nivelAgua=()=>runasElem.filter(r=>r==='agua').length;
const nivelRuna=r=>runasElem.filter(x=>x===r).length;
const recalcular=()=>{ aguaOn=runasElem.includes('agua'); terraOn=runasElem.includes('terra'); fogoOn=runasElem.includes('fogo'); arOn=runasElem.includes('ar'); geloOn=runasElem.includes('agua')&&runasElem.includes('terra'); if(geloOn){ aguaOn=false; terraOn=false; } lavaOn=runasElem.includes('terra')&&runasElem.includes('fogo'); if(lavaOn){ terraOn=false; fogoOn=false; } raioOn=runasElem.includes('fogo')&&runasElem.includes('ar'); if(raioOn){ fogoOn=false; arOn=false; } else dashRaio=0; if(!arOn) tAr=0; };
const txtEl=r=>r==='agua'?aguaTxt()+'.':r==='terra'?terraTxt():r==='fogo'?fogoTxt()+'.':arTxt();
const nomeBaseElem=()=>geloOn?'Gelo':lavaOn?'Lava':raioOn?'Raio':(Object.keys(ELEM).filter(r=>runasElem.includes(r)).map(r=>ELEM[r].n).join(' + ')||'Sem elemento');
const nomeElem=()=>nomeBaseElem()+(nivelMagia()>1?' nv '+nivelMagia():'');
