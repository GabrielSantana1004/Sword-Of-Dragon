// js/elementos/niveis.js
// Nível da magia equipada pelo personagem em campo (0 = sem runa).
function nivelMagia(){
  if(!runasElem.some(Boolean)) return 0;
  const n=(geloOn||lavaOn||raioOn||(runasElem[0]&&runasElem[0]===runasElem[1])) ? 2 : 1;
  return n===2 && nucleoOn ? 3 : n;
}
function colocarNucleo(){
  if(nucleoOn) return '';
  if(!temItem('livro-3')) return 'Você precisa do Livro de feitiços 3 para usar o núcleo neutro.';
  const i=inv.findIndex(x=>x.k==='nucleo'); if(i<0) return 'Você não tem um núcleo neutro no inventário.';
  inv.splice(i,1); nucleoOn=true; return '';
}
function retirarNucleo(){ if(nucleoOn){ nucleoOn=false; inv.push({k:'nucleo'}); } }
