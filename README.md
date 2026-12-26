# Sword Of Dragon

RPG 3D em terceira pessoa feito com Three.js r128 (incluído em `lib/`). Sem build: **abra `index.html` com duplo clique** (funciona offline, direto do arquivo).

## Estrutura

```
index.html            marcação das telas (HUD, menu, pausa) e a ORDEM de carregamento dos scripts
css/                  estilos, numerados na ordem da cascata (01-base ... 10-barras-inimigo)
lib/three.min.js      Three.js r128
assets/               audio/, texturas/, modelos/, fontes/ (vazios por enquanto)
docs/                 arquitetura, como adicionar coisas, tabela de balanceamento
tests/                teste automático de combate (Playwright)
js/
  main.js             ponto de entrada: carrega o mapa e roda o loop (ordem das etapas por quadro)
  dados/              tabelas de dados (elementos)
  nucleo/             cena/renderer, câmera, tempo
  mapas/              um arquivo por mapa + gerenciador (carregarMapa)
  personagem/         modelo do herói, animação, movimento (pulo/dash)
  inimigos/           modelo e IA do boneco de treino
  armas/              espada, cajado, arco (descrição, animação, projéteis)
  elementos/          um arquivo por elemento/fusão + efeitos ao acertar + status do inimigo
  combate/            ataques, detecção do acerto, parry/cinemática, mira
  efeitos/            partículas, faíscas, poeira, vento do dash
  entrada/            teclado/mouse/toque
  ui/                 HUD, barra do inimigo, botões de toque, menu (abas, inventário, retrato, textos)
  sistema/            configurações, pausa, dispositivo; placeholders de áudio e save
```

Arquivos que começam com `_` são **modelos/placeholders** e não são carregados.

## Regras do projeto

- Os scripts são "clássicos" e compartilham o escopo global (variáveis como `armaEq`, `hpB`, `heroi` são visíveis em todos). A ordem em `index.html` importa só para código que roda ao carregar; funções podem se referenciar livremente.
- Um assunto por arquivo. Para mexer em visual do menu: `css/05-menu.css` + `js/ui/menu/`. Em um elemento: `js/elementos/<nome>.js`.
- Números de balanceamento: veja `docs/BALANCEAMENTO.md`.

## Próximos passos sugeridos

1. Segundo mapa (copiar `js/mapas/_modelo-mapa.js`) e portal que chama `carregarMapa(id)`.
2. Lista de inimigos no lugar do `boneco` único (ver `js/combate/_inimigos-e-alvos.md`).
3. Quando o projeto crescer, migrar para módulos ES + Vite (hoje o estado é global de propósito, para ser simples de abrir e mexer).
