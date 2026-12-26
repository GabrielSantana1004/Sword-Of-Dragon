# Inimigos e alvos

O combate trabalha com as variáveis globais de um inimigo (`boneco`, `hpB`, `estB`...). Para ter vários,
cada inimigo guarda a própria cópia e `js/inimigos/alvos.js` processa um de cada vez
(`carregarAlvo` -> IA, golpe e efeitos -> `salvarAlvo`).

- Estado novo de inimigo: acrescentar em `novoAlvo`, `carregarAlvo` e `salvarAlvo`.
- Código que precisa olhar todos os inimigos (mira, minimapa, chuva de flechas): percorrer `alvos`
  e usar `a.grupo.position`, `a.hpB`.
- Novo tipo de inimigo: seguir `js/inimigos/sombrio.js`.
- Novo mapa com inimigos: ver `js/mapas/campo-aberto.js` (`criarInimigos`, `atualizar`).

Golpes à distância (cajado e arco) atravessam e acertam todos os inimigos na linha.
