// js/personagem/humanoide.js
// Corpo base em blocos (chibi), compartilhado. O personagem escolhe as cores e acrescenta cabelo e roupa.

function montarHumanoide(c){
  // pernas
  for(const g of [pernaE,pernaD]){
    bloco(g,c.short, 0.3,0.26,0.34, 0,-0.13,0);        // bermuda
    bloco(g,c.pele,  0.2,0.14,0.2,  0,-0.31,0);        // perna à mostra
    bloco(g,c.bota2, 0.29,0.08,0.31,0,-0.38,0);        // dobra da bota
    bloco(g,c.bota,  0.24,0.2,0.26, 0,-0.52,0);        // cano
    bloco(g,c.bota,  0.24,0.12,0.2, 0,-0.56,0.18);     // biqueira
  }
  // tronco
  const f=!!c.feminino;                                 // peito marcado em bloco e cintura mais fina
  if(f){
    bloco(corpo,c.colete,0.6, 0.3, 0.38, 0,1.07,0);     // peito
    bloco(corpo,c.colete,0.48,0.24,0.33, 0,0.80,0);     // cintura
    bloco(corpo,c.colete,0.48,0.15,0.08, 0,1.0,0.205);  // busto: caixa reta, no padrão da skin
  } else bloco(corpo,c.colete,0.62,0.54,0.38, 0,0.95,0);
  bloco(corpo,c.short, 0.6,0.14,0.34,  0,0.62,0);
  bloco(corpo,c.cinto, f?0.52:0.64,0.07,f?0.36:0.4, 0,0.72,0);
  bloco(corpo,0x9aa0a6,0.12,0.09,0.03, 0,0.72,f?0.185:0.205);  // fivela
  bloco(corpo,c.cinto, 0.06,0.2,0.03,  0.1,0.6,0.2);
  for(const y of [0.88,0.81]) bloco(corpo,0x4a3426,0.045,0.045,0.03, 0,y,f?0.17:0.2);
  bloco(corpo,c.bota2, 0.18,0.2,0.14,  f?0.27:0.3,0.62,0.14); // bolsa
  bloco(corpo,c.cinto, 0.2,0.07,0.16,  f?0.27:0.3,0.71,0.14);
  bloco(corpo,c.lenco, 0.66,0.12,0.44, 0,1.16,0);      // lenço
  bloco(corpo,c.lenco, 0.17,0.17,0.05, 0,f?1.07:1.04,f?0.245:0.2).rotation.z=Math.PI/4;
  bloco(corpo,c.lencoE,0.09,0.2,0.04, -0.2,1.0,f?0.255:0.215).rotation.z=0.25;
  bloco(lencoPG,c.lencoE,0.12,0.28,0.04, 0,-0.14,0);
  // rosto
  bloco(cabeca,c.pele,0.8,0.8,0.8, 0,0.4,0);
  for(const x of [-0.2,0.2]){
    bloco(cabeca,c.olho,  0.13,0.16,0.04,   x,0.34,0.41);
    bloco(cabeca,0xffffff,0.045,0.045,0.02, x-0.025,0.38,0.432);
    bloco(cabeca,c.sobrancelha,0.22,0.05,0.04, x,0.47,0.41);
  }
  bloco(cabeca,c.pele,0.1,0.12,0.08, 0,0.29,0.43);     // nariz
  bloco(cabeca,c.boca,0.16,0.03,0.03, 0,0.16,0.41);
  // braços livres (sem arma)
  for(const g of [bracoE,bracoD]){
    bloco(g,c.colete,0.22,0.16,0.22, 0,-0.06,0);
    bloco(g,c.pele,  0.18,0.36,0.18, 0,-0.26,0);
    bloco(g,c.cinto, 0.22,0.18,0.22, 0,-0.44,0);
    bloco(g,c.pele,  0.2,0.18,0.2,   0,-0.6,0);
  }
  // braços com arma
  for(const b of bracosArma){
    bloco(b.sup,c.pele,  0.19,0.36,0.19, 0,0,0);
    bloco(b.sup,c.colete,0.23,0.17,0.23, 0,0.12,0);
    bloco(b.ant,c.pele,  0.17,0.38,0.17, 0,0,0);
    bloco(b.ant,c.cinto, 0.22,0.2,0.22,  0,-0.07,0);
    bloco(b.mao,c.pele,  0.18,0.17,0.19, 0,0,0);
  }
}
