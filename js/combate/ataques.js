// js/combate/ataques.js
// Início dos ataques (1, 2, reforçado, ultimate) e tabela de parâmetros.

function iniciarAtq(tipo,dur,mult,alc,cone,ini,fim){
  if(tAtq>0 || (tipo<4 && cdAtq>0)) return false;   // o golpe em andamento nunca é cortado
  dur*= armaEq==='espada' ? 0.8 : armaEq==='arco' ? 1.25 : 1;
  tipoAtq=tipo; durAtq=dur; multAtq=mult; alcAtq=alc; coneAtq=cone; iniAtq=ini; fimAtq=fim; tAtq=dur; acertou=false; idAtq++;
  const g=ARMAS[armaEq] && ARMAS[armaEq].golpes[tipo], recarga=g ? g.recarga : dur;   // desarmado: só a duração do golpe
  cdAtq=recarga;
  linhaAtq = armaEq==='cajado' || armaEq==='arco';
  refCaj = alc*2.5; flechaLancada=false; tiroFixo=false;
  if(armaEq==='cajado'){ alcAtq=refCaj; larguraAtq=[0,0.5,0.7,0.9,2.0][tipo]; }
  else if(armaEq==='arco'){ alcAtq=refCaj*3; larguraAtq=[0,0.3,0.7,0.5,2.4][tipo]; }
  mirandoAssist=false;
  if(cfg.mira && !travado){
    const al=alvoMira();
    if(al){ heroi.rotation.y=Math.atan2(al.x-heroi.position.x,al.z-heroi.position.z); mirandoAssist=true; yawMira=heroi.rotation.y+Math.PI; }
  }
  return true;
}
function atacar(){ iniciarAtq(1,0.35,1,2.6,0.3,0.3,0.9); }
function atacar2(){ iniciarAtq(2,0.45,0.8,3.0,-2,0.25,0.85); }
function reforcado(){ iniciarAtq(3,0.8,2,3.2,0.3,0.65,0.95); }
function ulti(){ if(carga>=MAXC && iniciarAtq(4,0.9,5,6.5,-2,0.5,0.95)) carga=0; }
