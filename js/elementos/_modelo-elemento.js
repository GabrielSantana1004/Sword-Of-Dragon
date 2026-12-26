// js/elementos/_modelo-elemento.js  (MODELO — NÃO é carregado pelo jogo)
// Passos para um novo elemento (ou fusão):
//  1. js/dados/elementos.js ........ adicione {nome, cor} em ELEM
//  2. js/elementos/estado-elementos.js  declare a flag (ex.: let ventoOn=false)
//  3. js/elementos/<nome>.js ....... textos (xTxt), partículas (pX), efeito (ex.: function sangrar(dm){...})
//  4. js/elementos/gerenciador-elementos.js  recalcular(): ligue a flag (e desligue as bases se for fusão)
//  5. js/dados/niveis-magia.js  valores por nível em MAGIAS; js/elementos/build-equipado.js: elementosAtivos(); visual em js/efeitos/magias-visual.js
//  6. js/elementos/efeitos-acerto.js  chame o efeito quando um golpe acerta
//  7. js/ui/menu/menu-textos.js .... texto no livro de feitiços (TXT['liv-<nome>'])
//  8. index.html .................... adicione <script src="js/elementos/<nome>.js"> e, se for runa, o item no inventário
