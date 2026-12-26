// js/mapas/campo-aberto.js
// Área de testes semiaberta (200 x 200 m) com 30 inimigos em 6 acampamentos.
// O cenário é dividido em blocos de 25 m: cada bloco é uma malha só (um desenho na placa de vídeo)
// e os blocos além da neblina ficam escondidos. É a base para juntar áreas maiores depois.

const BLOCO_M=25, ACAMPAMENTOS=[[-4,-30],[42,-12],[-48,8],[18,52],[-40,-62],[58,-60]];

MAPAS['campo-aberto']={
  nome:'Campo aberto',
  limite:100,
  respawn:[0,0,6],
  ceu:0x3a4a6a, neblina:[30,70], alcanceCamera:90, alcanceVisao:72,
  blocos:[],
  construir(grupo){
    let semente=7; const rnd=()=>(semente=(semente*16807)%2147483647)/2147483647;   // mesmo mapa toda vez
    const trilha=(x,z)=>{ let d=1e9;
      const pts=[[0,6],...ACAMPAMENTOS];
      for(const [a,b] of [[0,1],[1,2],[1,3],[2,4],[1,5],[5,6]]){
        const [x0,z0]=pts[a],[x1,z1]=pts[b],vx=x1-x0,vz=z1-z0, t=Math.max(0,Math.min(1,((x-x0)*vx+(z-z0)*vz)/(vx*vx+vz*vz)));
        d=Math.min(d,Math.hypot(x-x0-vx*t,z-z0-vz*t));
      } return d; };
    const livre=(x,z,folga)=>trilha(x,z)>2.2+folga && Math.hypot(x,z-6)>9+folga && ACAMPAMENTOS.every(([a,b])=>Math.hypot(x-a,z-b)>10+folga);

    // chão: um plano com cores por vértice (grama e trilhas de terra)
    const chao=new THREE.PlaneGeometry(230,230,115,115); chao.rotateX(-Math.PI/2);
    const pos=chao.attributes.position, cores=[], cG=new THREE.Color(0x3f5a3a), cG2=new THREE.Color(0x4c6840), cT=new THREE.Color(0x776349);
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i), z=pos.getZ(i), d=trilha(x,z);
      const c=cG.clone().lerp(cG2,0.5+0.5*Math.sin(x*0.13+Math.sin(z*0.09)*2)*Math.cos(z*0.11));
      if(d<2.6) c.lerp(cT,Math.min(1,(2.6-d)/1.2));
      c.multiplyScalar(0.94+rnd()*0.12); cores.push(c.r,c.g,c.b);
    }
    chao.setAttribute('color',new THREE.Float32BufferAttribute(cores,3));
    const matMapa=new THREE.MeshLambertMaterial({vertexColors:true});
    grupo.add(new THREE.Mesh(chao,matMapa));

    const pecas={};   // chave do bloco -> lista de formas
    const por=(x,z,geo,hex,px,py,pz,ry)=>{
      const k=Math.floor(x/BLOCO_M)+','+Math.floor(z/BLOCO_M);
      (pecas[k]||(pecas[k]=[])).push({geo,c:new THREE.Color(hex).multiplyScalar(0.9+rnd()*0.2),
        matriz:new THREE.Matrix4().makeRotationY(ry||0).setPosition(px,py,pz)});
    };
    const arvore3d=(x,z)=>{
      const e=0.8+rnd()*0.7, giro=rnd()*6.283;
      por(x,z,new THREE.CylinderGeometry(0.2*e,0.3*e,1.8*e,5,1,true),0x5a3f2a,x,0.9*e,z,giro);
      const folha=rnd()<0.5?0x2f5c3a:0x3a6b3c;
      for(const [r,h,y] of [[1.5,1.8,2.2],[1.15,1.6,3.1],[0.75,1.3,3.95]]) por(x,z,new THREE.ConeGeometry(r*e,h*e,6),folha,x,y*e,z,giro);
      obstaculo(x,z,0.3*e);
      marcar({tipo:'obstaculo',x,z,r:0.9*e,cor:'#24462c'});
    };
    // bosques
    for(let n=0,t=0;n<520 && t<6000;t++){
      const x=-96+rnd()*192, z=-96+rnd()*192;
      if(!livre(x,z,1) || Math.sin(x*0.07+1)*Math.cos(z*0.06)+rnd()*0.9<0.35) continue;
      arvore3d(x,z); n++;
    }
    // borda fechada de árvores
    for(let i=-99;i<=99;i+=4.5) for(const [x,z] of [[i,-101],[i,101],[-101,i],[101,i]]) arvore3d(x+rnd()*2-1,z+rnd()*2-1);
    // pedras pequenas e tufos de capim (sem colisão)
    for(let i=0;i<350;i++){ const x=-96+rnd()*192, z=-96+rnd()*192; if(trilha(x,z)<2) continue;
      const r=0.18+rnd()*0.35; por(x,z,new THREE.DodecahedronGeometry(r,0),0x807d76,x,r*0.5,z,rnd()*6); }
    for(let i=0;i<1100;i++){ const x=-96+rnd()*192, z=-96+rnd()*192; if(trilha(x,z)<2.4) continue;
      por(x,z,new THREE.ConeGeometry(0.14,0.3+rnd()*0.3,3),0x5f8a48,x,0.15,z,rnd()*6); }
    // rochedos grandes: colidem e dá para escalar
    for(let n=0,t=0;n<22 && t<2000;t++){
      const x=-85+rnd()*170, z=-85+rnd()*170; if(!livre(x,z,3)) continue;
      const w={x,z,l:2.5+rnd()*3,p:2.5+rnd()*3,h:2+rnd()*3.5}; paredes.push(w); n++;
      por(x,z,new THREE.BoxGeometry(w.l,w.h,w.p),0x77736c,x,w.h/2,z);
      por(x,z,new THREE.BoxGeometry(w.l+0.2,0.25,w.p+0.2),0x55704a,x,w.h-0.11,z);
      marcar({tipo:'construcao',x,z,l:w.l,p:w.p,cor:'#8d887f'});
    }
    // acampamentos: fogueira, troncos e estandartes
    for(const [x,z] of ACAMPAMENTOS){
      for(let i=0;i<6;i++){ const a=i/6*6.283; por(x,z,new THREE.DodecahedronGeometry(0.22,0),0x6d6a64,x+Math.cos(a)*0.7,0.15,z+Math.sin(a)*0.7,a); }
      const chama=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.9,5),new THREE.MeshBasicMaterial({color:0xff6a2a,fog:false})); chama.position.set(x,0.55,z); grupo.add(chama);
      for(const [dx,dz] of [[-6,-5],[6,-4],[0,7]]){
        por(x,z,new THREE.BoxGeometry(0.18,3,0.18),0x2a201c,x+dx,1.5,z+dz);
        por(x,z,new THREE.BoxGeometry(0.9,1.1,0.06),0x6e1620,x+dx+0.5,2.4,z+dz);
      }
      marcar({tipo:'construcao',x,z,r:1,cor:'#ff6a2a'});
    }
    this.blocos=[];
    for(const k in pecas){
      const [i,j]=k.split(',').map(Number), m=new THREE.Mesh(juntar(pecas[k]),matMapa);
      m.userData={cx:(i+0.5)*BLOCO_M, cz:(j+0.5)*BLOCO_M}; grupo.add(m); this.blocos.push(m);
    }
  },
  criarInimigos(){
    const lista=[];
    for(const [x,z] of ACAMPAMENTOS) for(let i=0;i<5;i++){ const a=i/5*6.283+x; lista.push(criarSombrio(x+Math.cos(a)*3.4,z+Math.sin(a)*3.4)); }
    return lista;
  },
  atualizar(){
    const p=camera.position, lim=this.neblina[1]+BLOCO_M*0.75;
    for(const m of this.blocos) m.visible=Math.hypot(m.userData.cx-p.x,m.userData.cz-p.z)<lim;
  }
};
