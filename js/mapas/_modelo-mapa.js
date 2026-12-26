// js/mapas/_modelo-mapa.js  (MODELO — NÃO é carregado pelo jogo)
// Copie este arquivo para js/mapas/<nome-do-mapa>.js, ajuste e adicione a linha
//   <script src="js/mapas/<nome-do-mapa>.js"></script>
// no index.html, logo depois de js/mapas/arena-treino.js.
// Para trocar de mapa durante o jogo: carregarMapa('<id>');
//
// MAPAS['floresta'] = {
//   nome: 'Floresta',
//   limite: 40,                 // metade do lado da área jogável (usada por limitar())
//   respawn: [0,0,6],           // onde o herói volta ao morrer
//   construir(grupo){           // monte tudo dentro de "grupo": ele é limpo ao trocar de mapa
//     peca(new THREE.BoxGeometry(80,1,80),0x4f7a4a,0,-0.5,0,grupo);   // chão
//     marcar({tipo:'construcao',x:8,z:-5,l:6,p:4});          // aparece no minimapa
//     // árvores, paredes, portais, inimigos do mapa, etc.
//   }
// };
