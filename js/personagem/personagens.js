// js/personagem/personagens.js
// Registro de personagens. Cada um é um arquivo em personagem/lista/ (veja _modelo-personagem.js).
// Todos usam o mesmo esqueleto (heroi-modelo.js), então andar, pular, dash e golpes já funcionam.

const PERSONAGENS={};
const registrarPersonagem=(id,ficha)=>{ PERSONAGENS[id]={vida:100,energia:100,ataque:100,defesa:100,danoElemental:100,taxaCritica:10,danoCritico:50,forca:1,velocidade:6,armas:['espada','cajado','arco'],...ficha,id}; };
let personagemId=null;
const personagem=()=>PERSONAGENS[personagemId];
const pecasPersonagem=[];
// cria uma peça de caixa que pertence ao personagem atual (é removida na troca)
function bloco(pai,cor,w,h,d,x,y,z){
  const m=peca(new THREE.BoxGeometry(w,h,d),cor,x,y,z,pai); pecasPersonagem.push(m); return m;
}
// peça que balança com o movimento (mechas, rabo de cavalo): devolve um pivô já registrado
function balanco(pai,x,y,z,rx,rz){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.set(rx||0,0,rz||0); g.userData.rx=rx||0;
  pai.add(g); pecasPersonagem.push(g); espetos.push(g); return g;
}
function vestirPersonagem(id){
  for(const m of pecasPersonagem){ m.parent.remove(m); if(m.geometry) m.geometry.dispose(); }
  pecasPersonagem.length=0; espetos.length=0;
  personagemId=id;
  personagem().montar();
}
