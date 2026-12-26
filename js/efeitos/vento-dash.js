// js/efeitos/vento-dash.js
// Efeitos do dash: anéis de choque mais finos/aerodinâmicos, cone de vapor e riscos de velocidade.

const aneisV=[], riscosV=[]; let anelI=0, riscoI=0;
const geoAnel=new THREE.RingGeometry(0.90,1,40), geoRisco=new THREE.BoxGeometry(0.022,0.022,1);
for(let i=0;i<6;i++){
  const m=new THREE.Mesh(geoAnel,new THREE.MeshBasicMaterial({color:0xeaf6ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false,fog:false}));
  m.visible=false; m.userData={t:0,max:1,esp:0,ini:1,fim:3}; cena.add(m); aneisV.push(m);
}
for(let i=0;i<18;i++){
  const m=new THREE.Mesh(geoRisco,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
  m.visible=false; m.userData={t:0,max:1,len:1}; cena.add(m); riscosV.push(m);
}
const conV=new THREE.Mesh(new THREE.CylinderGeometry(0,0.92,1.85,24,1,true),new THREE.MeshBasicMaterial({color:0xd8f3ff,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
conV.visible=false; cena.add(conV);
const eixoY=new THREE.Vector3(0,1,0), dirV=new THREE.Vector3();
function _corDash(){
  if(typeof vfxChaveAtual!=='function') return 0xeaf6ff;
  const ch = vfxChaveAtual();
  if(ch==='raio') return 0x99ccff;
  if(ch==='ar') return 0xcffaf2;
  if(ch==='fogo') return 0xffb36b;
  if(ch==='lava') return 0xff8048;
  if(ch==='gelo') return 0xc8f4ff;
  if(ch==='agua') return 0x9be0ff;
  return 0xeaf6ff;
}
function anelChoque(x,y,z,dx,dz,espera,ini,fim){
  const m=aneisV[anelI++%aneisV.length]; m.position.set(x,y,z); m.rotation.set(0,Math.atan2(dx,dz),0);
  m.material.color.setHex(_corDash());
  m.userData.t=m.userData.max=0.38; m.userData.esp=espera; m.userData.ini=ini; m.userData.fim=fim; m.visible=false;
}
function riscoVento(x,y,z,dx,dz){
  const m=riscosV[riscoI++%riscosV.length]; m.position.set(x,y,z); m.rotation.set(0,Math.atan2(dx,dz),0);
  m.material.color.setHex(_corDash());
  m.userData.t=m.userData.max=0.24; m.userData.len=1.4+Math.random()*1.8; m.scale.set(1,1,m.userData.len); m.visible=true;
}
function atualizarVento(dt,x,y,z,dx,dz,k){
  if(dt>0){
    for(const m of aneisV){
      const u=m.userData; if(u.t<=0) continue;
      if(u.esp>0){ u.esp-=dt; continue; }
      u.t-=dt; if(u.t<=0){ m.visible=false; continue; }
      const f=1-u.t/u.max; m.visible=true; m.scale.setScalar(u.ini+(u.fim-u.ini)*(1-Math.pow(1-f,3)));
      m.material.opacity=0.68*(1-f);
    }
    for(const m of riscosV){
      if(!m.visible) continue;
      const u=m.userData; u.t-=dt; if(u.t<=0){ m.visible=false; continue; }
      m.material.opacity=0.68*(u.t/u.max); m.scale.z=u.len*(0.6+0.8*(u.t/u.max));
    }
  }
  conV.visible=k>0.05;
  if(conV.visible){
    dirV.set(dx,0,dz).normalize();
    conV.quaternion.setFromUnitVectors(eixoY,dirV);
    conV.position.set(x-dx*0.95,y+1.0,z-dz*0.95);
    conV.material.color.setHex(_corDash());
    const f=1+0.05*Math.sin(performance.now()/30);
    conV.scale.set(f,1,f); conV.material.opacity=0.12*k;
  }
}
