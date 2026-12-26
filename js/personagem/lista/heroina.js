// js/personagem/lista/heroina.js
registrarPersonagem('heroina',{
  nome:'Perséfone',
  inicial:true,
  montar(){
    const CABELO=0x8c3f22, CABELO2=0xa5522c, VERDE=0x3f7d68, VERDE2=0x336755, OURO=0xc9962f;
    montarHumanoide({feminino:true, pele:0xeab088, colete:VERDE, cinto:0x5b3d2d, short:0x3c312d, bota:0x59392a, bota2:0x7a543c,
      lenco:0xe0a83a, lencoE:0xc48a24, olho:0x1f3a2c, sobrancelha:0x6a2f1a, boca:0xc4605a});
    // cabelo: topo, nuca, mechas laterais e franja de lado
    bloco(cabeca,CABELO, 0.88,0.24,0.88, 0,0.72,0);
    bloco(cabeca,CABELO, 0.88,0.66,0.14, 0,0.45,-0.39);
    for(const x of [-0.43,0.43]){
      bloco(cabeca,CABELO, 0.1,0.56,0.34, x,0.38,-0.12);
      bloco(cabeca,CABELO2,0.1,0.54,0.12, x,0.28,0.32);
    }
    bloco(cabeca,CABELO2,0.46,0.13,0.07, -0.17,0.59,0.43);
    bloco(cabeca,CABELO, 0.26,0.1,0.07,   0.23,0.61,0.43);
    bloco(cabeca,CABELO2,0.16,0.09,0.07, -0.33,0.50,0.43);
    for(const x of [-0.27,0.27]) bloco(cabeca,0x2a1a14,0.05,0.04,0.03, x,0.41,0.42);   // cílios
    // rabo de cavalo, preso com fita
    bloco(cabeca,OURO,0.24,0.14,0.16, 0,0.68,-0.49);
    const rabo=balanco(cabeca,0,0.66,-0.56,0.35,0); rabo.userData.sentido=-1.6;          // voa para trás ao correr
    bloco(rabo,CABELO2,0.26,0.32,0.2,  0,-0.14,-0.02);
    bloco(rabo,CABELO, 0.22,0.3,0.18,  0,-0.42,-0.05);
    bloco(rabo,CABELO2,0.14,0.2,0.12,  0,-0.64,-0.05);
    // túnica: saia curta em abas (presas às pernas para acompanhar a passada) e detalhe dourado
    for(const [g,x] of [[pernaE,-0.01],[pernaD,0.01]]){
      bloco(g,VERDE2,0.33,0.2,0.39, x,-0.08,0);
      bloco(g,OURO,  0.34,0.04,0.4, x,-0.19,0);
    }
    bloco(corpo,OURO,0.52,0.04,0.36, 0,0.77,0);
  }
});
