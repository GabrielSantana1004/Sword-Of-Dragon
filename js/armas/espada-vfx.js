// js/armas/espada-vfx.js
// Mantém os efeitos da ESPADA dentro do alcance dos golpes: encolhe raios, posições e velocidades
// em torno de um centro e emite mais partículas perto da lâmina. Só desenho: não muda dano nem alcance.
// Ajuste o tamanho aqui.
const ESP_VFX={impacto:0.4, reforcado:0.38, ultimate:0.7, lamina:0.55, parry:0.5};
let _area=null;   // {k, cx, cz} enquanto um efeito da espada está sendo criado

function comArea(k,cx,cz,fn){ const antes=_area; _area={k,cx,cz}; try{ return fn(); } finally{ _area=antes; } }
const _px=x=>_area.cx+(x-_area.cx)*_area.k, _pz=z=>_area.cz+(z-_area.cz)*_area.k;
// ajusta os argumentos uma única vez (o que a função chamar por dentro já não é encolhido de novo)
const _ajustar=(orig,fn)=>function(...a){
  if(!_area) return orig.apply(this,a);
  fn(a,_area.k); const antes=_area; _area=null;
  try{ return orig.apply(this,a); } finally{ _area=antes; }
};
const _particula=(a,k)=>{ a[0]=_px(a[0]); a[2]=_pz(a[2]); a[3]*=k; a[5]*=k; };
vfxGota=_ajustar(vfxGota,_particula);
vfxChama=_ajustar(vfxChama,_particula);
vfxFumaca=_ajustar(vfxFumaca,_particula);
vfxRisco=_ajustar(vfxRisco,_particula);
vfxCristal=_ajustar(vfxCristal,_particula);
vfxEstilha=_ajustar(vfxEstilha,_particula);
vfxOndaSolo=_ajustar(vfxOndaSolo,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); a[3]=(a[3]||0.4)*k; a[4]=(a[4]||2.8)*k; });
_spawnDecal=_ajustar(_spawnDecal,(a,k)=>{ a[1]=_px(a[1]); a[2]=_pz(a[2]); a[4]*=k; a[5]*=k; });
vfxTsunami=_ajustar(vfxTsunami,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); a[2]=(a[2]||0.8)*k; a[3]=(a[3]||5.2)*k; });
vfxFitaVento=_ajustar(vfxFitaVento,(a,k)=>{ a[0]=_px(a[0]); a[2]=_pz(a[2]); a[3]=(a[3]||0.8)*k; a[4]=(a[4]||2.8)*k; });
vfxRochaEmergir=_ajustar(vfxRochaEmergir,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); const s=Math.max(0.55,k); a[2]*=s; a[3]*=Math.max(0.62,k); a[4]*=s; });
vfxCristalEmergir=_ajustar(vfxCristalEmergir,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); a[2]*=Math.max(0.6,k); });
if(typeof vfxJatoAgua3D==='function') vfxJatoAgua3D=_ajustar(vfxJatoAgua3D,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); a[3]=(a[3]||0.9)*Math.max(0.62,k); a[4]=(a[4]||2.6)*Math.max(0.68,k); a[5]=(a[5]||0.45)*k; });
if(typeof vfxChama3D==='function') vfxChama3D=_ajustar(vfxChama3D,(a,k)=>{ a[0]=_px(a[0]); a[2]=_pz(a[2]); a[3]*=k; a[5]*=k; const s=Math.max(0.62,k); a[6]*=s; a[7]*=s; a[8]*=s; a[9]*=Math.max(0.68,k); });
if(typeof vfxFumaca3D==='function') vfxFumaca3D=_ajustar(vfxFumaca3D,(a,k)=>{ a[0]=_px(a[0]); a[2]=_pz(a[2]); a[3]*=k; a[5]*=k; const s=Math.max(0.65,k); a[7]*=s; a[8]*=s; });
if(typeof vfxFunil3D==='function') vfxFunil3D=_ajustar(vfxFunil3D,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); a[3]=(a[3]||0.6)*k; a[4]=(a[4]||1.45)*k; a[5]=(a[5]||1.15)*Math.max(0.68,k); });
if(typeof vfxDomo3D==='function') vfxDomo3D=_ajustar(vfxDomo3D,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); a[3]=(a[3]||0.45)*k; a[4]=(a[4]||3.2)*k; });
if(typeof vfxAnelTermico==='function') vfxAnelTermico=_ajustar(vfxAnelTermico,(a,k)=>{ a[0]=_px(a[0]); a[1]=_pz(a[1]); a[2]=(a[2]||0.6)*k; a[3]=(a[3]||3.4)*k; });
relampago=_ajustar(relampago,a=>{ a[0]=_px(a[0]); a[2]=_pz(a[2]); a[3]=_px(a[3]); a[5]=_pz(a[5]); });
vfxStarburst=_ajustar(vfxStarburst,(a,k)=>{ a[4]=(a[4]||1)*Math.max(0.65,k); });
// ondas agendadas (magias de nível 2 e 3) guardam o tamanho de quando foram criadas
const _depois=depois;
depois=function(seg,fn){ const a=_area; _depois(seg, a ? ()=>comArea(a.k,a.cx,a.cz,fn) : fn); };

const _comEspada=(orig,k,centro)=>function(...a){
  if(armaEq!=='espada') return orig.apply(this,a);
  const c=centro(a);
  return comArea(k,c.x,c.z,()=>orig.apply(this,a));
};
vfxAoAcertar=_comEspada(vfxAoAcertar,ESP_VFX.impacto,()=>boneco.position);
dispararSetpieceReforcado=_comEspada(dispararSetpieceReforcado,ESP_VFX.reforcado,a=>({x:a[1],z:a[2]}));
dispararSetpieceUlt=_comEspada(dispararSetpieceUlt,ESP_VFX.ultimate,a=>({x:a[1],z:a[2]}));
vfxParryChoque=_comEspada(vfxParryChoque,ESP_VFX.parry,a=>({x:(a[0].x+a[1].x)/2,z:(a[0].z+a[1].z)/2}));
// partículas da lâmina: o dobro da quantidade, mais perto do personagem
const _emitirLamina=emitirParticulasEspada;
emitirParticulasEspada=function(){
  if(armaEq!=='espada') return;
  const p=heroi.position;
  comArea(ESP_VFX.lamina,p.x,p.z,()=>{ _emitirLamina(); _emitirLamina(); });
};
