// js/inimigos/_modelo-inimigo.js  (MODELO — NÃO é carregado pelo jogo)
// Hoje existe só o boneco de treino (boneco-modelo.js = visual, boneco-ia.js = comportamento).
// Para criar um inimigo novo, separe sempre as duas partes:
//   <nome>-modelo.js : monta o Group 3D com peca()
//   <nome>-ia.js     : estados (espera/aviso/golpe), dano que causa, vida, morte
// O que for comum a todos os inimigos (vida, atordoamento, efeitos de elemento, empurrão)
// deve ir para um arquivo inimigo-base.js quando existir o segundo inimigo.
// Os efeitos dos elementos hoje agem sobre "boneco": ao criar o 2º inimigo, passe o alvo como parâmetro
// nas funções de js/elementos/efeitos-acerto.js e js/elementos/status-boneco.js.
