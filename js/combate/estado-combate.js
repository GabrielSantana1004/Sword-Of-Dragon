// js/combate/estado-combate.js
// Constantes e variáveis globais do combate (vida, carga, ataque atual, estado do boneco).

let MAXB=1000;      // vida máxima do inimigo em processamento (inimigos/alvos.js)
const MAXC=5000;
// ENERGIA: gasta em dash e pulo no ar, e volta sozinha depois de um instante sem gastar
const CUSTO_DASH=10, CUSTO_PULO_AR=5, ENERGIA_VOLTA=10, ENERGIA_ESPERA=1;   // pontos/s e segundos
let ENERGIA_MAX=100, energia=100, tEnergia=0;
let DEF=100, VIDA_MAX=100, ATQ_BASE=100, VEL=6, DANO_ELEM=100, TAXA_CRIT=10, DANO_CRIT=50, FORCA=1, golpeCritico=false;   // vêm da ficha do personagem (personagem/troca.js)
let tCombate=0, refCaj=0, flechaLancada=false, linhaAtq=false, larguraAtq=0.5, carga=0, durAtq=0.35, multAtq=1, alcAtq=2.6, coneAtq=0.3, iniAtq=0.3, fimAtq=0.9, tipoAtq=1;
// !!! TEMPORÁRIO (testes) — LEMBRAR DE VOLTAR PARA true !!!
// Com false, dá para mudar a build (arma, runas e núcleo) no meio do combate.
const TRAVA_BUILD_EM_COMBATE=false;
let cdAtq=0;   // recarga restante dos ataques básicos (segundos)
let atordB=0, atordado=false, tAtord=0, esqPerf=false, tPerfeita=0, lentoF=0.5, tSlow=0, tipoB='parry', hpB=MAXB, hpJ=100, acertou=false, estB='espera', tB=1.5, atingiuB=false, tFlash=0, tRevive=0;
const info=document.getElementById('info'), cargaBar=document.getElementById('cargaJ'), bUlti=document.getElementById('bUlti'), barraJ=document.getElementById('hpJ'), barraB=document.getElementById('hpB');

