// js/ui/menu/menu-estado.js
// Referências do menu e escala do palco.

let pausado=false, selecao=null, aba=1;
const menu=document.getElementById('menu'), palco=document.getElementById('palco'), infoTxt=document.getElementById('infoTxt'), infoBtn=document.getElementById('infoBtn'), dica=document.getElementById('dica'), dicaTxt=document.getElementById('dicaTxt');
function escalar(){ palco.style.transform='scale('+Math.min(innerWidth*0.96/980,innerHeight*0.92/500,1.4)+')'; }
addEventListener('resize',escalar);
