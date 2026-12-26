// js/personagem/troca.js
// Troca o personagem jogável. O inventário é do jogador (compartilhado);
// nível, vida, energia, carga, arma, runas e núcleo são de cada personagem (guardados em fichasJogo).

const fichasJogo={};
function fichaDe(id){ return fichasJogo[id] || (fichasJogo[id]={nivel:1, arma:null, runas:[null,null], nucleo:false, vida:null, energia:null, carga:0}); }
function guardarEquipado(){
  if(!personagemId) return;
  const f=fichaDe(personagemId); f.arma=armaEq; f.runas=[...runasElem]; f.nucleo=nucleoOn; f.vida=hpJ; f.energia=energia; f.carga=carga;
}

function trocarPersonagem(id){
  guardarEquipado();
  vestirPersonagem(id);
  const p=personagem();
  VIDA_MAX=p.vida; ENERGIA_MAX=p.energia; ATQ_BASE=p.ataque; DEF=p.defesa; VEL=p.velocidade;
  DANO_ELEM=p.danoElemental; TAXA_CRIT=p.taxaCritica; DANO_CRIT=p.danoCritico; FORCA=p.forca;
  const f=fichaDe(id);
  armaEq=f.arma; runasElem.splice(0,2,...f.runas); nucleoOn=f.nucleo; tAtq=0; tAr=0;   // a proteção do Ar não passa de um personagem para outro
  hpJ=f.vida===null ? VIDA_MAX : f.vida; carga=f.carga; energia=f.energia===null ? ENERGIA_MAX : f.energia;          // quem nunca entrou em campo começa com a vida cheia
  barraJ.style.width=(hpJ/VIDA_MAX*100)+'%';
  recalcular(); aplicarArma();
  info.textContent='Atq '+ATQ_BASE+' · Def '+DEF;
  document.getElementById('cabNome').textContent=p.nome;
  try{ localStorage.setItem('sod-personagem',id); }catch(_){}
}
// personagens que o jogador já tem: os iniciais e os que forem adquiridos durante o jogo
const adquiridos=[];
function adquirirPersonagem(id){ if(PERSONAGENS[id] && !adquiridos.includes(id)) adquiridos.push(id); }
function colocarEmCampo(id){
  if(!adquiridos.includes(id) || id===personagemId) return true;
  if(tCombate>0) return false;                    // só fora de combate
  trocarPersonagem(id); selecao=null; renderInv(); montarPreview(); atualizarMenu();
  return true;
}
function iniciarPersonagem(){
  for(const p of Object.values(PERSONAGENS)) if(p.inicial) adquirirPersonagem(p.id);
  let id=null; try{ id=localStorage.getItem('sod-personagem'); }catch(_){}
  trocarPersonagem(adquiridos.includes(id)?id:'heroi');
}
