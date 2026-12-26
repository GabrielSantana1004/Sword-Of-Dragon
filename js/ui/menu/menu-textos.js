// js/ui/menu/menu-textos.js
// Todos os textos de descrição do menu (TXT).

const textoAtq=()=>{ const el=Math.round(bonusElemental(armaEq)); return 'Ataque do personagem: '+ATQ_BASE+(armaEq?'. Cada golpe soma o dano da arma a esse valor':'')+(el?'. Os elementos somam mais '+el+' (parte do dano elemental)':'')+'.'; };
const TXT={
  nivel:()=>'Nível '+fichaDe(personagemId).nivel+' de '+personagem().nome+'. Cada personagem tem o seu.',
  forca:()=>'Força '+FORCA+'%: essa parte do dano de cada golpe vira atordoamento no inimigo. Com a barra cheia ele fica atordoado e recebe o dobro de dano.',
  elemental:()=>'Dano elemental '+DANO_ELEM+': o bônus do elemento equipado incide sobre este valor e o resultado é somado ao ataque.',
  taxacrit:()=>'Taxa crítica '+TAXA_CRIT+'%: chance de cada golpe ser crítico.',
  danocrit:()=>'Dano crítico '+DANO_CRIT+'%: um golpe crítico causa o dano total mais essa porcentagem.',
  vida:()=>'Vida: '+hpJ+' de '+VIDA_MAX+'. Se chegar a zero, você volta ao início da arena.',
  ataque:()=>textoAtq(),
  defesa:()=>'Defesa '+DEF+': é descontada em valor direto de cada dano que você recebe.',
  vel:()=>'Velocidade de movimento: '+VEL+'. O dash e o pulo têm valores próprios.',
  energia:()=>'Energia máxima '+ENERGIA_MAX+'. Cada dash gasta '+CUSTO_DASH+' e cada pulo no ar gasta '+CUSTO_PULO_AR+'. Volta sozinha, '+ENERGIA_VOLTA+' por segundo, depois de um instante sem gastar.',
  runa1:()=>'Runa de Água: '+aguaTxt()+' nos inimigos atingidos. '+(aguaOn?'Equipada.':'Desequipada.'),
  runa2:()=>'Espaço de runa vazio. Duas runas iguais sobem o nível do elemento; duas diferentes formam uma fusão.'
};
const LOREM='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\n\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\n\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';
TXT.arma=()=>armaEq==='espada' ? detalheEspada(true) : armaEq==='cajado' ? detalheCajado(true) : armaEq==='arco' ? detalheArco(true) : 'Espaço de arma vazio. Equipe uma arma do inventário.';
TXT.runa1=TXT.runa2=()=>'Espaço de runa vazio. Aqui entram runas de outro tipo (ainda não definidas). As runas elementais ficam na aba Elementos.';
function textoRuna(r,eq,slot){ const n=ELEM[r].n, t=txtEl(r); return 'Runa de '+n+(eq?' · equipada':'')+'\n'+t+(eq?'\nSó sai descartando.':'\nEquipe na aba Elementos.'); }
const textoRunaEl=i=>()=>runasElem[i] ? textoRuna(runasElem[i],true,true) : 'Espaço de runa elemental vazio. Equipe uma runa elemental do inventário.';
TXT.el1=textoRunaEl(0); TXT.el2=textoRunaEl(1);
const descElAtual=()=>{ if(geloOn) return nomeElem()+'\n'+geloTxt(); if(lavaOn) return nomeElem()+'\n'+lavaTxt(); if(raioOn) return nomeElem()+'\n'+raioTxt(); const at=Object.keys(ELEM).filter(r=>runasElem.includes(r)); if(!at.length) return 'Sem elemento. Equipe uma runa elemental.'; let s=nomeElem(); for(const r of at) s+='\n'+ELEM[r].n+': '+txtEl(r); return s; };
TXT.elAtual=()=>descElAtual()+(vfxChaveAtual()==='nenhum'?'':'\n'+textoRelacao(vfxChaveAtual()));
for(let i=1;i<=4;i++) TXT['eq'+i]=()=>'Espaço de equipamento '+i+' vazio. Equipamentos dão atributos e podem mudar a jogabilidade.';
TXT.evolui=()=>nucleoOn ? 'Núcleo neutro colocado: as magias de nível 2 (fusões e runas iguais) sobem para o nível 3.' : 'Evoluir runa: coloque aqui o núcleo neutro para liberar o nível 3 das magias. Exige o Livro de feitiços 3.';
