# Como adicionar coisas

| Quero... | Faça |
|---|---|
| Novo mapa | copie `js/mapas/_modelo-mapa.js`, registre em `MAPAS`, inclua no `index.html`, chame `carregarMapa('id')` |
| Nova arma | veja `js/armas/_modelo-arma.js` |
| Novo elemento/fusão | veja `js/elementos/_modelo-elemento.js` |
| Novo inimigo | veja `js/inimigos/_modelo-inimigo.js` |
| Mudar visual do menu | `css/05-menu.css`, `css/09-menu-slots.css` e `js/ui/menu/` |
| Mudar visual do HUD/barras | `css/03-hud.css`, `css/10-barras-inimigo.css`, `js/ui/hud.js`, `js/ui/barra-inimigo.js` |
| Mudar efeitos visuais | `js/efeitos/` e o arquivo do elemento em `js/elementos/` |
| Novo personagem | copie `js/personagem/lista/_modelo-personagem.js` e inclua no `index.html` |
| Mudar um personagem | aparência: `js/personagem/lista/`; corpo comum: `humanoide.js`; esqueleto: `heroi-modelo.js`; animação: `heroi-animacao.js`; braços e empunhadura: `heroi-bracos.js` |
| Novo ataque | `js/combate/ataques.js` (parâmetros) + pose em `heroi-animacao.js` / `armas/<arma>.js` |
| Novo script | crie o arquivo e adicione o `<script>` em `index.html` (respeite a ordem: dados → núcleo → modelos → sistemas → menu → main) |
