// js/elementos/efeitos-acerto.js
// Efeitos de lógica e partículas extras quando um golpe acerta o inimigo.

function efeitosElementaisNoAcerto(dm,dx,dz,dist){
  const bp=boneco.position;
  if(aguaOn){ tSlow=porArma(magia('agua').dur); lentoF=1-porArma(magia('agua').lento)/100; respingar(bp.x,1.1,bp.z,tipoAtq===4?18:8,3.8); }
  ultDm=dm;
  if(arOn) tAr=porArma(magia('ar').dur);
  if(raioOn) for(let i=0;i<6;i++) pRaio(bp.x,0.6+Math.random()*1.4,bp.z,(Math.random()-0.5)*9,(Math.random()-0.5)*6,(Math.random()-0.5)*9,0.18);
  if(lavaOn) for(let i=0;i<8;i++) pLava(bp.x,0.7+Math.random()*1.3,bp.z,(Math.random()-0.5)*5,2.5+Math.random()*4,(Math.random()-0.5)*5,0.62);
  if(geloOn){ congelar(dm); for(let i=0;i<6;i++) pGelo(bp.x,0.7+Math.random()*1.3,bp.z,(Math.random()-0.5)*4,1.2+Math.random()*3,(Math.random()-0.5)*4,0.52); }
  if(fogoOn){ queimar(dm); for(let i=0;i<5;i++) pFogo(bp.x,0.7+Math.random()*1.2,bp.z,(Math.random()-0.5)*2.5,2+Math.random()*2.5,(Math.random()-0.5)*2.5,0.42); }
  if(terraOn){ empurrar(-dx,-dz,porArma(magia('terra').empurrao)); for(let i=0;i<5;i++) pTerra(bp.x,0.6+Math.random()*1.1,bp.z,(Math.random()-0.5)*5,1.8+Math.random()*3,(Math.random()-0.5)*5,0.58); }
}
