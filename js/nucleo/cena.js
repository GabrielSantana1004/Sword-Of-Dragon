// js/nucleo/cena.js
// Renderer, cena, câmera, luzes e a função peca() para montar modelos de caixas.

const render = new THREE.WebGLRenderer({antialias:true});
render.setPixelRatio(Math.min(devicePixelRatio,1.5));
if('toneMapping' in render){
  render.toneMapping = THREE.ACESFilmicToneMapping;
  render.toneMappingExposure = 1.08;
}
document.body.appendChild(render.domElement);
const cena = new THREE.Scene();
cena.background = new THREE.Color(0x1b2338);
cena.fog = new THREE.Fog(0x1b2338,24,62);
const camera = new THREE.PerspectiveCamera(60,1,0.1,100);
cena.add(new THREE.HemisphereLight(0xc8daff,0x2e2822,0.9));
const sol = new THREE.DirectionalLight(0xffe7c2,0.85);
sol.position.set(8,14,6);
cena.add(sol);
const contraLuz = new THREE.DirectionalLight(0x6b8eff,0.42);
contraLuz.position.set(-10,7,-12);
cena.add(contraLuz);

const matsL={};
function peca(geo,cor,x,y,z,pai=cena){
  const m = new THREE.Mesh(geo,matsL[cor]||(matsL[cor]=new THREE.MeshLambertMaterial({color:cor})));
  m.position.set(x,y,z); pai.add(m); return m;
}
