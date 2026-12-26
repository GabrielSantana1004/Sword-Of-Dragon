// js/armas/espada.js
// Arma ESPADA: animação do golpe horizontal e descrição.

// Poses (espaço do herói): x,y,z do grupo, rx (negativo = aponta p/ cima), ry (giro), rz (rolar),
// tw = torção do tronco, m = [mão do lado -x, mão do lado +x] no espaço da arma
const MAOS_ESPADA=[[0,-0.2,0.03],[0,-0.2,0.23]];
const ESP_GUARDA={x:0.16,y:1.1,z:0.3, rx:-0.5,ry:0.12,rz:0, tw:0.12, m:MAOS_ESPADA};
const ESP_DASH  ={x:0.4, y:1.1,z:0.02,rx:0.25,ry:2.5, rz:0, tw:-0.25,m:MAOS_ESPADA};
const ESP_AR    ={x:0.3, y:1.3,z:0.2, rx:-1.0,ry:0.5, rz:0, tw:0.1,  m:MAOS_ESPADA};
function poseEspada(pr,t){
  const p=(x,y,z,rx,ry,rz,tw)=>({x,y,z,rx,ry,rz,tw,m:MAOS_ESPADA});
  if(t===1) return quadros(pr,[           // corte horizontal: arma atrás, atravessa a frente, segue o movimento
    [0,   ESP_GUARDA],
    [0.2, p(0.36,1.22,0.1,  -0.1, 1.55,-1.35, 0.45)],
    [0.45,p(0.08,1.18,0.42,  0.08,0.1, -1.5,  0)],
    [0.7, p(-0.2,1.16,0.28,  0.12,-1.25,-1.5,-0.5)],
    [1,   ESP_GUARDA]]);
  if(t===3) return quadros(pr,[           // reforçado: ergue sobre o ombro, segura e desce com tudo
    [0,   ESP_GUARDA],
    [0.4, p(0.42,1.55,0.08, -1.9, 0.15,0,  0.3)],
    [0.62,p(0.44,1.6, 0.02, -2.25,0.15,0,  0.45)],
    [0.74,p(0.1, 1.04,0.42,  0.62,0,   0, -0.3)],
    [0.9, p(0.1, 1.02,0.42,  0.68,0,   0, -0.25)],
    [1,   ESP_GUARDA]]);
  return quadros(pr,[                     // giros (ataque 2 e ultimate): lâmina estendida para o lado
    [0,   ESP_GUARDA],
    [0.15,p(0.34,1.2,0.26, t===4?-0.25:0.05, 0.95,-1.45, 0)],
    [0.85,p(0.34,1.2,0.26, t===4?-0.25:0.05, 0.95,-1.45, 0)],
    [1,   ESP_GUARDA]]);
}
