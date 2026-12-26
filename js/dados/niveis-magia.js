// js/dados/niveis-magia.js
// TABELA DOS VALORES DAS MAGIAS — edite aqui para balancear.
//   Nível 1: uma runa elemental.
//   Nível 2: duas runas iguais, ou uma fusão (gelo, lava e raio já nascem no nível 2).
//   Nível 3: uma magia de nível 2 com o núcleo neutro colocado.
// atq = bônus sobre o dano elemental (0.35 = 35% dele é somado ao ataque). Quando há dois valores [a, b]: a = espada/arco, b = cajado.
// lento = % de lentidão · dur = segundos · empurrao = metros · queima = % do último golpe por aplicação · intervalo = segundos entre aplicações
// reducao = % de dano recebido a menos · saltos = pulos seguidos · congela = segundos · quebra = % do último dano
// vel = % de velocidade a mais · dashes = dashes seguidos
const MAGIAS={
  agua:{ 1:{atq:0.20, lento:[10,15], dur:[5,7.5]},
         2:{atq:0.35, lento:[20,30], dur:[7.5,10]},
         3:{atq:0.50, lento:[40,60], dur:[10,15]} },
  terra:{1:{atq:0.35, empurrao:[2,3.5]},
         2:{atq:0.45, empurrao:[4,5.5]},
         3:{atq:0.55, empurrao:[6,7.5]} },
  fogo:{ 1:{atq:0.20, queima:[5,7.5],  intervalo:[1.5,1],    dur:[7.5,10]},
         2:{atq:0.35, queima:[7.5,10], intervalo:[1,0.75],   dur:[10,15]},
         3:{atq:0.50, queima:[10,15],  intervalo:[0.75,0.5], dur:[15,17.5]} },
  ar:{   1:{atq:0, noAr:20, queda:40,    reducao:[30,40], dur:[20,25], saltos:3},
         2:{atq:0, noAr:20, queda:40,    reducao:[40,45], dur:[25,30], saltos:3},
         3:{atq:0, noAr:20, queda:40,    reducao:[50,55], dur:[30,40], saltos:3} },
  gelo:{ 2:{atq:0.30, congela:[2,3],   quebra:[25,35]},
         3:{atq:0.35, congela:[4,5.5], quebra:[50,60]} },
  lava:{ 2:{atq:[0.50,0.65]},
         3:{atq:[0.65,0.75]} },
  raio:{ 2:{atq:0.40, vel:30, dashes:2, taxa:5,  critico:20},
         3:{atq:0.55, vel:40, dashes:3, taxa:15, critico:30} }
};
const FUSAO_DE={gelo:['agua','terra'], lava:['terra','fogo'], raio:['fogo','ar']};
// escolhe o valor certo quando há [espada/arco, cajado]
const porArma=(v,a)=>Array.isArray(v) ? v[(a===undefined?armaEq:a)==='cajado'?1:0] : v;
// nível em que o elemento está valendo agora (o nível base se ele não estiver equipado)
function nivelDoElemento(el){
  const n=nivelMagia();
  if(FUSAO_DE[el]) return FUSAO_DE[el].every(r=>runasElem.includes(r)) ? n : 2;
  return n>1 && runasElem[0]===el && runasElem[1]===el ? n : 1;
}
const magia=(el,n)=>MAGIAS[el][n || nivelDoElemento(el)];
// texto do efeito, sempre com os números da tabela
function descMagia(el,n){
  const m=magia(el,n), caj=armaEq==='cajado', v=x=>String(porArma(x)).replace('.',',');
  const atq=Math.round(porArma(m.atq)*100), bonus=atq ? '+'+atq+'% de dano elemental' : 'Sem bônus de dano';
  const nota=caj ? ' (valores do cajado)' : '';
  if(el==='agua')  return bonus+' e lentidão de '+v(m.lento)+'% por '+v(m.dur)+' s'+nota;
  if(el==='terra') return bonus+' e empurrão de '+v(m.empurrao)+' m'+nota;
  if(el==='fogo')  return bonus+' e queimadura: '+v(m.queima)+'% do último golpe a cada '+v(m.intervalo)+' s, por '+v(m.dur)+' s'+nota;
  if(el==='ar')    return bonus+'. Fora do chão: +'+m.noAr+'% de dano e queda '+m.queda+'% mais lenta. Ao acertar um golpe, você recebe '+v(m.reducao)+'% menos dano por '+v(m.dur)+' s. +'+(m.saltos-1)+' pulos no ar (somam com os da árvore)'+nota;
  if(el==='gelo')  return bonus+'. Paralisa por '+v(m.congela)+' s; ao quebrar o gelo causa '+v(m.quebra)+'% do último dano'+nota;
  if(el==='lava')  return bonus+'. Dano massivo'+nota;
  return bonus+', +'+m.taxa+'% de taxa crítica, +'+m.critico+'% de dano crítico, +'+m.vel+'% de velocidade e +'+m.dashes+' dashes seguidos (somam com os da árvore)';
}
