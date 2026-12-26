# Onde ficam os números

| O quê | Arquivo |
|---|---|
| Bônus de dano de arma e elementos (`bonusBase`), ataque total | `js/elementos/build-equipado.js` |
| Vida do boneco, carga máxima, custo e recuperação de energia, defesa | `js/combate/estado-combate.js` |
| Duração, dano % e alcance de cada ataque; velocidade por arma | `js/combate/ataques.js` |
| Dano do boneco no jogador | `js/inimigos/boneco-ia.js` |
| Água: lentidão e duração | `js/elementos/efeitos-acerto.js` |
| Terra: empurrão (`KB_TERRA`, ×1,4 no cajado) | `js/elementos/terra.js`, `efeitos-acerto.js` |
| Valores por nível dos elementos (inclui Fogo: intervalo; Ar: redução e duração) | `js/dados/niveis-magia.js` |
| Gelo: tempo de paralisia, % da quebra, imunidade | `js/elementos/gelo.js`, `js/elementos/status-boneco.js` |
| Ar: pulos extras | `js/personagem/movimento.js` (`pular`) |
| Raio: velocidade (7,8), ciclo de 3 dashes | `js/personagem/movimento.js` (`atualizarMovimento`, `esquivar`) |
| Parry: distâncias do empurrão e câmeras | `js/combate/parry-cine.js` |
| Esquiva perfeita: duração (2 s), é encerrada quando o inimigo toma dano | `js/personagem/movimento.js` (`esquivaPerfeita`, `encerrarEsquivaPerfeita`), `js/nucleo/tempo.js` (fator de lentidão) |
| Textos mostrados ao jogador (percentuais) | `js/elementos/<nome>.js` (`xTxt`) — mantenha igual aos números! |

## Fórmula de dano

`(ataque + arma + dano elemental × bônus do elemento) × 2 se atordoado × (1 + dano crítico) se crítico`

Atributos por personagem: `js/personagem/personagens.js`. Tamanho dos efeitos da espada: `js/armas/espada-vfx.js`.

## Pendências

- [ ] **Religar a trava de build em combate** antes de lançar: `TRAVA_BUILD_EM_COMBATE=true` em `js/combate/estado-combate.js` (desligada temporariamente para testes).
