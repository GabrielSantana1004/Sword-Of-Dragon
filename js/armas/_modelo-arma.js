// js/armas/_modelo-arma.js  (MODELO — NÃO é carregado pelo jogo)
// Uma arma = um arquivo js/armas/<arma>.js com:
//   1) o modelo 3D do braço/arma (hoje em js/personagem/heroi-modelo.js: bracoEspada, bracoCajado, bracoArco)
//   2) dano e recarga de cada golpe em js/dados/armas.js (a descrição no menu sai de detalheArma, no mesmo arquivo)
//   3) pose<Arma>(progresso,tipo,ini) + poses de guarda/dash/ar; registre em ARMAS_POSE (personagem/heroi-bracos.js)
//   4) (se for à distância) lançamento de projéteis, como em arco.js
// Depois registre: ícone em gerenciador-armas.js (iconeArma), visibilidade em aplicarArma(),
// item no inventário (js/elementos/build-equipado.js) e a duração da animação em combate/ataques.js.
