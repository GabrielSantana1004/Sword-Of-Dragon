// js/efeitos/vfx-shaders.js
// Biblioteca de texturas procedurais orgânicas e shaders GLSL ES 1.00 por elemento.
// Dá identidade de forma, movimento, erosão (dissolve) e contraste a cada elemento.

// ==================== TEXTURAS PROCEDURAIS ====================

function _criarCanvasTex(tam, desenhar){
  const cv = document.createElement('canvas');
  cv.width = cv.height = tam || 128;
  const ctx = cv.getContext('2d');
  desenhar(ctx, cv.width);
  const t = new THREE.CanvasTexture(cv);
  t.needsUpdate = true;
  return t;
}

// Nuvem orgânica macia (fumaça escura, poeira de terra, névoa de gelo, vapor de água)
const TEX_FUMACA = _criarCanvasTex(128, (ctx, s) => {
  ctx.clearRect(0, 0, s, s);
  const blobs = [
    [0.50, 0.52, 0.34, 0.55], [0.36, 0.44, 0.25, 0.42], [0.64, 0.46, 0.26, 0.44],
    [0.44, 0.64, 0.24, 0.38], [0.60, 0.62, 0.22, 0.35], [0.48, 0.34, 0.22, 0.32],
    [0.28, 0.56, 0.18, 0.25], [0.72, 0.55, 0.18, 0.24]
  ];
  for(const [bx, by, r, a] of blobs){
    const x = bx*s, y = by*s, rr = r*s;
    const g = ctx.createRadialGradient(x, y, rr*0.05, x, y, rr);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.55, `rgba(235,235,235,${a*0.55})`);
    g.addColorStop(1, 'rgba(220,220,220,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI*2); ctx.fill();
  }
});

// Língua de chama estilizada (silhueta orgânica vertical)
const TEX_CHAMA = _criarCanvasTex(128, (ctx, s) => {
  ctx.clearRect(0, 0, s, s);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(s*0.5, s*0.06);
  ctx.bezierCurveTo(s*0.64, s*0.24, s*0.86, s*0.48, s*0.78, s*0.74);
  ctx.bezierCurveTo(s*0.72, s*0.92, s*0.58, s*0.96, s*0.5, s*0.96);
  ctx.bezierCurveTo(s*0.42, s*0.96, s*0.28, s*0.92, s*0.22, s*0.74);
  ctx.bezierCurveTo(s*0.14, s*0.50, s*0.30, s*0.30, s*0.5, s*0.06);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, s*0.06, 0, s*0.96);
  g.addColorStop(0.0, 'rgba(255,255,255,0.0)');
  g.addColorStop(0.22, 'rgba(255,140,40,0.85)');
  g.addColorStop(0.60, 'rgba(255,230,130,0.98)');
  g.addColorStop(0.88, 'rgba(255,255,240,1.0)');
  g.addColorStop(1.0, 'rgba(255,255,240,0.0)');
  ctx.fillStyle = g;
  ctx.fill();
  // núcleo interno
  const gn = ctx.createRadialGradient(s*0.5, s*0.70, s*0.02, s*0.5, s*0.68, s*0.26);
  gn.addColorStop(0, 'rgba(255,255,255,1)');
  gn.addColorStop(0.6, 'rgba(255,250,210,0.75)');
  gn.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = gn;
  ctx.beginPath(); ctx.arc(s*0.5, s*0.68, s*0.26, 0, Math.PI*2); ctx.fill();
  ctx.restore();
});

// Gota / respingo alongado estilizado (água e magma)
const TEX_GOTA = _criarCanvasTex(128, (ctx, s) => {
  ctx.clearRect(0, 0, s, s);
  ctx.beginPath();
  ctx.moveTo(s*0.5, s*0.05);
  ctx.bezierCurveTo(s*0.62, s*0.36, s*0.76, s*0.58, s*0.74, s*0.76);
  ctx.bezierCurveTo(s*0.72, s*0.92, s*0.62, s*0.97, s*0.5, s*0.97);
  ctx.bezierCurveTo(s*0.38, s*0.97, s*0.28, s*0.92, s*0.26, s*0.76);
  ctx.bezierCurveTo(s*0.24, s*0.58, s*0.38, s*0.36, s*0.5, s*0.05);
  ctx.closePath();
  const g = ctx.createRadialGradient(s*0.44, s*0.62, s*0.04, s*0.5, s*0.66, s*0.34);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.55, 'rgba(225,245,255,0.92)');
  g.addColorStop(0.88, 'rgba(180,220,255,0.65)');
  g.addColorStop(1, 'rgba(180,220,255,0)');
  ctx.fillStyle = g;
  ctx.fill();
  // reflexo especular nítido
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath(); ctx.ellipse(s*0.42, s*0.66, s*0.055, s*0.14, -0.18, 0, Math.PI*2); ctx.fill();
});

// Caco/prisma afiado de cristal (gelo e faíscas angulares)
const TEX_CRISTAL = _criarCanvasTex(128, (ctx, s) => {
  ctx.clearRect(0, 0, s, s);
  ctx.beginPath();
  ctx.moveTo(s*0.5, s*0.04);
  ctx.lineTo(s*0.76, s*0.44);
  ctx.lineTo(s*0.58, s*0.96);
  ctx.lineTo(s*0.42, s*0.96);
  ctx.lineTo(s*0.24, s*0.44);
  ctx.closePath();
  const g = ctx.createLinearGradient(s*0.24, 0, s*0.76, s);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(200,245,255,0.9)');
  g.addColorStop(1, 'rgba(120,210,255,0.75)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,1)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // faceta interna
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.moveTo(s*0.5, s*0.04);
  ctx.lineTo(s*0.52, s*0.52);
  ctx.lineTo(s*0.24, s*0.44);
  ctx.closePath();
  ctx.fill();
});

// Fissuras/rachaduras radiais no chão (Terra opaca escura, Lava emissiva incandescente)
function _desenharRachadura(ctx, s, modoLava){
  ctx.clearRect(0, 0, s, s);
  const cx = s*0.5, cy = s*0.5;
  // halo central
  const gc = ctx.createRadialGradient(cx, cy, s*0.02, cx, cy, s*0.42);
  if(modoLava){
    gc.addColorStop(0, 'rgba(255,245,140,0.95)');
    gc.addColorStop(0.28, 'rgba(255,95,20,0.78)');
    gc.addColorStop(0.58, 'rgba(42,18,12,0.55)');
    gc.addColorStop(1, 'rgba(20,10,8,0)');
  } else {
    gc.addColorStop(0, 'rgba(28,20,14,0.78)');
    gc.addColorStop(0.45, 'rgba(45,32,22,0.38)');
    gc.addColorStop(1, 'rgba(45,32,22,0)');
  }
  ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(cx, cy, s*0.44, 0, Math.PI*2); ctx.fill();

  const nGalhos = 9;
  // seed determinística simples para aparência consistente
  let seed = 1337;
  const rnd = () => { seed = (seed*16807) % 2147483647; return (seed-1)/2147483646; };
  const tracar = (x0, y0, ang, comp, larg, prof) => {
    let x = x0, y = y0, a = ang;
    const passos = 5;
    const pts = [[x, y]];
    for(let i=1; i<=passos; i++){
      a += (rnd()-0.5)*0.68;
      const step = (comp/passos) * (0.75 + rnd()*0.5);
      x += Math.cos(a)*step; y += Math.sin(a)*step;
      pts.push([x, y]);
      if(prof>0 && i===2 && rnd()<0.78){
        tracar(x, y, a + (rnd()<0.5?1:-1)*(0.5+rnd()*0.45), comp*0.52, larg*0.58, prof-1);
      }
    }
    const strokePath = (cor, w) => {
      ctx.strokeStyle = cor; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    };
    if(modoLava){
      strokePath('rgba(30,10,6,0.9)', larg*2.1);
      strokePath('rgba(255,65,10,0.95)', larg*1.3);
      strokePath('rgba(255,235,120,1)', Math.max(1.5, larg*0.58));
    } else {
      strokePath('rgba(130,98,66,0.45)', larg*1.9);
      strokePath('rgba(22,16,12,0.92)', larg);
    }
  };
  for(let i=0; i<nGalhos; i++){
    const a = (i/nGalhos)*Math.PI*2 + (rnd()-0.5)*0.32;
    const c = s*(0.24 + rnd()*0.20);
    tracar(cx, cy, a, c, 4.5 + rnd()*3.8, 1);
  }
}
const TEX_RACHADURA = _criarCanvasTex(256, (ctx, s) => _desenharRachadura(ctx, s, false));
const TEX_RACHADURA_LAVA = _criarCanvasTex(256, (ctx, s) => _desenharRachadura(ctx, s, true));

// Superfície congelada hexagonal com veios de geada (Gelo no chão)
const TEX_GEADA = _criarCanvasTex(256, (ctx, s) => {
  ctx.clearRect(0, 0, s, s);
  const cx = s*0.5, cy = s*0.5;
  // base translúcida azul-gelo
  const g = ctx.createRadialGradient(cx, cy, s*0.04, cx, cy, s*0.46);
  g.addColorStop(0, 'rgba(235,252,255,0.88)');
  g.addColorStop(0.35, 'rgba(135,220,255,0.62)');
  g.addColorStop(0.75, 'rgba(70,165,225,0.28)');
  g.addColorStop(1, 'rgba(70,165,225,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, s*0.46, 0, Math.PI*2); ctx.fill();
  // anéis hexagonais concêntricos
  for(const [rad, lw, op] of [[0.41, 3.2, 0.72], [0.27, 2.2, 0.85], [0.14, 1.8, 0.9]]){
    ctx.strokeStyle = `rgba(235,252,255,${op})`; ctx.lineWidth = lw;
    ctx.beginPath();
    for(let i=0;i<6;i++){
      const a = i/6*Math.PI*2 - Math.PI/6;
      const x = cx+Math.cos(a)*s*rad, y = cy+Math.sin(a)*s*rad;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.closePath(); ctx.stroke();
  }
  // 6 braços cristalinos ramificados
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineCap = 'round';
  for(let i=0;i<6;i++){
    const a = i/6*Math.PI*2 - Math.PI/6;
    const ca = Math.cos(a), sa = Math.sin(a);
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx+ca*s*0.45, cy+sa*s*0.45); ctx.stroke();
    for(const t of [0.18, 0.30, 0.39]){
      const bx = cx+ca*s*t, by = cy+sa*s*t;
      const len = s*(0.11 - t*0.14);
      ctx.lineWidth = 2.4;
      for(const sg of [-1, 1]){
        const ba = a + sg*0.92;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx+Math.cos(ba)*len, by+Math.sin(ba)*len); ctx.stroke();
      }
    }
  }
});

// Espuma e ondulações concêntricas de água no chão
const TEX_AGUA_ONDA = _criarCanvasTex(256, (ctx, s) => {
  ctx.clearRect(0, 0, s, s);
  const cx = s*0.5, cy = s*0.5;
  let seed = 420;
  const rnd = () => { seed = (seed*16807) % 2147483647; return (seed-1)/2147483646; };
  // disco azul translúcido interno
  const g = ctx.createRadialGradient(cx, cy, s*0.12, cx, cy, s*0.47);
  g.addColorStop(0, 'rgba(30,130,220,0.0)');
  g.addColorStop(0.55, 'rgba(35,165,240,0.34)');
  g.addColorStop(0.84, 'rgba(195,245,255,0.88)');
  g.addColorStop(0.93, 'rgba(255,255,255,0.95)');
  g.addColorStop(1, 'rgba(120,210,255,0.0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, s*0.47, 0, Math.PI*2); ctx.fill();
  // pontos orgânicos de espuma na crista
  for(let i=0;i<64;i++){
    const a = rnd()*Math.PI*2, r = s*(0.36 + rnd()*0.09);
    const rr = s*(0.012 + rnd()*0.022);
    ctx.fillStyle = `rgba(240,252,255,${0.4+rnd()*0.55})`;
    ctx.beginPath(); ctx.arc(cx+Math.cos(a)*r, cy+Math.sin(a)*r, rr, 0, Math.PI*2); ctx.fill();
  }
  // anel interno de ondulação
  ctx.strokeStyle = 'rgba(210,245,255,0.52)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, s*0.28, 0, Math.PI*2); ctx.stroke();
});

// ==================== GLSL SHADERS ====================

const GLSL_NOISE = `
float hash21(vec2 p){
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0,0.0)), hash21(i + vec2(1.0,0.0)), u.x),
    mix(hash21(i + vec2(0.0,1.0)), hash21(i + vec2(1.0,1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p){
  float v = 0.0;
  float a = 0.5;
  for(int i=0; i<3; i++){
    v += a * vnoise(p);
    p = p * 2.07 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}
`;

// Utilitário de arco afilado COM UVs (u: cauda->ponta 0..1, v: interno->externo 0..1)
function criarArcoAfiladoUV(rIn, rOut, angLen, segs){
  const N = segs || 40;
  const pos = [], uv = [], idx = [];
  for(let i=0; i<=N; i++){
    const u = i/N;
    const perfil = Math.pow(Math.sin(u*Math.PI), 0.72);
    const a = -angLen/2 + u*angLen;
    const ca = Math.cos(a), sa = Math.sin(a);
    const ri = rIn + (rOut-rIn)*0.30*(1-perfil);
    const ro = rOut - (rOut-rIn)*0.12*(1-perfil);
    pos.push(sa*ri, 0, ca*ri);
    pos.push(sa*ro, 0, ca*ro);
    uv.push(u, 0);
    uv.push(u, 1);
    if(i<N){
      const k = i*2;
      idx.push(k, k+1, k+2, k+1, k+3, k+2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// Shader de corte/slash/ribbon diferenciado por comportamento de cada elemento
function criarMatSlashElemental(chave){
  const modo = {
    nenhum:0, agua:1, terra:2, fogo:3, ar:4, gelo:5, lava:6, raio:7
  }[chave] || 0;
  // NormalBlending nos elementos que precisam de silhueta/sombra/contraste (água, terra, fogo, lava, gelo)!
  const usarNormal = (modo===1 || modo===2 || modo===3 || modo===5 || modo===6);
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uProg: { value: 0 },
      uOpacity: { value: 0 },
      uModo: { value: modo }
    },
    vertexShader: `
      varying vec2 vUv;
      void main(){
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: GLSL_NOISE + `
      uniform float uTime;
      uniform float uProg;
      uniform float uOpacity;
      uniform int uModo;
      varying vec2 vUv;

      void main(){
        float u = vUv.x;
        float v = vUv.y;
        // máscara base ao longo do arco (nasce rápido, cauda mais longa)
        float along = smoothstep(0.0, 0.22, u) * (1.0 - smoothstep(0.72, 1.0, u));
        // dissolve direcional ao longo do tempo
        float dissolveEdge = uProg * 0.85;
        vec3 col = vec3(1.0);
        float alpha = 0.0;

        if(uModo == 0){
          // AÇO: corte metálico limpo e afiado com brilho especular correndo na borda
          float n = fbm(vec2(u*6.0 - uTime*4.0, v*3.0));
          float band = smoothstep(0.32, 0.92, v) * (1.0 - smoothstep(0.93, 1.0, v));
          float core = smoothstep(0.76, 0.93, v);
          float fade = smoothstep(dissolveEdge - 0.12, dissolveEdge + 0.16, u + 0.1*n);
          col = mix(vec3(0.85, 0.72, 0.45), vec3(1.0, 0.98, 0.90), core);
          alpha = (band*0.75 + core*0.45) * along * fade;
        }
        else if(uModo == 1){
          // ÁGUA: onda líquida com borda ondulada, cáusticas e crista de espuma branca
          float wave = sin(u*16.0 - uTime*10.0) * 0.065 + (vnoise(vec2(u*9.0 - uTime*5.0, 1.2)) - 0.5)*0.08;
          float vw = v + wave;
          float corpo = smoothstep(0.08, 0.34, vw) * (1.0 - smoothstep(0.86, 1.02, vw));
          float caust = fbm(vec2(u*12.0 - uTime*6.5, vw*5.5 + uTime*1.8));
          float espuma = smoothstep(0.72, 0.92, vw) * (1.0 - smoothstep(0.92, 1.02, vw))
                       + smoothstep(0.58, 0.86, caust) * smoothstep(0.38, 0.85, vw) * 0.58;
          float eros = smoothstep(dissolveEdge - 0.14, dissolveEdge + 0.25, u + caust*0.26);
          vec3 azulProf = vec3(0.05, 0.28, 0.70);
          vec3 azulTurq = vec3(0.16, 0.72, 0.98);
          vec3 corEsp   = vec3(0.92, 0.99, 1.0);
          col = mix(azulProf, azulTurq, smoothstep(0.18, 0.78, vw) + caust*0.22);
          col = mix(col, corEsp, clamp(espuma, 0.0, 1.0));
          alpha = clamp((corpo*0.86 + espuma*0.42), 0.0, 1.0) * along * eros;
        }
        else if(uModo == 2){
          // TERRA: impacto denso e áspero de poeira e detritos (opaco, terroso, sem neon)
          float n = fbm(vec2(u*11.0 - uTime*2.0, v*6.5));
          float g = vnoise(vec2(u*28.0, v*16.0));
          float band = smoothstep(0.06, 0.45, v + (n-0.5)*0.24) * (1.0 - smoothstep(0.76, 1.0, v + (n-0.5)*0.18));
          float eros = smoothstep(dissolveEdge - 0.08, dissolveEdge + 0.24, u + n*0.32);
          vec3 sombra = vec3(0.24, 0.16, 0.10);
          vec3 barro  = vec3(0.58, 0.40, 0.23);
          vec3 poeira = vec3(0.84, 0.68, 0.45);
          col = mix(sombra, barro, smoothstep(0.2, 0.65, n));
          col = mix(col, poeira, smoothstep(0.62, 0.95, v) * 0.72 + step(0.82, g)*0.18);
          alpha = band * (0.55 + n*0.45) * along * eros * 0.92;
        }
        else if(uModo == 3){
          // FOGO: línguas de chama orgânicas recortadas (preto/carmesim -> laranja -> amarelo branco)
          float warp = fbm(vec2(u*7.0 - uTime*7.5, v*3.2 - uTime*3.0));
          float chamas = fbm(vec2(u*14.0 - uTime*10.0 + warp*1.4, v*4.5 - warp*1.2));
          float lingua = smoothstep(0.18, 0.78, v + (chamas - 0.48)*0.45) * (1.0 - smoothstep(0.68, 1.05, v + (warp-0.5)*0.25));
          float eros = smoothstep(dissolveEdge - 0.08, dissolveEdge + 0.22, u + chamas*0.32);
          float temp = clamp(v*0.58 + chamas*0.72 - uProg*0.35, 0.0, 1.0);
          vec3 fuligem = vec3(0.16, 0.05, 0.03);
          vec3 verm    = vec3(0.82, 0.14, 0.02);
          vec3 lar     = vec3(1.00, 0.48, 0.08);
          vec3 branco  = vec3(1.00, 0.95, 0.65);
          col = mix(fuligem, verm, smoothstep(0.10, 0.36, temp));
          col = mix(col, lar, smoothstep(0.35, 0.66, temp));
          col = mix(col, branco, smoothstep(0.70, 0.95, temp));
          alpha = smoothstep(0.14, 0.42, lingua) * along * eros * 0.96;
        }
        else if(uModo == 4){
          // AR: múltiplas fitas finíssimas de vento/vácuo em altíssima velocidade
          float s1 = 1.0 - smoothstep(0.0, 0.06, abs(v - 0.86 - sin(u*10.0 - uTime*14.0)*0.03));
          float s2 = 1.0 - smoothstep(0.0, 0.045, abs(v - 0.62 - sin(u*13.0 - uTime*11.0 + 1.4)*0.045));
          float s3 = 1.0 - smoothstep(0.0, 0.05, abs(v - 0.36 - sin(u*9.0 - uTime*16.0 + 3.0)*0.04));
          float br = fbm(vec2(u*10.0 - uTime*12.0, v*2.0));
          float corte = smoothstep(dissolveEdge - 0.15, dissolveEdge + 0.20, u + br*0.18);
          float fitas = clamp(s1 + s2*0.75 + s3*0.55, 0.0, 1.0);
          float veu = smoothstep(0.45, 0.92, v) * (1.0 - smoothstep(0.88, 1.0, v)) * 0.22;
          col = mix(vec3(0.50, 0.92, 0.88), vec3(0.96, 1.0, 0.99), s1*0.8 + s2*0.35);
          alpha = (fitas*0.88 + veu) * along * corte;
        }
        else if(uModo == 5){
          // GELO: lâmina cristalina serrilhada e facetada com brilho ártico agudo
          float serra = abs(fract(u*9.0) - 0.5) * 0.24;
          float f = vnoise(vec2(u*18.0, v*8.0));
          float corpo = smoothstep(0.16, 0.32, v + serra*0.4) * (1.0 - smoothstep(0.86 - serra*0.9, 1.02 - serra*0.9, v));
          float faceta = smoothstep(0.45, 0.55, f);
          float bordo = smoothstep(0.76, 0.94, v + serra*0.5) * (1.0 - smoothstep(0.94, 1.02, v + serra*0.5));
          float eros = smoothstep(dissolveEdge - 0.05, dissolveEdge + 0.18, u + f*0.2);
          col = mix(vec3(0.20, 0.58, 0.88), vec3(0.68, 0.93, 1.0), faceta*0.65 + v*0.35);
          col = mix(col, vec3(0.96, 1.0, 1.0), bordo*0.9);
          alpha = clamp(corpo*0.84 + bordo*0.45, 0.0, 1.0) * along * eros;
        }
        else if(uModo == 6){
          // LAVA: crosta escura de rocha vulcânica sobre veios de magma incandescente
          float n = fbm(vec2(u*8.5 - uTime*3.6, v*4.8));
          float rach = abs(fbm(vec2(u*12.0 - uTime*4.0, v*7.0)) - 0.5);
          float veio = 1.0 - smoothstep(0.02, 0.14, rach);
          float nucleo = smoothstep(0.70, 0.95, v) * (1.0 - smoothstep(0.88, 1.0, v));
          float body = smoothstep(0.10, 0.36, v + (n-0.5)*0.22) * (1.0 - smoothstep(0.80, 1.0, v + (n-0.5)*0.18));
          float eros = smoothstep(dissolveEdge - 0.08, dissolveEdge + 0.25, u + n*0.30);
          vec3 basalto = vec3(0.12, 0.06, 0.05);
          vec3 magmaV  = vec3(0.95, 0.20, 0.03);
          vec3 magmaA  = vec3(1.00, 0.86, 0.30);
          col = mix(basalto, magmaV, clamp(veio*1.25 + nucleo*0.85, 0.0, 1.0));
          col = mix(col, magmaA, smoothstep(0.42, 0.95, veio*0.95 + nucleo*0.65));
          alpha = body * along * eros * 0.98;
        }
        else {
          // RAIO: arcos elétricos nervosos em ziguezague + flicker rápido
          float tq = floor(uTime * 28.0);
          float z1 = sin(u*26.0 + tq*3.1)*0.09 + (vnoise(vec2(u*22.0, tq)) - 0.5)*0.22;
          float z2 = sin(u*18.0 - tq*4.7)*0.07 + (vnoise(vec2(u*15.0 + 9.0, tq)) - 0.5)*0.20;
          float d1 = abs(v - 0.72 + z1);
          float d2 = abs(v - 0.44 + z2);
          float arc1 = 1.0 - smoothstep(0.008, 0.065, d1);
          float halo1 = (1.0 - smoothstep(0.02, 0.24, d1)) * 0.55;
          float arc2 = (1.0 - smoothstep(0.006, 0.042, d2)) * 0.85;
          float flicker = 0.72 + 0.28 * sin(uTime*75.0);
          float eros = smoothstep(dissolveEdge - 0.12, dissolveEdge + 0.18, u);
          col = mix(vec3(0.14, 0.38, 1.0), vec3(0.92, 0.97, 1.0), clamp(arc1*1.1 + arc2*0.85, 0.0, 1.0));
          alpha = clamp((arc1 + arc2 + halo1), 0.0, 1.0) * along * eros * flicker;
        }

        alpha *= uOpacity;
        if(alpha < 0.01) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: usarNormal ? THREE.NormalBlending : THREE.AdditiveBlending,
    fog: false
  });
}

// Shader para colunas / gêiser / erupção / funil de vento / coluna de magma / descarga
function criarMatColunaElemental(chave){
  const modo = {
    nenhum:0, agua:1, terra:2, fogo:3, ar:4, gelo:5, lava:6, raio:7
  }[chave] || 0;
  const usarNormal = (modo===1 || modo===2 || modo===3 || modo===6);
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uProg: { value: 0 },
      uOpacity: { value: 0 },
      uModo: { value: modo }
    },
    vertexShader: `
      uniform float uTime;
      uniform int uModo;
      varying vec2 vUv;
      void main(){
        vUv = uv;
        vec3 p = position;
        float h = uv.y;
        if(uModo == 1){
          // água: ondulação orgânica e boca mais aberta no topo (gêiser)
          float flare = 1.0 + h*h*0.42;
          float ond = sin(h*10.0 - uTime*11.0 + atan(p.x, p.z)*4.0)*0.08;
          p.xz *= flare + ond;
        } else if(uModo == 3 || uModo == 6){
          // fogo/lava: coluna turbulenta estreitando levemente no topo
          float w = sin(h*7.0 - uTime*9.0 + p.x*3.0)*0.11*(0.4+h);
          p.xz *= (0.95 + h*0.25) + w;
        } else if(uModo == 4){
          // ar: funil de tornado expandindo para cima
          float f = 0.65 + h*1.05;
          float twist = sin(h*12.0 - uTime*14.0)*0.06;
          p.xz *= f + twist;
        }
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: GLSL_NOISE + `
      uniform float uTime;
      uniform float uProg;
      uniform float uOpacity;
      uniform int uModo;
      varying vec2 vUv;
      void main(){
        float u = vUv.x, v = vUv.y;
        float edgeV = smoothstep(0.0, 0.14, v) * (1.0 - smoothstep(0.68, 1.0, v));
        vec3 col = vec3(1.0);
        float alpha = 0.0;

        if(uModo == 1){
          // Gêiser de água com espuma subindo rápido
          float n = fbm(vec2(u*8.0 + v*1.2, v*5.0 - uTime*4.2));
          float espuma = smoothstep(0.56, 0.85, n + v*0.26);
          col = mix(vec3(0.07, 0.36, 0.80), vec3(0.22, 0.78, 1.0), smoothstep(0.15, 0.85, n));
          col = mix(col, vec3(0.94, 0.99, 1.0), espuma);
          alpha = smoothstep(0.20, 0.56, n + (1.0-v)*0.22) * edgeV * 0.9;
        } else if(uModo == 3){
          // Erupção/pilar de fogo turbulento subindo
          float n = fbm(vec2(u*9.0 + sin(v*4.0 - uTime*3.0)*0.4, v*4.2 - uTime*5.2));
          float temp = clamp(n*0.85 + (1.0-v)*0.45 - uProg*0.3, 0.0, 1.0);
          col = mix(vec3(0.15, 0.04, 0.02), vec3(0.88, 0.16, 0.02), smoothstep(0.12, 0.40, temp));
          col = mix(col, vec3(1.0, 0.52, 0.08), smoothstep(0.38, 0.70, temp));
          col = mix(col, vec3(1.0, 0.96, 0.68), smoothstep(0.72, 0.96, temp));
          alpha = smoothstep(0.26, 0.58, n + (1.0-v)*0.30) * edgeV * 0.95;
        } else if(uModo == 4){
          // Funil de vento: fitas helicoidais muito limpas e finas
          float helix1 = abs(fract(u*2.0 + v*2.4 - uTime*2.6) - 0.5);
          float helix2 = abs(fract(u*3.0 + v*1.6 - uTime*3.5 + 0.35) - 0.5);
          float f1 = 1.0 - smoothstep(0.02, 0.11, helix1);
          float f2 = (1.0 - smoothstep(0.015, 0.08, helix2)) * 0.7;
          col = mix(vec3(0.55, 0.94, 0.88), vec3(0.96, 1.0, 1.0), f1*0.8);
          alpha = clamp(f1 + f2, 0.0, 1.0) * edgeV * 0.85;
        } else if(uModo == 6){
          // Coluna de magma: crosta escura quebrando sobre incandescência
          float n = fbm(vec2(u*7.0, v*4.5 - uTime*3.4));
          float fiss = smoothstep(0.36, 0.62, n);
          col = mix(vec3(0.12, 0.05, 0.04), vec3(0.98, 0.24, 0.04), fiss);
          col = mix(col, vec3(1.0, 0.85, 0.28), smoothstep(0.68, 0.92, n));
          alpha = smoothstep(0.18, 0.45, n + (1.0-v)*0.28) * edgeV * 0.94;
        } else if(uModo == 5){
          // Nevasca / coluna cristalina
          float n = fbm(vec2(u*10.0 - uTime*1.5, v*5.0 - uTime*2.0));
          float fl = smoothstep(0.52, 0.82, n);
          col = mix(vec3(0.38, 0.80, 1.0), vec3(0.95, 1.0, 1.0), fl);
          alpha = (0.28 + fl*0.58) * edgeV;
        } else if(uModo == 7){
          // Raio: descarga elétrica vertical nervosa
          float tq = floor(uTime*32.0);
          float s = abs(fract(u*3.0 + (vnoise(vec2(v*12.0, tq))-0.5)*0.45) - 0.5);
          float arc = 1.0 - smoothstep(0.01, 0.08, s);
          col = mix(vec3(0.18, 0.44, 1.0), vec3(0.94, 0.98, 1.0), arc);
          alpha = (arc*0.95 + 0.14) * edgeV * (0.7 + 0.3*sin(uTime*80.0));
        } else {
          // Terra / aço
          float n = fbm(vec2(u*8.0, v*4.0 - uTime*2.5));
          col = uModo==2 ? mix(vec3(0.34,0.22,0.13), vec3(0.84,0.68,0.46), n) : vec3(1.0,0.92,0.72);
          alpha = smoothstep(0.26, 0.65, n) * edgeV * 0.72;
        }

        alpha *= uOpacity * (1.0 - smoothstep(0.65, 1.0, uProg));
        if(alpha < 0.01) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: usarNormal ? THREE.NormalBlending : THREE.AdditiveBlending,
    fog: false
  });
}

// Shader para o feixe do cajado — cada elemento flui ao longo do comprimento!
function criarMatFeixeElemental(chave){
  const modo = {
    nenhum:0, agua:1, terra:2, fogo:3, ar:4, gelo:5, lava:6, raio:7
  }[chave] || 0;
  const usarNormal = (modo===1 || modo===2 || modo===3 || modo===6);
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uLen: { value: 8 },
      uOpacity: { value: 0 },
      uModo: { value: modo }
    },
    vertexShader: `
      uniform float uTime;
      uniform float uLen;
      uniform int uModo;
      varying vec2 vUv;
      void main(){
        vUv = uv;
        vec3 p = position;
        float k = uv.y; // CylinderGeometry rotacionado: uv.y corre ao longo do feixe
        if(uModo == 1){
          // jato de água pulsante
          float p1 = sin(k*uLen*2.6 - uTime*18.0)*0.12;
          p.xy *= 1.0 + p1;
        } else if(uModo == 3 || uModo == 6){
          // labareda / fluxo de magma irregular
          float p1 = sin(k*uLen*2.2 - uTime*15.0 + atan(p.y, p.x)*2.0)*0.18;
          p.xy *= 1.0 + p1;
        } else if(uModo == 4){
          // túnel de ar expandindo suavemente
          p.xy *= 0.8 + k*0.55;
        }
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: GLSL_NOISE + `
      uniform float uTime;
      uniform float uLen;
      uniform float uOpacity;
      uniform int uModo;
      varying vec2 vUv;
      void main(){
        float ang = vUv.x;
        float z = vUv.y * uLen * 0.45;
        float fadeEnd = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.90, 1.0, vUv.y));
        vec3 col = vec3(1.0);
        float alpha = 0.0;

        if(uModo == 1){
          // Corrente espiral de água pressurizada com espuma
          float n = fbm(vec2(ang*4.0 + z*0.5, z*1.8 - uTime*8.0));
          float espuma = smoothstep(0.56, 0.82, n);
          col = mix(vec3(0.08, 0.36, 0.82), vec3(0.24, 0.80, 1.0), n);
          col = mix(col, vec3(0.95, 1.0, 1.0), espuma);
          alpha = (0.62 + espuma*0.36) * fadeEnd;
        } else if(uModo == 2){
          // Rajada densa de terra/pedra e poeira
          float n = fbm(vec2(ang*6.0, z*2.2 - uTime*5.5));
          col = mix(vec3(0.32, 0.21, 0.12), vec3(0.82, 0.62, 0.38), n);
          alpha = smoothstep(0.22, 0.60, n) * fadeEnd * 0.82;
        } else if(uModo == 3){
          // Lança-chamas turbulento com núcleo branco-amarelo
          float n = fbm(vec2(ang*5.0 + sin(z*2.0)*0.4, z*2.2 - uTime*9.5));
          col = mix(vec3(0.45, 0.06, 0.02), vec3(1.0, 0.44, 0.05), smoothstep(0.18, 0.58, n));
          col = mix(col, vec3(1.0, 0.94, 0.62), smoothstep(0.62, 0.90, n));
          alpha = smoothstep(0.20, 0.52, n) * fadeEnd * 0.95;
        } else if(uModo == 4){
          // Hélice de vento rápida translúcida
          float h = abs(fract(ang*2.0 + z*1.4 - uTime*5.0) - 0.5);
          float h2 = abs(fract(ang*3.0 - z*0.9 - uTime*6.2) - 0.5);
          float s = (1.0 - smoothstep(0.02, 0.14, h)) + (1.0 - smoothstep(0.02, 0.10, h2))*0.65;
          col = mix(vec3(0.55, 0.95, 0.90), vec3(0.98, 1.0, 1.0), clamp(s, 0.0, 1.0));
          alpha = clamp(s, 0.0, 1.0) * fadeEnd * 0.80;
        } else if(uModo == 5){
          // Raio glacial facetado
          float n = fbm(vec2(ang*6.0, z*2.4 - uTime*6.0));
          float cr = smoothstep(0.48, 0.64, n);
          col = mix(vec3(0.28, 0.72, 0.98), vec3(0.96, 1.0, 1.0), cr);
          alpha = (0.45 + cr*0.50) * fadeEnd;
        } else if(uModo == 6){
          // Fluxo de magma viscoso com crosta escura
          float n = fbm(vec2(ang*4.5, z*1.9 - uTime*6.0));
          col = mix(vec3(0.14, 0.05, 0.04), vec3(0.98, 0.22, 0.04), smoothstep(0.28, 0.58, n));
          col = mix(col, vec3(1.0, 0.85, 0.30), smoothstep(0.64, 0.90, n));
          alpha = (0.65 + n*0.30) * fadeEnd;
        } else if(uModo == 7){
          // Tubo de plasma elétrico (os arcos reais são desenhados por cima via relampago())
          float tq = floor(uTime*34.0);
          float s = abs(fract(ang*2.0 + (vnoise(vec2(z*3.5, tq))-0.5)*0.5) - 0.5);
          float arc = 1.0 - smoothstep(0.015, 0.12, s);
          col = mix(vec3(0.20, 0.48, 1.0), vec3(0.95, 0.99, 1.0), arc);
          alpha = (arc*0.9 + 0.18) * fadeEnd;
        } else {
          float n = fbm(vec2(ang*4.0, z*2.0 - uTime*7.0));
          col = mix(vec3(0.86, 0.68, 0.36), vec3(1.0, 0.96, 0.82), n);
          alpha = (0.45 + n*0.42) * fadeEnd;
        }

        alpha *= uOpacity;
        if(alpha < 0.01) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: usarNormal ? THREE.NormalBlending : THREE.AdditiveBlending,
    fog: false
  });
}

// Shader Fresnel para cristais e bloco de gelo (centro translúcido + arestas gélidas brilhantes!)
function criarMatCristalGelo(){
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.88 }
    },
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocal;
      void main(){
        vLocal = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: GLSL_NOISE + `
      uniform float uTime;
      uniform float uOpacity;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocal;
      void main(){
        float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
        float fres = pow(1.0 - ndv, 2.0);
        float sheen = fbm(vLocal.xy * 3.8 + vec2(0.0, uTime*0.35));
        float glint = smoothstep(0.68, 0.90, sheen) * 0.55;
        vec3 fundo = vec3(0.16, 0.54, 0.86);
        vec3 meio  = vec3(0.56, 0.90, 1.00);
        vec3 borda = vec3(0.95, 1.00, 1.00);
        vec3 col = mix(fundo, meio, fres*0.7 + glint);
        col = mix(col, borda, pow(fres, 1.5) * 0.95 + glint*0.35);
        float a = clamp(0.42 + fres*0.56 + glint*0.2, 0.0, 0.96) * uOpacity;
        gl_FragColor = vec4(col, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
    fog: false
  });
}

// Shader para rocha vulcânica com veios incandescentes de lava
function criarMatRochaLava(){
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 1.0 }
    },
    vertexShader: `
      varying vec3 vLocal;
      varying vec3 vNorm;
      void main(){
        vLocal = position;
        vNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: GLSL_NOISE + `
      uniform float uTime;
      uniform float uOpacity;
      varying vec3 vLocal;
      varying vec3 vNorm;
      void main(){
        float luz = clamp(dot(normalize(vNorm), normalize(vec3(0.5, 0.9, 0.4))) * 0.65 + 0.35, 0.0, 1.0);
        float n = fbm(vLocal.xz * 4.5 + vLocal.y * 3.8);
        float veio = 1.0 - smoothstep(0.015, 0.11, abs(n - 0.50));
        float pulso = 0.78 + 0.22 * sin(uTime * 6.0 + vLocal.y * 4.0);
        vec3 basalto = vec3(0.15, 0.10, 0.09) * luz;
        vec3 magma   = mix(vec3(0.95, 0.18, 0.02), vec3(1.0, 0.86, 0.30), smoothstep(0.3, 0.95, veio));
        vec3 col = mix(basalto, magma * pulso * 1.15, veio);
        // base mais quente
        float baseHot = 1.0 - smoothstep(0.0, 0.38, vLocal.y + 0.4);
        col = mix(col, vec3(1.0, 0.42, 0.06), baseHot * 0.55);
        gl_FragColor = vec4(col, uOpacity);
      }
    `,
    transparent: true,
    fog: false
  });
}

// Shader para parede/onda circular de água (Tsunami radial da Ult / Reforçado)
function criarMatOndaAgua(){
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uProg: { value: 0 },
      uOpacity: { value: 0 }
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main(){
        vUv = uv;
        vec3 p = position;
        float h = uv.y;
        float a = uv.x * 6.28318;
        float crista = sin(a*7.0 - uTime*9.0)*0.08 + sin(a*13.0 + uTime*6.0)*0.04;
        p.y += crista * h * 1.4;
        p.xz *= 1.0 + h*h*0.28 + sin(a*5.0 - uTime*7.0)*0.04;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: GLSL_NOISE + `
      uniform float uTime;
      uniform float uProg;
      uniform float uOpacity;
      varying vec2 vUv;
      void main(){
        float u = vUv.x, v = vUv.y;
        float n = fbm(vec2(u*14.0, v*5.0 - uTime*3.8));
        float espuma = smoothstep(0.68, 0.94, v + (n-0.5)*0.24) + smoothstep(0.62, 0.88, n) * 0.35;
        vec3 prof = vec3(0.05, 0.30, 0.72);
        vec3 agua = vec3(0.18, 0.74, 0.98);
        vec3 col = mix(prof, agua, smoothstep(0.0, 0.75, v));
        col = mix(col, vec3(0.95, 1.0, 1.0), clamp(espuma, 0.0, 1.0));
        float fade = smoothstep(0.0, 0.14, v) * (1.0 - smoothstep(0.84, 1.0, v + (n-0.5)*0.12));
        float a = fade * (0.58 + espuma*0.42) * uOpacity * (1.0 - smoothstep(0.60, 1.0, uProg));
        if(a < 0.01) discard;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.95));
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
    fog: false
  });
}

// Cache compartilhado de materiais de slash/coluna/feixe por elemento
const MAT_SLASH_ELEM = {};
const MAT_COLUNA_ELEM = {};
const MAT_FEIXE_ELEM = {};
const MAT_RIBBON_ELEM = {};
for(const ch of ['nenhum','agua','terra','fogo','ar','gelo','lava','raio']){
  MAT_SLASH_ELEM[ch] = criarMatSlashElemental(ch);
  MAT_COLUNA_ELEM[ch] = criarMatColunaElemental(ch);
  MAT_FEIXE_ELEM[ch] = criarMatFeixeElemental(ch);
  MAT_RIBBON_ELEM[ch] = criarMatSlashElemental(ch);
}
const MAT_CRISTAL_GELO = criarMatCristalGelo();
const MAT_ROCHA_LAVA = criarMatRochaLava();
const MAT_ONDA_AGUA = criarMatOndaAgua();

// Atualiza uTime nos shaders compartilhados uma vez por quadro
let _vfxShaderT = 0;
function atualizarShadersVfx(dt){
  _vfxShaderT += dt;
  for(const ch in MAT_SLASH_ELEM){
    MAT_SLASH_ELEM[ch].uniforms.uTime.value = _vfxShaderT;
    MAT_COLUNA_ELEM[ch].uniforms.uTime.value = _vfxShaderT;
    MAT_FEIXE_ELEM[ch].uniforms.uTime.value = _vfxShaderT;
    MAT_RIBBON_ELEM[ch].uniforms.uTime.value = _vfxShaderT;
  }
  MAT_CRISTAL_GELO.uniforms.uTime.value = _vfxShaderT;
  MAT_ROCHA_LAVA.uniforms.uTime.value = _vfxShaderT;
  MAT_ONDA_AGUA.uniforms.uTime.value = _vfxShaderT;
}
