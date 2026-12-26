// js/ui/menu/livro.js
// Aba "Livro de feitiços": uma página para cada livro que estiver no inventário.

const BASE_EL=['agua','terra','fogo','ar'], FUSOES={gelo:['agua','terra'],lava:['terra','fogo'],raio:['fogo','ar']};
let paginaLivro=1;

// textos de cada cartão: TXT['liv-<elemento>-<nível>']
for(const el of BASE_EL){
  const n=ELEM[el].n;
  TXT['liv-'+el+'-1']=()=>n+' · nível 1\n'+descMagia(el,1)+'.';
  TXT['liv-'+el+'-2']=()=>n+' · nível 2 ('+n+' + '+n+')\n'+descMagia(el,2)+'.';
  TXT['liv-'+el+'-3']=()=>n+' · nível 3 ('+n+' + '+n+' + núcleo neutro)\n'+descMagia(el,3)+'.';
}
for(const [el,[a,b]] of Object.entries(FUSOES)){
  const n=ELEM[el].n, de=ELEM[a].n+' + '+ELEM[b].n;
  TXT['liv-'+el+'-2']=()=>n+' · nível 2 ('+de+')\n'+descMagia(el,2)+'.';
  TXT['liv-'+el+'-3']=()=>n+' · nível 3 ('+de+' + núcleo neutro)\n'+descMagia(el,3)+'.';
}
// cada cartão também diz contra quem o elemento é forte e fraco
for(const k of Object.keys(TXT)) if(k.startsWith('liv-')){ const base=TXT[k]; TXT[k]=()=>base()+'\n'+textoRelacao(k.split('-')[1]); }
const PAGINAS={
  1:{nota:'Os quatro elementos básicos.', linhas:[BASE_EL.map(e=>[e,1])]},
  2:{nota:'Duas runas iguais ou uma fusão: magias de nível 2.', linhas:[BASE_EL.map(e=>[e,2]), Object.keys(FUSOES).map(e=>[e,2])]},
  3:{nota:'', linhas:[BASE_EL.map(e=>[e,3]), Object.keys(FUSOES).map(e=>[e,3])]}
};
function cartaoFeitico(el,n){
  const fusao=!!FUSOES[el], de=fusao?FUSOES[el]:[el,el];
  const sub = n===1 ? 'Nv 1' : (n===2 ? de.map(e=>ELEM[e].n).join(' + ') : 'Nv 3');
  return '<button class="cx slot feit'+(n===3&&!nucleoOn?' trancado':'')+'" data-s="liv-'+el+'-'+n+'"><svg style="fill:'+ELEM[el].c+';color:'+ELEM[el].c+'"><use href="#i-'+el+'"/></svg><span>'+ELEM[el].n+'</span><small>'+sub+'</small></button>';
}
function renderLivro(){
  const tem=n=>temItem('livro-'+n);
  if(!tem(paginaLivro)) paginaLivro=[1,2,3].find(tem)||1;
  document.getElementById('livroPags').innerHTML=[1,2,3].map(n=>'<button data-pag="'+n+'" class="'+(n===paginaLivro&&tem(n)?'on':'')+'"'+(tem(n)?'':' disabled title="Precisa do Livro de feitiços '+n+'"')+'>'+(tem(n)?'':'🔒 ')+'Livro '+n+'</button>').join('');
  const pag=PAGINAS[paginaLivro], mapa=document.getElementById('livroMapa');
  if(!tem(paginaLivro)){ mapa.innerHTML='<div class="leg livroVazio">Você ainda não tem nenhum livro de feitiços.</div>'; return; }
  const nota = paginaLivro===3 ? (nucleoOn?'Núcleo neutro colocado: nível 3 liberado.':'Trancado: coloque o núcleo neutro em "Evoluir runa", na aba Elementos.') : pag.nota;
  mapa.innerHTML=pag.linhas.map(l=>'<div class="linhaFeit">'+l.map(([e,n])=>cartaoFeitico(e,n)).join('')+'</div>').join('')+'<div class="leg" id="livroNota">'+nota+'</div>';
}
document.getElementById('livroPags').addEventListener('click',e=>{
  const b=e.target.closest('[data-pag]'); if(!b) return;
  e.stopPropagation(); paginaLivro=+b.dataset.pag; selecao=null; renderLivro(); atualizarMenu();
});
