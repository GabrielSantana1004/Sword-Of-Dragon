// js/efeitos/vfx-rastros.js
// Rastros de movimento (ribbon da espada com shader elemental), arcos de corte estilizados (UV + GLSL),
// pilares/erupções/gêiseres/funis de reforçado e ultimate, e feixe do cajado elemental.

// ===== 1) Arcos de corte elementais da espada (UV + Shader GLSL por elemento!) =====
const corteRaiz = new THREE.Group(); cena.add(corteRaiz);
const geoCortePri = criarArcoAfiladoUV(0.95, 2.95, 2.25, 42);
const geoCorteSec = criarArcoAfiladoUV(1.25, 2.65, 1.95, 36);
const corteCor  = new THREE.Mesh(geoCortePri, MAT_SLASH_ELEM.nenhum);
const corteSec  = new THREE.Mesh(geoCorteSec, MAT_SLASH_ELEM.nenhum);
corteRaiz.add(corteCor, corteSec);

const giroRaiz = new THREE.Group(); corteRaiz.add(giroRaiz);
const giroArcos = [];
const geoGiro = criarArcoAfiladoUV(1.30, 3.15, 1.85, 30);
for(let i=0;i<3;i++){
  const g = new THREE.Group(); g.rotation.y = i*(Math.PI*2/3);
  const c = new THREE.Mesh(geoGiro, MAT_SLASH_ELEM.nenhum);
  g.add(c); giroRaiz.add(g); giroArcos.push(c);
}

// ===== 2) Rastro contínuo da lâmina da espada em espaço de mundo (ribbon com UV + Shader!) =====
const RIBBON_N = 16;
const ribGeo = new THREE.BufferGeometry();
const ribPos = new Float32Array(RIBBON_N*2*3);
const ribUv  = new Float32Array(RIBBON_N*2*2);
const ribIdx = [];
for(let i=0;i<RIBBON_N;i++){
  const u = 1 - i/(RIBBON_N-1); // ponta mais recente = 1, cauda = 0
  ribUv[i*4]   = u; ribUv[i*4+1] = 0; // base da lâmina
  ribUv[i*4+2] = u; ribUv[i*4+3] = 1; // ponta da lâmina
}
for(let i=0;i<RIBBON_N-1;i++){
  const a=i*2; ribIdx.push(a,a+1,a+2, a+1,a+3,a+2);
}
ribGeo.setAttribute('position', new THREE.BufferAttribute(ribPos,3));
ribGeo.setAttribute('uv', new THREE.BufferAttribute(ribUv,2));
ribGeo.setIndex(ribIdx);
const ribMesh = new THREE.Mesh(ribGeo, MAT_RIBBON_ELEM.nenhum);
ribMesh.frustumCulled = false; ribMesh.visible = false; cena.add(ribMesh);
const _ribPts = [];
for(let i=0;i<RIBBON_N;i++) _ribPts.push({b:new THREE.Vector3(), t:new THREE.Vector3()});
let _ribAtivo = false, _ribFade = 0;
const _tmpB = new THREE.Vector3(), _tmpT = new THREE.Vector3();

function atualizarRibbonEspada(dt){
  const gravando = armaEq==='espada' && tAtq>0;
  if(gravando){
    _tmpB.set(0, -0.2, 0.22); bracoEspada.localToWorld(_tmpB);
    _tmpT.set(0, -0.2, 1.55); bracoEspada.localToWorld(_tmpT);
    if(!_ribAtivo){
      for(let i=0;i<RIBBON_N;i++){ _ribPts[i].b.copy(_tmpB); _ribPts[i].t.copy(_tmpT); }
      _ribAtivo = true;
    } else {
      for(let i=RIBBON_N-1;i>0;i--){
        _ribPts[i].b.copy(_ribPts[i-1].b);
        _ribPts[i].t.copy(_ribPts[i-1].t);
      }
      _ribPts[0].b.copy(_tmpB); _ribPts[0].t.copy(_tmpT);
    }
    _ribFade = 1;
  } else {
    _ribAtivo = false;
    _ribFade = Math.max(0, _ribFade - dt*6.0);
  }
  if(_ribFade <= 0.01){ ribMesh.visible = false; return; }
  ribMesh.visible = true;
  const ch = vfxChaveAtual();
  const mat = MAT_RIBBON_ELEM[ch];
  ribMesh.material = mat;
  mat.uniforms.uProg.value = gravando ? 0.08 : (1 - _ribFade)*0.85;
  mat.uniforms.uOpacity.value = _ribFade * (ch==='terra'?0.86:0.95);
  for(let i=0;i<RIBBON_N;i++){
    const p = _ribPts[i], o = i*6;
    ribPos[o]=p.b.x; ribPos[o+1]=p.b.y; ribPos[o+2]=p.b.z;
    ribPos[o+3]=p.t.x; ribPos[o+4]=p.t.y; ribPos[o+5]=p.t.z;
  }
  ribGeo.attributes.position.needsUpdate = true;
}

// ===== 3) Coluna elemental, anel/runa de solo e efeitos de Reforçado e Ultimate =====
const matAdSimples = () => new THREE.MeshBasicMaterial({
  color:0xffffff, transparent:true, opacity:0,
  blending:THREE.AdditiveBlending, side:THREE.DoubleSide, depthWrite:false, fog:false
});
const vfxPilarCol = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.15, 3.8, 28, 6, true), MAT_COLUNA_ELEM.nenhum);
const vfxPilarUlt = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.2, 11.5, 28, 6, true), MAT_COLUNA_ELEM.nenhum);
const vfxPilarColNuc = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.56, 3.6, 18, 4, true), MAT_COLUNA_ELEM.nenhum);
const vfxPilarUltNuc = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.05, 11.0, 18, 4, true), MAT_COLUNA_ELEM.nenhum);
const vfxAnelSolo = new THREE.Mesh(new THREE.RingGeometry(0.78, 1.0, 40), matAdSimples()); vfxAnelSolo.rotation.x = -Math.PI/2;
const vfxRunaSolo = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.MeshBasicMaterial({
  map:TEX_ANEL_RUNA, color:0xffffff, transparent:true, opacity:0,
  blending:THREE.AdditiveBlending, depthWrite:false, fog:false
})); vfxRunaSolo.rotation.x = -Math.PI/2;
const vfxCargaAnel = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.MeshBasicMaterial({
  map:TEX_ANEL_RUNA, color:0xffffff, transparent:true, opacity:0,
  blending:THREE.AdditiveBlending, depthWrite:false, fog:false
})); vfxCargaAnel.rotation.x = -Math.PI/2;
for(const m of [vfxPilarCol,vfxPilarUlt,vfxPilarColNuc,vfxPilarUltNuc,vfxAnelSolo,vfxRunaSolo,vfxCargaAnel]){
  m.visible=false; cena.add(m);
}
let _espT=0, _espMax=0.58, _espTipo=0, _espMarca=false, _espCh='nenhum', _espFitaT=0, _espCargaT=0, _espK=1;
const _espPos = new THREE.Vector3();

function _nivelVfxAtual(){
  return (typeof nivelMagia === 'function') ? (nivelMagia() || 1) : 1;
}

function atualizarCortesVfx(dt){
  if(dt<=0) return;
  if(typeof atualizarShadersVfx === 'function') atualizarShadersVfx(dt);
  atualizarRibbonEspada(dt);
  const ch = vfxChaveAtual();
  const pal = VFX_PALETA[ch];
  const matS = MAT_SLASH_ELEM[ch];
  const nv = _nivelVfxAtual();
  const ativo = tAtq>0, pr = ativo ? 1 - tAtq/durAtq : 0;
  const p = heroi.position, th = heroi.rotation.y;

  if(armaEq!=='espada'){
    corteRaiz.visible = false;
    vfxCargaAnel.visible = false;
    if(_espT<=0) _espMarca = false;
  } else {
    corteRaiz.visible = ativo;
    corteRaiz.position.set(p.x, 1.05+p.y, p.z);
    corteRaiz.rotation.y = th;

    // Ataque 1: corte elemental progressivo por nível (Nv1 limpo -> Nv2 duplo -> Nv3 denso e turbulento)
    const s1 = ativo && tipoAtq===1;
    if(s1 && pr>0.14 && pr<0.82){
      const u = (pr-0.14)/0.68;
      const op = Math.sin(Math.min(1, u*1.15)*Math.PI*0.92);
      corteCor.visible = true;
      corteCor.material = matS;
      matS.uniforms.uProg.value = u;
      matS.uniforms.uOpacity.value = Math.min(1, op*(nv===3?1.25:(nv===2?1.15:0.95)));
      const tilt = ch==='terra' ? 0.22 : (ch==='ar' ? 0.08 : (ch==='agua' ? 0.16 : 0.13));
      corteCor.rotation.set(0, 0.72 - u*1.75, tilt);
      corteCor.scale.setScalar(alcAtq/2.95*(0.80+0.20*u)*(nv===3?1.08:1.0));

      // Nível 1: segundo arco bem sutil; Níveis 2 e 3: segundo arco encorpado e cruzado!
      const temSec = (nv >= 2 || ch==='ar' || ch==='agua');
      corteSec.visible = temSec;
      if(temSec){
        corteSec.material = matS;
        corteSec.rotation.set(0, 0.92 - u*1.95, -tilt*(nv===3?1.8:1.35));
        corteSec.position.y = ch==='ar' ? 0.30 : (ch==='agua' ? -0.18 : 0.16);
        corteSec.scale.setScalar(alcAtq/2.65*((nv===1?0.58:0.72)+0.16*u));
      }

      if(ch!=='terra'){
        pulsoLuzAtaque(p.x+Math.sin(th)*1.8, 1.2+p.y, p.z+Math.cos(th)*1.8, pal.luz, (ch==='raio'?3.8:(nv===3?3.0:2.2))*op, nv===3?12:9, 0.09);
      }
      // Acento 3D no meio do corte para Níveis 2 e 3
      _espFitaT -= dt;
      if(nv >= 2 && _espFitaT <= 0){
        _espFitaT = nv === 3 ? 0.08 : 0.14;
        if(ch==='ar' && typeof vfxFitaVento==='function'){
          vfxFitaVento(p.x, 1.0+p.y, p.z, 0.85, nv===3?2.8:2.1, 0.3, 14, 0.24, tilt, -0.1, nv===3?0x72ffe2:0xffffff, nv===3);
        } else if(ch==='fogo' && typeof vfxChama3D==='function'){
          const ang = th + 0.65 - u*1.5, r = 1.65;
          vfxChama3D(p.x+Math.sin(ang)*r, 0.5+p.y, p.z+Math.cos(ang)*r, -Math.cos(ang)*1.2, 1.2, Math.sin(ang)*1.2, 0.34, 0.55, 0.45, nv===3?1.25:0.9, 0.34, nv===3?1.2:0.95);
        } else if(ch==='agua' && typeof vfxJatoAgua3D==='function' && nv===3){
          const ang = th + 0.5 - u*1.2;
          vfxJatoAgua3D(p.x+Math.sin(ang)*1.3, p.z+Math.cos(ang)*1.3, ang, 0.48, 1.2, 0.65, 0.32);
        }
      }
      if(ch==='nenhum' && Math.random()<0.75){
        const ang = th + 0.7 - u*1.5, r = 1.9 + Math.random()*0.55;
        vfxRisco(p.x+Math.sin(ang)*r, 1.0+p.y, p.z+Math.cos(ang)*r, -Math.cos(ang)*5, (Math.random()-0.5)*2, Math.sin(ang)*5, pal.faisca, 0.2, 0.75, 0.85, 12, 2.5);
      }
    } else {
      corteCor.visible = corteSec.visible = false;
    }

    // Ataque 2 e Ultimate: vórtice giratório triplo com shader do elemento!
    const giro = ativo && (tipoAtq===2 || tipoAtq===4), ult = tipoAtq===4;
    giroRaiz.visible = giro;
    if(giro){
      giroRaiz.rotation.y = pr*Math.PI*(ult?4.2:2.3)*(nv===3?1.18:1.0);
      giroRaiz.scale.setScalar(alcAtq/3.15*(ult ? 0.78+pr*0.2 : 0.82+pr*0.18));
      matS.uniforms.uProg.value = Math.max(0, (pr-0.4)*1.3);
      matS.uniforms.uOpacity.value = Math.pow(Math.sin(Math.min(1, pr*1.06)*Math.PI), 0.65);
      for(let i=0;i<giroArcos.length;i++){
        giroArcos[i].material = matS;
        giroArcos[i].rotation.z = (i-1)*(nv===3?0.22:0.12);
      }
      if(ch!=='terra') pulsoLuzAtaque(p.x, 1.25+p.y, p.z, pal.luz, (ult?5.0:2.9)*matS.uniforms.uOpacity.value, ult?16:10, 0.12);

      _espFitaT -= dt;
      if(_espFitaT <= 0){
        _espFitaT = ult ? 0.08 : 0.11;
        if(ch==='ar' && typeof vfxFitaVento==='function'){
          vfxFitaVento(p.x, 0.65+p.y+Math.random()*0.9, p.z, 1.1, ult?3.9:2.5, 1.3, 15, 0.3, (Math.random()-0.5)*0.24, (Math.random()-0.5)*0.24, Math.random()<0.5?0xffffff:0x9ff5e8, nv>=2);
        } else if(ch==='fogo' && typeof vfxChama3D==='function' && nv>=2){
          const a = Math.random()*6.283, r = ult?1.9:1.45;
          vfxChama3D(p.x+Math.cos(a)*r, 0.25+p.y, p.z+Math.sin(a)*r, -Math.sin(a)*1.8, 1.6, Math.cos(a)*1.8, 0.36, 0.62, 0.5, nv===3?1.4:1.05, 0.36, nv===3?1.2:1.0);
        } else if(ch==='raio'){
          const a = Math.random()*6.283, r = ult?3.6:2.3;
          relampago(p.x+Math.sin(a)*r*0.4, 1.1+p.y, p.z+Math.cos(a)*r*0.4, p.x+Math.sin(a+0.9)*r, 0.15, p.z+Math.cos(a+0.9)*r, 0.85, 0.13);
        }
      }
    }

    // FASE DE FORMAÇÃO / CONCENTRAÇÃO (Reforçado e Ultimate) — manifestação 3D própria de cada elemento!
    if(ativo && ((tipoAtq===3 && pr<0.65) || (ult && pr<0.5))){
      const prog = tipoAtq===3 ? pr/0.65 : pr/0.5;
      const usaRuna = (ch==='nenhum' || ch==='gelo' || ch==='raio');
      vfxCargaAnel.visible = usaRuna;
      if(usaRuna){
        vfxCargaAnel.position.set(p.x, 0.04, p.z);
        vfxCargaAnel.rotation.z += dt*(ult?4.5:2.8);
        vfxCargaAnel.material.map = ch==='gelo' ? TEX_GEADA : TEX_ANEL_RUNA;
        vfxCargaAnel.material.color.setHex(pal.primaria);
        vfxCargaAnel.material.opacity = 0.25 + prog*0.58;
        vfxCargaAnel.scale.setScalar(ult ? (1.2 + prog*2.6) : (0.9 + prog*1.1));
      }

      // Efeitos 3D periódicos de concentração de energia
      _espCargaT -= dt;
      if(_espCargaT <= 0){
        _espCargaT = ult ? 0.12 : 0.16;
        if(ch==='ar' && typeof vfxFitaVento==='function'){
          vfxFitaVento(p.x, 0.35+p.y+prog*0.65, p.z, ult?3.1:2.2, 0.65, 1.1, (nv===3?18:13), 0.28, (Math.random()-0.5)*0.18, (Math.random()-0.5)*0.18, nv===3?0x6cffdf:0xffffff, true);
        } else if(ch==='agua' && typeof vfxFitaVento==='function'){
          vfxFitaVento(p.x, 0.28+p.y+prog*0.55, p.z, ult?2.8:1.9, 0.6, 0.9, -12, 0.30, 0, 0, nv===3?0x26b4ff:0x9ce2ff, true);
        } else if(ch==='fogo' && typeof vfxChama3D==='function'){
          const a = Math.random()*6.283, r = Math.max(0.45, (1-prog)*1.8 + 0.35);
          vfxChama3D(p.x+Math.cos(a)*r, 0.05+p.y, p.z+Math.sin(a)*r, -Math.cos(a)*1.4, 1.1, -Math.sin(a)*1.4, 0.28+prog*0.18, 0.45+prog*0.25, 0.4, 0.9+prog*0.7, 0.28, 0.9+nv*0.12);
          if(prog > 0.35 && typeof vfxAnelTermico==='function' && Math.random()<0.4) vfxAnelTermico(p.x, p.z, 1.8*(1-prog*0.4), 0.55, 0.35);
        } else if(ch==='terra'){
          if(typeof vfxRachadura==='function' && prog > 0.2 && Math.random()<0.35) vfxRachadura(p.x, p.z, ult?2.4:1.6, 1.4);
          if(Math.random()<0.55) sacudirCamera(0.03 + prog*(ult?0.06:0.03), 0.08);
        }
      }

      // partículas convergindo com identidade elemental
      const ang = Math.random()*6.283, r = 1.9 + Math.random()*1.3;
      const ox = p.x + Math.cos(ang)*r, oy = 0.45+p.y+Math.random()*1.6, oz = p.z + Math.sin(ang)*r;
      if(ch==='agua') vfxGota(ox,oy,oz, (p.x-ox)*3.8, (1.2+p.y-oy)*3.8, (p.z-oz)*3.8, 0x8de2ff, 0.26, 0.18, 0, false);
      else if(ch==='terra') vfxEstilha(ox,oy,oz, (p.x-ox)*3.2, (1.1+p.y-oy)*3.2, (p.z-oz)*3.2, 0x8d6840, 0x000000, 0.28, 0.36+nv*0.06, 0, false, 'rocha');
      else if(ch==='fogo'||ch==='lava') vfxOrbe(ox,oy,oz, (p.x-ox)*3.6, (1.2+p.y-oy)*3.6, (p.z-oz)*3.6, ch==='lava'?0xff5212:0xffb84d, 0.24, 0.20, 0.04, 0, 1.0, 0, 2.0);
      else if(ch==='gelo') vfxCristal(ox,oy,oz, (p.x-ox)*3.4, (1.2+p.y-oy)*3.4, (p.z-oz)*3.4, 0xcff5ff, 0.28, 0.18, 0);
      else if(ch==='raio') vfxRisco(ox,oy,oz, (p.x-ox)*5.5, (1.2+p.y-oy)*5.5, (p.z-oz)*5.5, 0xc8e4ff, 0.14, 0.7, 0.85, 0, 1);
      else if(ch==='ar') vfxRisco(ox,oy,oz, (p.x-ox)*5.8, (1.2+p.y-oy)*5.8, (p.z-oz)*5.8, 0xffffff, 0.18, 0.5, 1.2, 0, 1);
      else vfxOrbe(ox,oy,oz, (p.x-ox)*3.4, (1.4+p.y-oy)*3.4, (p.z-oz)*3.4, pal.primaria, 0.26, 0.26, 0.04, 0, 0.5, 0);
    } else vfxCargaAnel.visible = false;

    // Disparo do impacto no chão do Reforçado
    if(ativo && tipoAtq===3 && pr>=0.65 && !_espMarca){
      _espMarca = true; _espTipo = 3; _espCh = ch; _espT = _espMax = 0.62;
      _espPos.set(p.x+Math.sin(th)*1.8, 0, p.z+Math.cos(th)*1.8);
      _espK = ESP_VFX.reforcado;
      if(typeof dispararSetpieceReforcado==='function') dispararSetpieceReforcado(ch, _espPos.x, _espPos.z, Math.sin(th), Math.cos(th));
      vfxRajada(_espPos.x, 0.45, _espPos.z, pal, 18+nv*6, 6.8*_espK, Math.sin(th), Math.cos(th));
      pulsoLuzImpacto(_espPos.x, 1.6, _espPos.z, pal.luz, ch==='terra'?2.6:(ch==='raio'?8.5:5.5+nv*0.8), 16, ch==='raio'?0.22:0.42);
      sacudirCamera((ch==='terra'||ch==='lava'?0.20:0.12)*(1+(nv-1)*0.22), 0.24);
    }
    // Disparo da explosão da Ultimate
    if(ativo && ult && pr>=0.5 && !_espMarca){
      _espMarca = true; _espTipo = 4; _espCh = ch; _espT = _espMax = 0.85;
      _espPos.set(p.x, 0, p.z);
      _espK = ESP_VFX.ultimate;
      if(typeof dispararSetpieceUlt==='function') dispararSetpieceUlt(ch, p.x, p.z);
      vfxRajada(p.x, 0.8, p.z, pal, 28+nv*8, 9.2*_espK);
      pulsoLuzImpacto(p.x, 2.4, p.z, pal.luz, ch==='terra'?3.6:(ch==='raio'?10.5:7.5+nv*1.1), 22, ch==='raio'?0.30:0.60);
      pulsoVinheta(pal.css, 0.24+nv*0.04, 0.38);
      sacudirCamera((ch==='terra'||ch==='lava'?0.30:0.22)*(1+(nv-1)*0.2), 0.36);
    }
    if(!ativo) _espMarca = false;
  }

  // Animação da coluna / núcleo interno / anel / runa de Reforçado e Ult
  if(_espT > 0){
    _espT = Math.max(0, _espT - dt);
    const k = 1 - _espT/_espMax;
    const inv = Math.pow(1-k, 1.35);
    const ease = 1 - Math.pow(1-k, 3);
    const colMat = MAT_COLUNA_ELEM[_espCh];
    const palE = VFX_PALETA[_espCh];
    // Para Água, Terra, Fogo, Ar e Gelo priorizamos nossos setpieces 3D volumétricos!
    const usaColuna = (_espCh==='lava' || _espCh==='raio' || _espCh==='nenhum');
    const usaRuna   = (_espCh==='nenhum' || _espCh==='raio');

    if(_espTipo===3){
      vfxPilarUlt.visible = vfxPilarUltNuc.visible = false;
      vfxPilarCol.visible = vfxPilarColNuc.visible = usaColuna;
      if(usaColuna){
        vfxPilarCol.material = colMat;
        vfxPilarColNuc.material = colMat;
        colMat.uniforms.uProg.value = k;
        colMat.uniforms.uOpacity.value = Math.min(1, k*5.0) * 0.90;
        vfxPilarCol.position.set(_espPos.x, 1.85+k*0.5, _espPos.z);
        vfxPilarCol.scale.set(0.85+ease*0.85, 0.7+ease*0.65, 0.85+ease*0.85);
        vfxPilarColNuc.position.set(_espPos.x, 1.75+k*0.5, _espPos.z);
        vfxPilarColNuc.rotation.y -= dt*4.5;
        vfxPilarColNuc.scale.set(0.6+ease*0.5, 0.75+ease*0.7, 0.6+ease*0.5);
      }
      vfxAnelSolo.visible = (_espCh==='ar' || _espCh==='raio' || _espCh==='nenhum');
      if(vfxAnelSolo.visible){
        vfxAnelSolo.position.set(_espPos.x, 0.05, _espPos.z);
        vfxAnelSolo.scale.setScalar((0.55+ease*4.2)*_espK);
        vfxAnelSolo.material.color.setHex(palE.faisca); vfxAnelSolo.material.opacity = inv*0.75;
      }
      vfxRunaSolo.visible = usaRuna;
      if(usaRuna){
        vfxRunaSolo.position.set(_espPos.x, 0.04, _espPos.z);
        vfxRunaSolo.rotation.z = k*1.6;
        vfxRunaSolo.scale.setScalar((0.8+ease*2.8)*_espK);
        vfxRunaSolo.material.color.setHex(palE.primaria); vfxRunaSolo.material.opacity = inv*0.7;
      }
    } else {
      vfxPilarCol.visible = vfxPilarColNuc.visible = false;
      vfxPilarUlt.visible = vfxPilarUltNuc.visible = (_espCh==='lava' || _espCh==='raio' || _espCh==='nenhum');
      if(vfxPilarUlt.visible){
        vfxPilarUlt.material = colMat;
        vfxPilarUltNuc.material = colMat;
        colMat.uniforms.uProg.value = k;
        colMat.uniforms.uOpacity.value = Math.min(1, k*6.0) * (_espCh==='raio'?0.95:0.86);
        vfxPilarUlt.position.set(_espPos.x, 5.6, _espPos.z);
        vfxPilarUlt.scale.set(0.85+ease*1.55, 1, 0.85+ease*1.55);
        vfxPilarUltNuc.position.set(_espPos.x, 5.4, _espPos.z);
        vfxPilarUltNuc.rotation.y -= dt*5.5;
        vfxPilarUltNuc.scale.set(0.6+ease*0.85, 1.0, 0.6+ease*0.85);
      }
      vfxAnelSolo.visible = (_espCh==='ar' || _espCh==='raio' || _espCh==='nenhum');
      if(vfxAnelSolo.visible){
        vfxAnelSolo.position.set(_espPos.x, 0.06, _espPos.z);
        vfxAnelSolo.scale.setScalar((1.0+ease*7.5)*_espK);
        vfxAnelSolo.material.color.setHex(palE.nucleo); vfxAnelSolo.material.opacity = inv*0.8;
      }
      vfxRunaSolo.visible = usaRuna;
      if(usaRuna){
        vfxRunaSolo.position.set(_espPos.x, 0.05, _espPos.z);
        vfxRunaSolo.rotation.z = -k*2.4;
        vfxRunaSolo.scale.setScalar((1.2+ease*5.8)*_espK);
        vfxRunaSolo.material.color.setHex(palE.primaria); vfxRunaSolo.material.opacity = inv*0.76;
      }
    }
    if(_espT===0){
      vfxPilarCol.visible=vfxPilarUlt.visible=vfxPilarColNuc.visible=vfxPilarUltNuc.visible=vfxAnelSolo.visible=vfxRunaSolo.visible=false;
    }
  }
}

// ===== 4) Feixe do cajado elemental (Shader animado + partículas e impacto próprios!) =====
const feixeGrupo = new THREE.Group(); feixeGrupo.visible=false; cena.add(feixeGrupo);
const geoFeixe = new THREE.CylinderGeometry(0.5, 0.5, 1, 18, 12, true); geoFeixe.rotateX(Math.PI/2);
const fxBeam = new THREE.Mesh(geoFeixe, MAT_FEIXE_ELEM.nenhum);
const fxNuc  = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 10, 1, true).rotateX(Math.PI/2),
  new THREE.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:0, blending:THREE.AdditiveBlending, depthWrite:false, fog:false}));
feixeGrupo.add(fxBeam, fxNuc);

const fxMuzzle = new THREE.Mesh(new THREE.PlaneGeometry(1,1), new THREE.MeshBasicMaterial({
  map:TEX_BRILHO, color:0xffffff, transparent:true, opacity:0,
  blending:THREE.AdditiveBlending, depthWrite:false, fog:false
})); fxMuzzle.visible=false; cena.add(fxMuzzle);
const fxMuzzleAnel = new THREE.Mesh(new THREE.RingGeometry(0.65,0.9,28), matAdSimples()); fxMuzzleAnel.visible=false; cena.add(fxMuzzleAnel);
const fxAneisFeixe = [];
for(let i=0;i<4;i++){
  const r = new THREE.Mesh(new THREE.RingGeometry(0.68,0.88,24), matAdSimples());
  r.visible=false; cena.add(r); fxAneisFeixe.push(r);
}
const fxPontaImp = new THREE.Mesh(new THREE.PlaneGeometry(1,1), new THREE.MeshBasicMaterial({
  map:TEX_BRILHO, color:0xffffff, transparent:true, opacity:0,
  blending:THREE.AdditiveBlending, depthWrite:false, fog:false
})); fxPontaImp.visible=false; cena.add(fxPontaImp);

let _feixeBoltT = 0, _feixePartT = 0, _feixeRochaT = 0;
function atualizarFeixeVisual(dt){
  if(!(tAtq>0 && linhaAtq && armaEq==='cajado')){
    feixeGrupo.visible = fxMuzzle.visible = fxMuzzleAnel.visible = fxPontaImp.visible = false;
    for(const r of fxAneisFeixe) r.visible = false;
    return;
  }
  const t = 1 - tAtq/durAtq;
  const ch = vfxChaveAtual();
  const pal = VFX_PALETA[ch];
  const matF = MAT_FEIXE_ELEM[ch];

  // Pré-carga no cajado antes do feixe sair
  if(t < iniAtq-0.06){
    feixeGrupo.visible = fxPontaImp.visible = false;
    for(const r of fxAneisFeixe) r.visible = false;
    const ck = Math.min(1, t/Math.max(0.01, iniAtq-0.06));
    fxMuzzle.visible = (ch!=='terra');
    fxMuzzle.position.copy(tiroO); fxMuzzle.quaternion.copy(camera.quaternion);
    fxMuzzle.scale.setScalar(0.55 + ck*1.15 + 0.12*Math.sin(performance.now()/35));
    fxMuzzle.material.color.setHex(pal.primaria); fxMuzzle.material.opacity = 0.4 + ck*0.5;
    fxMuzzleAnel.visible = (ch==='ar' || ch==='raio' || ch==='gelo' || ch==='nenhum');
    fxMuzzleAnel.position.copy(tiroO); fxMuzzleAnel.quaternion.setFromUnitVectors(_z, tiroD);
    fxMuzzleAnel.scale.setScalar(1.3 - ck*0.7);
    fxMuzzleAnel.material.color.setHex(pal.nucleo); fxMuzzleAnel.material.opacity = ck*0.8;
    if(ch!=='terra') pulsoLuzAtaque(tiroO.x, tiroO.y, tiroO.z, pal.luz, 1.4+ck*2.4, 9, 0.08);
    return;
  }
  if(t > fimAtq+0.12){
    feixeGrupo.visible = fxMuzzle.visible = fxMuzzleAnel.visible = fxPontaImp.visible = false;
    for(const r of fxAneisFeixe) r.visible = false;
    return;
  }
  const a = Math.min(1, Math.max(0, (t-(iniAtq-0.06))/(fimAtq-iniAtq+0.18)));
  const fade = Math.pow(Math.sin(a*Math.PI), 0.7);
  const w = larguraAtq * (0.85 + 0.14*Math.sin(performance.now()/28));
  const len = Math.max(0.8, alcAtq - 0.8);

  feixeGrupo.visible = true;
  feixeGrupo.position.set(tiroO.x+tiroD.x*len/2, tiroO.y+tiroD.y*len/2, tiroO.z+tiroD.z*len/2);
  feixeGrupo.quaternion.setFromUnitVectors(_z, tiroD);

  fxBeam.material = matF;
  matF.uniforms.uLen.value = len;
  matF.uniforms.uOpacity.value = fade * 0.96;
  const escFeixe = (ch==='terra' ? w*1.05 : (ch==='ar' ? w*1.25 : w*1.12));
  fxBeam.scale.set(escFeixe, escFeixe, len);

  fxNuc.visible = (ch!=='terra' && ch!=='ar' && ch!=='lava');
  if(fxNuc.visible){
    fxNuc.scale.set(w*0.26, w*0.26, len);
    fxNuc.material.color.setHex(pal.nucleo);
    fxNuc.material.opacity = fade * (ch==='raio'?0.72:0.55);
  }

  // Muzzle flare
  fxMuzzle.visible = (ch!=='terra');
  fxMuzzle.position.copy(tiroO); fxMuzzle.quaternion.copy(camera.quaternion);
  fxMuzzle.scale.setScalar((1.0 + w*1.1)*fade + 0.2);
  fxMuzzle.material.color.setHex(pal.nucleo); fxMuzzle.material.opacity = fade*0.85;
  fxMuzzleAnel.visible = (ch==='ar' || ch==='agua' || ch==='raio' || ch==='nenhum');
  fxMuzzleAnel.position.copy(tiroO); fxMuzzleAnel.quaternion.setFromUnitVectors(_z, tiroD);
  fxMuzzleAnel.scale.setScalar(w*(1.0 + a*1.4));
  fxMuzzleAnel.material.color.setHex(pal.primaria); fxMuzzleAnel.material.opacity = fade*0.82;

  // Ponta final brilhante
  fxPontaImp.visible = (ch!=='terra');
  fxPontaImp.position.set(tiroO.x+tiroD.x*len, tiroO.y+tiroD.y*len, tiroO.z+tiroD.z*len);
  fxPontaImp.quaternion.copy(camera.quaternion);
  fxPontaImp.scale.setScalar((1.2 + w*1.2)*fade);
  fxPontaImp.material.color.setHex(pal.primaria); fxPontaImp.material.opacity = fade*0.82;

  // Anéis viajantes (apenas Ar, Água, Raio e Nenhum — Terra/Fogo/Lava ficam mais orgânicos sem anéis neon!)
  const usaAneis = (ch==='ar' || ch==='agua' || ch==='raio' || ch==='nenhum');
  for(let i=0;i<fxAneisFeixe.length;i++){
    const r = fxAneisFeixe[i]; r.visible = usaAneis;
    if(!usaAneis) continue;
    const u = ((a*2.6 + i/fxAneisFeixe.length) % 1);
    const s = u*len;
    r.position.set(tiroO.x+tiroD.x*s, tiroO.y+tiroD.y*s, tiroO.z+tiroD.z*s);
    r.quaternion.setFromUnitVectors(_z, tiroD);
    r.scale.setScalar(w*(0.68 + 0.52*Math.sin(u*Math.PI)));
    r.material.color.setHex(i%2===0?pal.nucleo:pal.primaria);
    r.material.opacity = fade * Math.sin(u*Math.PI) * (ch==='ar'?0.72:0.62);
  }

  const dl = Math.min(len, 4.5);
  if(ch!=='terra') pulsoLuzAtaque(tiroO.x+tiroD.x*dl, tiroO.y+tiroD.y*dl, tiroO.z+tiroD.z*dl, pal.luz, (tipoAtq===4?5.5:3.2)*fade, 14, 0.12);

  // Partículas e setpieces elementais ao longo do feixe
  if(dt>0){
    _feixePartT -= dt;
    if(_feixePartT <= 0){
      _feixePartT = 0.032;
      const s = 0.6 + Math.random()*len;
      const bx = tiroO.x+tiroD.x*s, by = tiroO.y+tiroD.y*s, bz = tiroO.z+tiroD.z*s;
      if(ch==='agua'){
        vfxGota(bx,by,bz, tiroD.x*4+(Math.random()-0.5)*3, 1.5+Math.random()*2.5, tiroD.z*4+(Math.random()-0.5)*3, Math.random()<0.4?0xeefbff:0x32b8ff, 0.36, 0.22+w*0.1, 14, false);
      } else if(ch==='fogo'){
        if(typeof vfxChama3D==='function' && Math.random()<0.55){
          vfxChama3D(bx, Math.max(0.15,by-0.35), bz, tiroD.x*2.6, 0.9+Math.random()*1.2, tiroD.z*2.6, 0.34+w*0.18, 0.65+w*0.22, 0.42, 1.15+w*0.35, 0.36, 1.05);
        } else {
          vfxChama(bx,by,bz, tiroD.x*3+(Math.random()-0.5)*1.5, 1.6+Math.random()*2.2, tiroD.z*3+(Math.random()-0.5)*1.5, Math.random()<0.35?0xffe885:0xff6a14, 0.32, 0.38+w*0.2, 0.9+w*0.2, 1.5);
        }
        if(Math.random()<0.32 && typeof vfxFumaca3D==='function') vfxFumaca3D(bx,by+0.3,bz, (Math.random()-0.5)*0.9, 1.5, (Math.random()-0.5)*0.9, 0x2c201d, 0.28, 0.95, 0.62, 0.44, 0.85);
      } else if(ch==='lava'){
        vfxGota(bx,by,bz, tiroD.x*2+(Math.random()-0.5)*2, 0.6+Math.random()*1.8, tiroD.z*2+(Math.random()-0.5)*2, Math.random()<0.35?0xffe066:0xff4410, 0.45, 0.22+w*0.1, 20, true);
        if(Math.random()<0.4) vfxFumaca(bx,by+0.2,bz, (Math.random()-0.5)*1.0, 1.4, (Math.random()-0.5)*1.0, 0x261c1a, 0.58, 0.3, 1.1, 0.44, -1.0, 1.8);
      } else if(ch==='gelo'){
        vfxCristal(bx,by,bz, tiroD.x*3+(Math.random()-0.5)*2.5, 0.8+Math.random()*1.6, tiroD.z*3+(Math.random()-0.5)*2.5, Math.random()<0.45?0xffffff:0x8be6ff, 0.38, 0.20, 10);
        if(Math.random()<0.35) vfxFumaca(bx,by,bz, (Math.random()-0.5)*1.0, -0.5, (Math.random()-0.5)*1.0, 0xd8f5ff, 0.5, 0.28, 0.95, 0.28, 1.0, 2);
      } else if(ch==='terra'){
        vfxEstilha(bx, Math.max(0.3, by*0.8), bz, tiroD.x*3+(Math.random()-0.5)*2.5, 1.5+Math.random()*2.5, tiroD.z*3+(Math.random()-0.5)*2.5, 0x7e5b38, 0x000000, 0.5, 0.65, 20, true, 'rocha');
        vfxFumaca(bx, 0.3, bz, (Math.random()-0.5)*1.6, 0.8, (Math.random()-0.5)*1.6, 0x9c8266, 0.55, 0.4, 1.35, 0.5, 0.0, 2.4);
      } else if(ch==='ar'){
        vfxRisco(bx,by,bz, tiroD.x*11+(Math.random()-0.5)*3, (Math.random()-0.5)*2, tiroD.z*11+(Math.random()-0.5)*3, Math.random()<0.5?0xffffff:0x9ff5e8, 0.2, 0.6, 1.4, 0, 2.2);
        if(Math.random()<0.28 && typeof vfxFitaVento==='function'){
          vfxFitaVento(bx, by, bz, w*0.55, w*1.8, 0.3, 18, 0.22, Math.PI/2, Math.atan2(tiroD.x,tiroD.z), 0xffffff, false);
        }
      } else {
        vfxRisco(bx,by,bz, tiroD.x*8+(Math.random()-0.5)*3, tiroD.y*8+(Math.random()-0.5)*3, tiroD.z*8+(Math.random()-0.5)*3, pal.faisca, 0.18, 0.7, 0.9, 0, 2);
      }
    }
    // Terra faz rochas saltarem ao longo da linha do feixe!
    if(ch==='terra'){
      _feixeRochaT -= dt;
      if(_feixeRochaT <= 0){
        _feixeRochaT = 0.085;
        const s = 1.0 + a*len;
        const rx = tiroO.x+tiroD.x*s, rz = tiroO.z+tiroD.z*s;
        if(typeof vfxRochaEmergir==='function') vfxRochaEmergir(rx, rz, 0.65+w*0.25, 0.95+w*0.45, 0.65, tiroD.z*0.28, -tiroD.x*0.28, Math.random()*3, 0, 0.72, false);
      }
    }
    // Raio desenha arcos elétricos reais serpenteando ao longo do feixe!
    if(raioOn){
      _feixeBoltT -= dt;
      if(_feixeBoltT<=0){
        _feixeBoltT = 0.045;
        const s0 = Math.random()*Math.max(0.5, len-2), s1 = Math.min(len, s0+2.8);
        relampago(tiroO.x+tiroD.x*s0, tiroO.y+tiroD.y*s0, tiroO.z+tiroD.z*s0,
                  tiroO.x+tiroD.x*s1+(Math.random()-0.5)*1.0, tiroO.y+tiroD.y*s1+(Math.random()-0.5)*1.0, tiroO.z+tiroD.z*s1+(Math.random()-0.5)*1.0, 1.05, 0.14);
      }
    }
  }
}
