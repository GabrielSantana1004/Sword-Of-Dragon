// js/ui/hud.js
// HUD: barra de carga, botão da ultimate, atualização da UI a cada quadro.

function atualizarUI(){
  const mv=(travado && (armaEq==='cajado'||armaEq==='arco')) ? '1' : '0';
  if(raiz.dataset.mira!==mv) raiz.dataset.mira=mv;
  document.getElementById('energiaJ').style.width=(energia/ENERGIA_MAX*100)+'%';
  document.getElementById('energiaTxt').textContent='Energia '+Math.floor(energia)+' / '+ENERGIA_MAX;
  cargaBar.style.width=(carga/MAXC*100)+'%';
  document.getElementById('cargaTxt').textContent='Carga '+Math.round(carga)+' / '+MAXC;
  bUlti.disabled = carga<MAXC;
  if(tAtq>0 && tipoAtq===4 && !linhaAtq){
    const pr=1-tAtq/durAtq;
    if(pr>0.5){
      const pal = typeof vfxAtual==='function' ? vfxAtual() : {primaria:0x3d8bff};
      ondaU.visible=true; ondaU.position.set(heroi.position.x,0.06,heroi.position.z);
      ondaU.material.color.setHex(pal.primaria);
      ondaU.scale.setScalar(0.5+6*((pr-0.5)/0.5)); ondaU.material.opacity=0.8*(1-(pr-0.5));
    }
  } else ondaU.visible=false;
}
// efeitos de água
