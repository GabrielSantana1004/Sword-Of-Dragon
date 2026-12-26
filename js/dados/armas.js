// js/dados/armas.js
// Dano e recarga de cada golpe: 1 = ataque 1, 2 = ataque 2, 3 = reforçado, 4 = ultimate.
//   dano:    dano da arma, somado ao ataque do personagem ANTES de elementos, equipamentos e runas.
//   recarga: tempo total, em segundos, desde o início do golpe até poder atacar de novo.
//   porDistancia: o dano da arma vai de 0 (colado no inimigo) até o valor da tabela (no alcance máximo).
const ARMAS={
  espada:{nome:'Espada de madeira', porDistancia:false, golpes:{
    1:{dano:80, recarga:0.25},  2:{dano:90, recarga:0.4},  3:{dano:100,recarga:0.5},    4:{dano:200,recarga:1.5}}},
  cajado:{nome:'Cajado', porDistancia:true, golpes:{
    1:{dano:95, recarga:0.475}, 2:{dano:100,recarga:0.5},    3:{dano:120,recarga:0.6},  4:{dano:210,recarga:2}}},
  arco:{nome:'Arco', porDistancia:true, golpes:{
    1:{dano:100,recarga:0.5},    2:{dano:110,recarga:0.55},  3:{dano:150,recarga:0.75},  4:{dano:210,recarga:1.5}}}
};
// dano de um golpe antes dos bônus; fracDist = distância / alcance do golpe (só usado por cajado e arco)
function danoBase(arma,tipo,fracDist){
  const a=ARMAS[arma];
  return ATQ_BASE + a.golpes[tipo].dano*(a.porDistancia ? Math.max(0,Math.min(1,fracDist)) : 1);
}
function detalheArma(k,eq){
  const a=ARMAS[k], el=bonusElemental(k), nomes={1:'Ataque 1',2:'Ataque 2',3:'Reforçado',4:'Ultimate'};
  const linhas=[1,2,3,4].map(t=>{
    const g=a.golpes[t], max=Math.round(ATQ_BASE+g.dano+el);
    return nomes[t]+': '+(a.porDistancia ? Math.round(ATQ_BASE+el)+' a '+max : max)+' (arma '+g.dano+') · '+String(g.recarga).replace('.',',')+' s';
  });
  return a.nome+' · '+(eq?'Equipada':'No inventário')+'\n'+(a.porDistancia?'O dano da arma cresce com a distância.':'Corpo a corpo.')+'\nDano total (parte da arma) · recarga:\n'+linhas.join('\n')+terraArma(k);
}
const detalheEspada=eq=>detalheArma('espada',eq), detalheCajado=eq=>detalheArma('cajado',eq), detalheArco=eq=>detalheArma('arco',eq);
