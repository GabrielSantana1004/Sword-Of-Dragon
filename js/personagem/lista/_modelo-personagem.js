// js/personagem/lista/_modelo-personagem.js  (MODELO — NÃO é carregado pelo jogo)
// Para criar um personagem: copie este arquivo, troque o id e inclua o <script> no index.html
// junto dos outros personagens. Ele aparece na aba "Personagens" depois de adquirido:
// chame adquirirPersonagem('meu_id') na hora do jogo em que ele for conquistado, ou use inicial:true.
registrarPersonagem('meu_id',{
  nome:'Nome que aparece no menu',
  // opcionais (estes são os padrões):
  vida:100, ataque:100, defesa:100, velocidade:6,
  danoElemental:100, taxaCritica:10, danoCritico:50,   // taxa e dano crítico em %
  energia:100,                              // pontos gastos em dash (10) e pulo no ar (5)
  forca:1,                                  // % do dano causado que vira atordoamento
  armas:['espada','cajado','arco'],          // quais armas este personagem pode usar
  montar(){
    montarHumanoide({pele:0xe2a578, colete:0x888888, cinto:0x5b3d2d, short:0x3c312d, bota:0x59392a, bota2:0x6e4b37,
      lenco:0x3366cc, lencoE:0x2850a0, olho:0x2a1a14, sobrancelha:0x3a2414, boca:0xa8604a});
    // cabelo e detalhes: bloco(pai, cor, largura, altura, profundidade, x, y, z)
    // pais: cabeca, corpo, pernaE, pernaD, bracoE, bracoD, lencoPG
    bloco(cabeca,0x222222, 0.86,0.28,0.86, 0,0.68,0);
    // para algo que balança: const g=balanco(cabeca,x,y,z,rx,rz); bloco(g, ...);
  }
});
