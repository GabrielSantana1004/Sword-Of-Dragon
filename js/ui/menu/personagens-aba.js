// js/ui/menu/personagens-aba.js
// Aba "Personagens": mostra os adquiridos e troca quem está em campo.

const miniaturas={};
const NOME_ARMA={espada:'Espada',cajado:'Cajado',arco:'Arco'};
// fotografa (uma vez) cada personagem sem arma, vestindo-o por um instante e voltando ao atual
function gerarMiniaturas(){
  const faltam=adquiridos.filter(id=>!miniaturas[id]); if(!faltam.length) return;
  const atual=personagemId, arma=armaEq;
  montarPreview(); armaEq=null; aplicarArma();
  cenaP.remove(cloneP);
  for(const id of faltam){
    vestirPersonagem(id);
    const c=clonarNeutro(); c.position.set(0,0,0); c.rotation.set(0,0.45,0); c.scale.set(1,1,1);
    cenaP.add(c); rP.render(cenaP,camP); miniaturas[id]=rP.domElement.toDataURL(); cenaP.remove(c);
  }
  vestirPersonagem(atual); armaEq=arma; aplicarArma(); cloneP=null; montarPreview();
}
function renderPersonagens(aviso){
  gerarMiniaturas();
  const g=document.getElementById('persGrid'), rolagem=g.scrollLeft; g.innerHTML='';
  for(const id of adquiridos){
    const p=PERSONAGENS[id], emCampo=id===personagemId, f=fichaDe(id), arma=emCampo?armaEq:f.arma;
    const d=document.createElement('div'); d.className='pers'+(emCampo?' campo':''); d.dataset.pers=id;
    d.innerHTML='<img alt=""><b></b><small></small><button></button>';
    d.querySelector('img').src=miniaturas[id];
    d.querySelector('b').textContent=p.nome;
    d.querySelector('small').textContent='Nv '+f.nivel+' · '+(arma?NOME_ARMA[arma]:'Sem arma')+'\nVida '+(emCampo?hpJ:(f.vida===null?p.vida:f.vida))+'/'+p.vida+' · Carga '+Math.round(emCampo?carga:f.carga)+'\nAtq '+p.ataque+' · Def '+p.defesa+'\nElemental '+p.danoElemental+' · Força '+p.forca+'%'+'\nCrít. '+p.taxaCritica+'% · +'+p.danoCritico+'%';
    const b=d.querySelector('button'); b.textContent=emCampo?'Em campo':'Colocar em campo'; b.disabled=emCampo;
    b.addEventListener('click',e=>{
      e.stopPropagation();                         // o cartão é redesenhado; o clique não deve chegar ao menu
      renderPersonagens(colocarEmCampo(id) ? '' : 'Em combate: só dá para trocar de personagem fora de combate.');
    });
    g.appendChild(d);
  }
  for(let i=adquiridos.length;i<4;i++) g.insertAdjacentHTML('beforeend','<div class="pers vaga">Vaga livre</div>');
  document.getElementById('persTit').textContent='Personagens · '+adquiridos.length;
  document.getElementById('persAviso').textContent=aviso||'';
  g.scrollLeft=rolagem; atualizarBarraPers();
}

// barra de rolagem própria: igual em celular e computador
const persGridEl=document.getElementById('persGrid'), persBarra=document.getElementById('persBarra'), persPino=persBarra.firstElementChild;
function atualizarBarraPers(){
  const g=persGridEl, sobra=g.scrollWidth-g.clientWidth;
  persBarra.hidden=sobra<=1;                     // até 4 personagens não há o que rolar
  if(persBarra.hidden) return;
  const larg=g.clientWidth/g.scrollWidth*100;
  persPino.style.width=larg+'%'; persPino.style.left=(g.scrollLeft/sobra*(100-larg))+'%';
}
persGridEl.addEventListener('scroll',atualizarBarraPers);
persGridEl.addEventListener('wheel',e=>{         // rodinha do mouse rola para o lado
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){ e.preventDefault(); persGridEl.scrollLeft+=e.deltaY; }
},{passive:false});
let persArraste=null;
persBarra.addEventListener('pointerdown',e=>{
  e.preventDefault();
  const g=persGridEl, r=persBarra.getBoundingClientRect(), p=persPino.getBoundingClientRect();
  if(e.target!==persPino) g.scrollLeft=(e.clientX-r.left)/r.width*g.scrollWidth-g.clientWidth/2;   // toque no trilho: pula até lá
  persArraste={x:e.clientX,de:g.scrollLeft,k:g.scrollWidth/r.width};
  g.style.scrollSnapType='none'; persBarra.classList.add('arrastando'); persBarra.setPointerCapture(e.pointerId);
});
persBarra.addEventListener('pointermove',e=>{ if(persArraste) persGridEl.scrollLeft=persArraste.de+(e.clientX-persArraste.x)*persArraste.k; });
for(const ev of ['pointerup','pointercancel']) persBarra.addEventListener(ev,()=>{ persArraste=null; persGridEl.style.scrollSnapType=''; persBarra.classList.remove('arrastando'); });
