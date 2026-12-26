// js/nucleo/tempo.js
// Relógio do jogo: tempo normal, congelado (pausa/cinemática) e câmera lenta da esquiva perfeita.

const relogio = new THREE.Clock();
function calcularTempo(Q){
  const dtR = Math.min(relogio.getDelta(),0.05);
  const congelado = pausado || emRetrato;
  const dtA = congelado ? 0 : dtR;
  if(cineT>0) cineT=Math.max(0,cineT-dtA);
  const dtBase = (congelado || cineT>0) ? 0 : dtR;
  if(tPerfeita>0){ tPerfeita=Math.max(0,tPerfeita-dtA); if(tPerfeita<=0.3) tela.style.filter=''; }
  const ew = tPerfeita>0 ? (tPerfeita<0.6 ? 0.25+0.75*(1-tPerfeita/0.6) : 0.25) : 1, ej = 1;
  const dt = dtBase*ej, dtM = dtBase*ew;
  tCombate = Math.max(0,tCombate-dt);
  if(yawMira!==null){
    const dm=Math.atan2(Math.sin(yawMira-yaw),Math.cos(yawMira-yaw));
    yaw+=dm*Math.min(1,dt*9);
    if(Math.abs(dm)<0.02) yawMira=null;
  }
  Q.dtA=dtA; Q.dt=dt; Q.dtM=dtM;
}
