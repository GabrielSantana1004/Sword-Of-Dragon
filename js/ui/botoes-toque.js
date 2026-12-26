// js/ui/botoes-toque.js
// Botões na tela (toque) e travar câmera.

const bTrava = document.getElementById('bTrava');
bTrava.addEventListener('click',()=>{
  travado = !travado;
  bTrava.setAttribute('aria-pressed',travado);
  const rotulo=travado ? 'Destravar câmera' : 'Travar câmera'; bTrava.setAttribute('aria-label',rotulo); bTrava.title=rotulo;
});
for(const [id,f] of [['bPulo',pular],['bEsq',esquivar],['bAtq',atacar],['bAtq2',atacar2],['bRef',reforcado],['bUlti',ulti]]){
  document.getElementById(id).addEventListener('pointerdown',e=>{e.preventDefault(); f();});
}
