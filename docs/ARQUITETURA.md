# Arquitetura

## Fluxo de um quadro (`js/main.js`)
1. `calcularTempo` — dt normal, congelado (pausa/cinemática) ou lento (esquiva perfeita) → `nucleo/tempo.js`
2. `atualizarMovimento` — entrada → posição, dash → `personagem/movimento.js`
3. `animarAtaqueHeroi` — pose dos braços no ataque → `personagem/heroi-animacao.js`
4. `atualizarFisicaVertical` — gravidade, pulo, aterrissagem → `personagem/movimento.js`
5. `animarHeroi` — corpo: andar, dash, pulo → `personagem/heroi-animacao.js`
6. `atualizarSistemas` — mira, boneco, partículas, vento, UI, efeitos de elemento, flechas
7. `atualizarCamera` / `atualizarCameraCine` — `nucleo/camera.js`
8. render

Os dados do quadro passam pelo objeto `Q` (`dt`, `dtM`, `dtA`, `s`, `c`, `vx`, `vz`, `dx`, `dz`, `vel`, `noAr`...).

## Combate
- `combate/ataques.js` cria o ataque (`iniciarAtq`) com os parâmetros de cada golpe.
- `combate/acerto.js` (`golpeDoJogador`) vê se acertou; se sim chama `elementos/efeitos-acerto.js`.
- `elementos/status-boneco.js` mantém gelo, queimadura e empurrão rodando no inimigo.
- `inimigos/boneco-ia.js` é o comportamento do inimigo (e chama os dois acima).
- Parry e cinemática: `combate/parry-cine.js`.

## Elementos
Estado (flags) em `elementos/estado-elementos.js`; `elementos/gerenciador-elementos.js` decide, a partir das runas equipadas, quais elementos/fusões estão ativos (fusão desliga os elementos base). Cada elemento tem seu arquivo com texto, partículas e efeito.

## Mapas
`mapas/gerenciador-mapas.js`: `MAPAS[id] = {limite, respawn, construir(grupo)}` e `carregarMapa(id)`. Tudo do mapa vive em `grupoMapa`, que é esvaziado ao trocar.

## Menu
`ui/menu/`: `menu-estado` (referências) → `menu-textos` (todas as descrições) → `inventario` → `retrato` → `menu-controle` (abas, equipar, descartar, abrir/fechar).
