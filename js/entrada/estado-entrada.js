// js/entrada/estado-entrada.js
// Estado bruto de entrada (câmera, teclas, toque).

let yaw = 0, pitch = 0.4;
let zoom = 7;                                        // distância da câmera (pinça no toque, rodinha no mouse)
const ZOOM_MIN=3, ZOOM_MAX=15, PITCH_MAX=1.45;       // limites da câmera
const darZoom = z => zoom=Math.max(ZOOM_MIN,Math.min(ZOOM_MAX,z));
const teclas = {};
const toque = {x:0,y:0};
const tem = (a,b)=> (teclas[a]||teclas[b]) ? 1 : 0;
