// js/personagem/heroi-bracos.js
// Segura as armas: mistura a pose (parado, andando, dash, pulo, ataque) e dobra os braços até o cabo.

// interpola uma lista de quadros-chave [[instante, pose], ...] com suavização
function quadros(pr,lista){
  let i=0; while(i<lista.length-2 && pr>lista[i+1][0]) i++;
  const [t0,a]=lista[i], [t1,b]=lista[i+1];
  const k=Math.max(0,Math.min(1,(pr-t0)/Math.max(0.001,t1-t0)));
  return misturarPose(a,b,k*k*(3-2*k));
}
const CAMPOS_POSE=['x','y','z','rx','ry','rz','tw','puxa','mira'];
function misturarPose(a,b,k){
  const o={m:b.m||a.m};
  for(const c of CAMPOS_POSE) o[c]=(a[c]||0)+((b[c]||0)-(a[c]||0))*k;
  return o;
}
const ARMAS_POSE={
  espada:{grupo:bracoEspada, guarda:ESP_GUARDA, dash:ESP_DASH, ar:ESP_AR, ataque:poseEspada},
  cajado:{grupo:bracoCajado, guarda:CAJ_GUARDA, dash:CAJ_DASH, ar:CAJ_AR, ataque:poseCajado},
  arco:  {grupo:bracoArco,   guarda:ARCO_GUARDA,dash:ARCO_DASH,ar:ARCO_AR,ataque:poseArco}
};
let poseAtual=null, poseDe=null, torcao=0;

const _S=new THREE.Vector3(), _T=new THREE.Vector3(), _E=new THREE.Vector3(), _u=new THREE.Vector3(), _polo=new THREE.Vector3(), _v=new THREE.Vector3();
const _baixo=new THREE.Vector3(0,-1,0), _eixoY=new THREE.Vector3(0,1,0);
function osso(g,de,ate,esticar){
  g.position.addVectors(de,ate).multiplyScalar(0.5);
  g.quaternion.setFromUnitVectors(_baixo,_v.subVectors(ate,de).normalize());
  g.scale.set(1,esticar,1);
}
// cinemática inversa de dois ossos: ombro -> cotovelo -> ponto da mão na arma
function dobrarBraco(b,alvo){
  _S.set(b.lado*0.4,1.12,0); _T.copy(alvo);
  let d=_u.subVectors(_T,_S).length(); _u.divideScalar(d||1);
  const est=Math.max(1,d/0.735), l1=0.36*est, l2=0.38*est;
  d=Math.max(Math.abs(l1-l2)+0.01,Math.min(d,l1+l2-0.002));
  const a=(l1*l1-l2*l2+d*d)/(2*d), h=Math.sqrt(Math.max(0,l1*l1-a*a));
  _polo.set(b.lado*0.9,-1,-0.35); _polo.addScaledVector(_u,-_polo.dot(_u)).normalize();   // cotovelo para fora e para baixo
  _E.copy(_S).addScaledVector(_u,a).addScaledVector(_polo,h);
  osso(b.sup,_S,_E,est); osso(b.ant,_E,_T,est);
  b.mao.position.copy(_T); b.mao.quaternion.copy(b.ant.quaternion);
}
const _mao=new THREE.Vector3();
// coloca a arma na pose (dada no espaço do herói) compensando a torção do tronco, e leva as mãos até ela
function aplicarPose(arma,o){
  const A=ARMAS_POSE[arma], g=A.grupo, tw=o.tw||0;
  corpo.rotation.y+=tw-torcao; torcao=tw;
  g.position.set(o.x,o.y,o.z).applyAxisAngle(_eixoY,-tw);
  g.rotation.set(o.rx,o.ry-tw,o.rz);
  if(arma==='arco'){ puxarCorda(o.puxa||0); }
  const nz=0.24-0.3*(o.puxa||0);
  bracosArma.forEach((b,i)=>{
    const m = arma==='arco' ? (i===0 ? [0,-0.02,0.5] : [0,0,nz]) : o.m[i];
    _mao.set(m[0],m[1],m[2]).applyEuler(g.rotation).add(g.position);
    dobrarBraco(b,_mao);
  });
}
function posarArmas(Q){
  torcao=0;                                   // animarAtaqueHeroi já zerou a torção neste quadro
  const A=ARMAS_POSE[armaEq];
  if(!A){ poseAtual=null; return; }
  if(poseDe!==armaEq){ poseDe=armaEq; poseAtual=null; }
  const {dt}=Q, atacando=tAtq>0;
  let alvo;
  if(atacando){
    const pr=1-tAtq/durAtq;
    alvo=A.ataque(pr,tipoAtq,iniAtq);
    if(armaEq==='arco') flechaNock.visible=pr<iniAtq;
  } else {
    const walkK=ampA/0.8, airE=airK*(1-dashK);
    alvo=misturarPose(misturarPose(A.guarda,A.dash,dashK),A.ar,airE);
    alvo.y+=Math.abs(Math.sin(fase))*0.06*walkK+Math.sin(tIdle*2.2)*0.012*(1-walkK);   // respiração e passada
    alvo.z+=Math.sin(fase)*0.05*walkK; alvo.ry+=Math.sin(fase)*0.1*walkK;
    flechaNock.visible=false;
  }
  if(armaEq!=='espada'){                       // mira vertical
    const pit=-Math.asin(Math.max(-1,Math.min(1,tiroD.y)))*0.9;
    if(atacando) alvo.rx+=pit*(armaEq==='arco'?alvo.mira:1);
  }
  poseAtual = poseAtual ? misturarPose(poseAtual,alvo,Math.min(1,dt*(atacando?45:16))) : alvo;
  aplicarPose(armaEq,poseAtual);
  cabeca.rotation.y-=torcao*0.85;              // a cabeça continua olhando para frente
}
// pose do choque de armas na cinemática do parry (ap = 0..1 até o impacto)
function poseParry(ap,tremor){
  torcao=0;
  if(!armaEq) return;
  const A=ARMAS_POSE[armaEq];
  const ini = armaEq==='espada' ? {...ESP_GUARDA,x:0.4,y:1.55,z:0.08,rx:-1.9,tw:0.4}
            : armaEq==='cajado' ? {...CAJ_GUARDA,y:1.4,rx:-1.6} : A.guarda;
  const fim = armaEq==='espada' ? {...ESP_GUARDA,x:0.1,y:1.2,z:0.42,rx:-0.45,ry:-0.35,tw:-0.2}
            : armaEq==='cajado' ? {...CAJ_GUARDA,x:0.2,y:1.15,z:0.4,rx:-0.6,ry:-0.3,tw:-0.15} : {...A.guarda,y:1.2,z:0.2,rx:0,ry:0,rz:-0.2};
  poseAtual=misturarPose(ini,fim,ap); poseAtual.rx+=tremor; poseDe=armaEq;
  flechaNock.visible=false; aplicarPose(armaEq,poseAtual);
}
// repouso (usado no retrato do menu)
function poseRepouso(){ torcao=0; if(armaEq){ aplicarPose(armaEq,ARMAS_POSE[armaEq].guarda); flechaNock.visible=false; } }
