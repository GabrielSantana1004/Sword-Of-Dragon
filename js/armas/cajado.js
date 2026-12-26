// js/armas/cajado.js
// Arma CAJADO: descrição e animação.

// Poses: ver o comentário em espada.js. O orbe fica em z=1.55 da arma.
const MAOS_CAJADO=[[0,0,0.44],[0,0,0.02]];
const CAJ_GUARDA={x:0.3, y:0.94,z:0.24, rx:-0.75,ry:0.22, rz:0,tw:0.18, m:MAOS_CAJADO};
const CAJ_DASH  ={x:0.34,y:0.98,z:0.05, rx:-0.2, ry:2.6,  rz:0,tw:-0.2, m:MAOS_CAJADO};
const CAJ_AR    ={x:0.24,y:1.12,z:0.22, rx:-1.2, ry:0.2,  rz:0,tw:0.1,  m:MAOS_CAJADO};
function poseCajado(pr,t,a){               // a = instante em que o feitiço sai
  const p=(x,y,z,rx,ry,tw)=>({x,y,z,rx,ry,rz:0,tw,m:MAOS_CAJADO});
  const g=CAJ_GUARDA;
  if(t===1) return quadros(pr,[            // recolhe e estoca para frente, com coice
    [0,g], [a*0.65,p(0.26,1.1,0.02,-0.55,0.1,0.6)], [a,p(0.14,1.18,0.42,0.0,0,-0.15)],
    [a+0.14,p(0.18,1.2,0.3,-0.2,0,0.05)], [0.75,p(0.16,1.14,0.38,-0.05,0,-0.05)], [1,g]]);
  if(t===2) return quadros(pr,[            // varre em leque de um lado ao outro
    [0,g], [a*0.8,p(0.34,1.12,0.12,-0.25,1.1,0.55)], [a+0.2,p(0.1,1.14,0.4,-0.08,0,0)],
    [a+0.4,p(-0.16,1.12,0.26,-0.1,-1.0,-0.5)], [1,g]]);
  return quadros(pr,[                      // reforçado / ultimate: ergue, concentra e descarrega
    [0,g], [a*0.5,p(0.3,1.3,0.22,-1.5,0.1,0.25)], [a*0.85,p(0.32,t===4?1.55:1.42,0.14,t===4?-1.75:-1.62,0.1,0.35)],
    [a+0.06,p(0.12,1.04,0.44,0.22,0,-0.3)], [0.86,p(0.12,1.06,0.42,0.15,0,-0.22)], [1,g]]);
}
