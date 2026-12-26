// js/ui/menu/arvore-aba.js
// Aba "Habilidades": um ramo por linha; toque no próximo nível para desbloquear.
function renderArvore(){
  const g=document.getElementById('arvGrid'); g.innerHTML='';
  for(const r of RAMOS){
    const linha=document.createElement('div'); linha.className='ramo';
    const preso=r.requer && !arvore[r.requer];
    linha.innerHTML='<h3>'+r.nome+(preso?'<small>precisa do Dash</small>':'')+'</h3>';
    r.niveis.forEach((texto,i)=>{
      const b=document.createElement('button'), tem=i<arvore[r.id], proximo=i===arvore[r.id] && !preso;
      b.className='no'+(tem?' tem':proximo?' proximo':''); b.disabled=!proximo; b.dataset.ramo=r.id;
      b.innerHTML='<b>'+texto+'</b><small>'+(tem?'Desbloqueado':proximo?'Toque para desbloquear':'Bloqueado')+'</small>';
      b.addEventListener('click',e=>{ e.stopPropagation(); if(desbloquear(r.id)) renderArvore(); });
      linha.appendChild(b);
    });
    g.appendChild(linha);
  }
}
document.getElementById('arvZerar').addEventListener('click',e=>{ e.stopPropagation(); zerarArvore(); renderArvore(); });
