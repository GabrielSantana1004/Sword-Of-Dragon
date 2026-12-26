// js/ui/menu/menu-controle.js
// Abas, seleção, equipar/descartar e abrir/fechar o menu.

function irAba(n){
  aba=n; selecao=null; resetDescartar();
  for(let i=1;i<=6;i++) document.getElementById('v'+i).hidden = i!==n;
  for(const b of menu.querySelectorAll('.aba')) b.classList.toggle('on',+b.dataset.aba===n);
  renderInv(); atualizarMenu(); if(n===1) rodarPreview(); if(n===4) renderLivro(); if(n===5) renderPersonagens(); if(n===6) renderArvore();
}
function posicionarDica(){
  const el=menu.querySelector('[data-s='+selecao+']');
  const pr=palco.getBoundingClientRect(), er=el.getBoundingClientRect(), k=pr.width/980;
  let x=(er.right-pr.left)/k+8, y=(er.top-pr.top)/k;
  if(x+dica.offsetWidth>980) x=(er.left-pr.left)/k-dica.offsetWidth-8;
  y=Math.max(52,Math.min(y,492-dica.offsetHeight));   // fica dentro da moldura dos painéis
  dica.style.left=x+'px'; dica.style.top=y+'px';
}
function atualizarMenu(msg){
  // ataque: quando há bônus, mostra base e bônus (em verde) ao lado do total
  const extra=atqTotal()-ATQ_BASE;
  const v={nivel:fichaDe(personagemId).nivel, vida:hpJ+' / '+VIDA_MAX, energia:ENERGIA_MAX, ataque:(extra?'<small>'+ATQ_BASE+'<em>+'+extra+'</em></small>':'')+atqTotal(), defesa:DEF,
    // dano elemental: com elemento, mostra o total, a % aplicada (em verde) e quanto dele entra no ataque
    elemental:extra?'<small>'+DANO_ELEM+'<em>×'+Math.round((bonusBase(armaEq)-1)*100)+'%</em></small>'+extra:DANO_ELEM, forca:FORCA+'%', 
    taxacrit:(raioOn?'<small>'+TAXA_CRIT+'<em>+'+magia('raio').taxa+'</em></small>':'')+taxaCritAtual()+'%',
    danocrit:(raioOn?'<small>'+DANO_CRIT+'<em>+'+magia('raio').critico+'</em></small>':'')+danoCritAtual()+'%'};
  for(const el of menu.querySelectorAll('[data-s]')){
    const s=el.dataset.s;
    el.classList.toggle('sel',s===selecao);
    if(s in v) el.querySelector('b').innerHTML=v[s];
  }
  ['el1','el2'].forEach((s,i)=>{ menu.querySelector('[data-s='+s+']').innerHTML = icRuna(runasElem[i]); });
  { const at=geloOn?['gelo']:lavaOn?['lava']:raioOn?['raio']:Object.keys(ELEM).filter(r=>runasElem.includes(r)); elIc.style.display = at.length ? '' : 'none'; if(at.length){ elIc.style.fill = at.length===1 ? ELEM[at[0]].c : '#d8c8a8'; elIc.querySelector('use').setAttribute('href','#i-'+at[0]); } }
  elNome.textContent = nomeElem();
  { const sa=menu.querySelector('[data-s=arma]'); sa.innerHTML=iconeArma(armaEq||'espada'); sa.classList.toggle('off',!armaEq); }
  infoTxt.textContent = LOREM;
  dica.hidden = !selecao;
  if(selecao){ dicaTxt.textContent = msg || descSel(selecao); posicionarDica(); }
  const ehInv = !!selecao && selecao.startsWith('inv');
  const itSel = ehInv ? listaInv()[+selecao.slice(3)] : null;
  const noNucleo = selecao==='evolui' || (!!itSel && itSel.k==='nucleo');
  const troca = (selecao==='arma' && armaEq) || (selecao==='evolui' && (nucleoOn || temItem('nucleo'))) || (!!itSel && !itSel.k.startsWith('livro-') && !(itSel.k.startsWith('runa-') && itSel.eq));
  menu.querySelector('[data-s=evolui] span').innerHTML = nucleoOn ? 'Núcleo neutro colocado<br><small>nível 3 liberado</small>' : 'Evoluir runa<br><small>'+(temItem('nucleo')?'toque para colocar o núcleo':'precisa do núcleo neutro')+'</small>';
  infoBtn.hidden=!troca;
  if(troca && noNucleo) infoBtn.textContent = nucleoOn ? 'Retirar núcleo' : 'Colocar núcleo';
  else if(troca) infoBtn.textContent = (selecao==='arma' || (itSel && itSel.eq)) ? 'Desequipar' : (itSel && itSel.k.startsWith('runa-') && runaBloqueada(itSel.k.slice(5))) ? 'Bloqueada' : 'Equipar';
}
infoBtn.addEventListener('click',()=>{
  if(TRAVA_BUILD_EM_COMBATE && tCombate>0){ atualizarMenu('Em combate: a build só troca fora de combate. Feche o menu, espere alguns segundos sem lutar e abra de novo.'); return; }
  const itClic = selecao && selecao.startsWith('inv') ? listaInv()[+selecao.slice(3)] : null;
  if(selecao==='evolui' || (itClic && itClic.k==='nucleo')){
    if(nucleoOn) retirarNucleo(); else { const erro=colocarNucleo(); if(erro){ atualizarMenu(erro); return; } }
    selecao=null;
  }
  else if(itClic && itClic.k.startsWith('livro-')) return;
  else if(selecao==='arma'){ if(!armaEq) return; inv.push({k:armaEq}); armaEq=null; aplicarArma(); }
  else if(selecao && selecao.startsWith('inv')){
    const it=listaInv()[+selecao.slice(3)]; if(!it) return;
    if(it.k==='espada' || it.k==='cajado' || it.k==='arco'){
      if(it.eq){ inv.push({k:armaEq}); armaEq=null; }
      else {
        if(armaEq){ atualizarMenu('Já há uma arma equipada. Desequipe-a primeiro.'); return; }
        if(!personagem().armas.includes(it.k)){ atualizarMenu(personagem().nome+' não usa essa arma.'); return; }
        armaEq=it.k; inv.splice(it.bag,1);
      }
      aplicarArma();
    } else {
      if(it.eq) return;
      if(runaBloqueada(it.k.slice(5))){ atualizarMenu(avisoBloqueio(it.k.slice(5))); return; }
      const l=runasElem.indexOf(null);
      if(l<0){ atualizarMenu('Sem espaço: descarte uma runa na aba Elementos.'); return; }
      runasElem[l]=it.k.slice(5); inv.splice(it.bag,1);
    }
    selecao=null;
  }
  recalcular(); renderInv();
  info.textContent='Atq '+ATQ_BASE+' · Def '+DEF;
  montarPreview(); atualizarMenu();
});
menu.addEventListener('click',e=>{
  const ab=e.target.closest('[data-aba]'); if(ab){ irAba(+ab.dataset.aba); return; }
  if(e.target.closest('#descartar')) return;
  const el=e.target.closest('[data-s]');
  if(el){ selecao = selecao===el.dataset.s ? null : el.dataset.s; resetDescartar(); atualizarMenu(); }
  else if(e.target.closest('#dica')){}
  else if(selecao){ selecao=null; atualizarMenu(); }
  else if(e.target===menu) alternarMenu(false);
});
document.getElementById('fechar').addEventListener('click',()=>alternarMenu(false));
document.getElementById('bMenu').addEventListener('click',()=>alternarMenu());

let confirmando=false, tmrDesc=0;
const bDesc=document.getElementById('descartar');
function resetDescartar(){ confirmando=false; clearTimeout(tmrDesc); bDesc.textContent='Descartar runa'; }
bDesc.addEventListener('click',()=>{
  const i = runasElem[1] ? 1 : runasElem[0] ? 0 : -1;
  const aviso=t=>{ bDesc.textContent=t; clearTimeout(tmrDesc); tmrDesc=setTimeout(resetDescartar,1800); };
  if(i<0){ aviso('Nenhuma runa equipada'); return; }
  if(TRAVA_BUILD_EM_COMBATE && tCombate>0){ aviso('Em combate: tente depois'); return; }
  if(!confirmando){ confirmando=true; bDesc.textContent='Perder a runa? Toque de novo'; clearTimeout(tmrDesc); tmrDesc=setTimeout(resetDescartar,3000); return; }
  runasElem[i]=null; recalcular(); resetDescartar(); selecao=null; atualizarMenu();
});

function alternarMenu(abrir){
  if(pausaAberta) return;
  const novo = abrir===undefined ? !pausado : abrir;
  pausado=novo; menu.classList.toggle('aberto',novo);
  if(!novo) return;
  for(const k in teclas) teclas[k]=false;
  toque.x=toque.y=0; idAndar=null; idCamera=null; idZoom=null; pino.style.left=pino.style.top='';
  if(document.pointerLockElement) document.exitPointerLock();
  escalar(); montarPreview(); irAba(1);
}

