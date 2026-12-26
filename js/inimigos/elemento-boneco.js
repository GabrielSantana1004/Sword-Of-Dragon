// js/inimigos/elemento-boneco.js
// Elemento do boneco de treino: trocado pelo botão "Boneco" (ou tecla B), para testar vantagem e desvantagem.
let elemBoneco=null;
const bElemB=document.getElementById('bElemB'), elemTag=document.getElementById('elemTag');
const ORDEM_ELEM=[null,'fogo','agua','gelo','terra','lava','ar','raio'];
const iconeElem=el=>'<svg style="fill:'+ELEM[el].c+';color:'+ELEM[el].c+'"><use href="#i-'+el+'"/></svg>';
function trocarElemBoneco(){
  elemBoneco=ORDEM_ELEM[(ORDEM_ELEM.indexOf(elemBoneco)+1)%ORDEM_ELEM.length];
  bElemB.innerHTML='<small>Boneco</small>'+(elemBoneco ? iconeElem(elemBoneco)+ELEM[elemBoneco].n : 'sem elemento');
}
bElemB.addEventListener('click',()=>{ trocarElemBoneco(); bElemB.blur(); });
addEventListener('keydown',e=>{ if(e.code==='KeyB' && !e.repeat && !pausado && !capturando && !acaoDe(e.code)) trocarElemBoneco(); });
// etiqueta em cima das barras do inimigo: elemento dele e se você está em vantagem (▲) ou desvantagem (▼)
let _tagAtual='';
function posicionarElemTag(){
  const visivel=!!elemBoneco && caixaB.style.display!=='none';
  elemTag.style.display=visivel?'flex':'none'; if(!visivel) return;
  elemTag.style.transform=caixaB.style.transform;
  const r=relacaoAtual(), chave=elemBoneco+r; if(chave===_tagAtual) return; _tagAtual=chave;
  elemTag.innerHTML=iconeElem(elemBoneco)+ELEM[elemBoneco].n+(r?'<b class="'+(r>0?'bom':'ruim')+'">'+(r>0?'▲ vantagem':'▼ desvantagem')+'</b>':'');
}
