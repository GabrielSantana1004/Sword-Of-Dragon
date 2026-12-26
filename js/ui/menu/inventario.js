// js/ui/menu/inventario.js
// Inventário: lista, ícones e descrição do item selecionado.

function listaInv(){
  const l=[];
  if(armaEq) l.push({k:armaEq,eq:true});
  runasElem.forEach((r,i)=>{ if(r) l.push({k:'runa-'+r,eq:true,slot:i}); });
  if(nucleoOn) l.push({k:'nucleo',eq:true});
  inv.forEach((it,j)=>l.push({k:it.k,eq:false,bag:j}));
  return l;
}
function descSel(s){
  if(s.startsWith('inv')){
    const it=listaInv()[+s.slice(3)]; if(!it) return '';
    if(it.k.startsWith('livro-')) return 'Livro de feitiços '+it.k.slice(6)+'\nTê-lo no inventário libera a página '+it.k.slice(6)+' na aba Livro de feitiços.';
    if(it.k==='nucleo') return 'Núcleo neutro'+(it.eq?' · colocado':'')+'\nColocado em "Evoluir runa" (aba Elementos), libera o nível 3 das magias. Exige o Livro de feitiços 3.';
    if(it.k.startsWith('runa-')) { const r=it.k.slice(5); return textoRuna(r,it.eq,false)+(!it.eq&&runaBloqueada(r)?'\n'+avisoBloqueio(r):''); }
    return it.k==='espada' ? detalheEspada(it.eq) : it.k==='cajado' ? detalheCajado(it.eq) : it.k==='arco' ? detalheArco(it.eq) : '';
  }
  return TXT[s]();
}
const elIc=document.getElementById('elIc'), elNome=document.getElementById('elNome');
const icItem=k=>k==='nucleo' ? '<svg style="color:#e8e4ff;fill:currentColor"><use href="#i-nucleo"/></svg>'
  : '<svg style="fill:'+({'1':'#8fd18a','2':'#e8b84b','3':'#d985ff'})[k.slice(6)]+'"><use href="#i-livro"/></svg><em class="num">'+k.slice(6)+'</em>';
const icRuna=r=>r?'<svg style="fill:'+ELEM[r].c+'"><use href="#i-'+r+'"/></svg>':'';
// prateleiras do inventário, na ordem em que aparecem; um item novo entra aqui pela função 'tem'
const CATEGORIAS=[
  {nome:'Runas',               tem:k=>k.startsWith('runa-')},
  {nome:'Equipamentos',        tem:k=>k==='espada' || k==='cajado' || k==='arco'},
  {nome:'Itens de consumo',    tem:k=>k==='nucleo' || k.startsWith('livro-')},
  {nome:'Itens de fabricação', tem:k=>k.startsWith('mat-')}   // ainda não há materiais no jogo
];
function renderInv(){
  const g=document.getElementById('invGrid'); g.innerHTML='';
  const lista=listaInv();
  const grades=CATEGORIAS.map(c=>{
    const n=lista.filter(it=>c.tem(it.k)).length, s=document.createElement('section');
    s.className='invCat';
    s.innerHTML='<h3>'+c.nome+'<small>'+n+(n===1?' item':' itens')+'</small></h3><div class="invItens">'+(n?'':'<span class="invVazio">Nada por aqui ainda</span>')+'</div>';
    g.appendChild(s); return s.lastChild;
  });
  lista.forEach((it,i)=>{
    const b=document.createElement('button'); b.className='cx slot'; b.dataset.s='inv'+i;
    b.innerHTML = (it.k==='espada' || it.k==='cajado' || it.k==='arco') ? iconeArma(it.k) : it.k.startsWith('runa-') ? icRuna(it.k.slice(5)) : icItem(it.k);
    if(it.eq) b.insertAdjacentHTML('beforeend','<i class="eqb">EQ</i>');
    if(!it.eq && it.k.startsWith('runa-') && runaBloqueada(it.k.slice(5))){ b.classList.add('bloq'); b.insertAdjacentHTML('beforeend','<i class="trv">🔒</i>'); }
    const c=CATEGORIAS.findIndex(x=>x.tem(it.k));
    if(c>=0) grades[c].appendChild(b);
  });
  document.getElementById('invTit').textContent='Inventário · '+lista.length+(lista.length===1?' item':' itens');
}
