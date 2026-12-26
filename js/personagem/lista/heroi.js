// js/personagem/lista/heroi.js
registrarPersonagem('heroi',{
  nome:'Ares',
  inicial:true,
  montar(){
    const CABELO=0x5c3b27, CABELO2=0x6e4830;
    montarHumanoide({pele:0xe2a578, colete:0xa88d68, cinto:0x5b3d2d, short:0x3c312d, bota:0x59392a, bota2:0x6e4b37,
      lenco:0xc5392b, lencoE:0xa82e22, olho:0x2a1a14, sobrancelha:0x3a2414, boca:0xa8604a});
    bloco(cabeca,CABELO, 0.86,0.28,0.86, 0,0.68,0);
    bloco(cabeca,CABELO, 0.86,0.5,0.12,  0,0.55,-0.37);
    for(const x of [-0.43,0.43]) bloco(cabeca,CABELO,0.08,0.34,0.22, x,0.42,-0.05);
    bloco(cabeca,CABELO, 0.2,0.1,0.06,  -0.2,0.56,0.44);
    bloco(cabeca,CABELO, 0.22,0.1,0.06,  0.12,0.55,0.44);
    bloco(cabeca,CABELO2,0.16,0.12,0.07, 0.31,0.54,0.44);
    bloco(cabeca,CABELO2,0.12,0.16,0.07,-0.34,0.52,0.44);
    for(const [x,y,z,rx,rz,h] of [[-0.3,2.12,0,0,0.45,0.3],[-0.15,2.2,0.2,-0.3,0.2,0.34],[0.05,2.24,0.05,0,-0.1,0.38],[0.22,2.18,0.2,-0.2,-0.3,0.32],[0.32,2.1,-0.1,0.1,-0.5,0.28],[-0.05,2.15,-0.28,0.5,0,0.3]])
      bloco(balanco(cabeca,x,y-1.22,z,rx,rz),CABELO2,0.17,h,0.17, 0,0,0);
  }
});
