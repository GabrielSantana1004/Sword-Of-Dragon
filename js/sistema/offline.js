// js/sistema/offline.js
// Liga o modo offline (sw.js). Só funciona no site publicado (https); abrindo o arquivo direto não faz nada.
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
