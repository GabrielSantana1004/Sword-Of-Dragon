// js/mapas/arena-treino.js
// Mapa atual: arena de treino (chão, grade, pilares). Modelo para novos mapas.

MAPAS['arena-treino'] = {
  nome: 'Área de treino',
  limite: 24,
  respawn: [0,0,6],
  construir(grupo){
    // Chão de pedra/musgo mais escuro para destacar o brilho dos efeitos elementais
    peca(new THREE.BoxGeometry(50,1,50),0x37433b,0,-0.5,0,grupo);
    const grade = new THREE.GridHelper(50,25,0x28322c,0x435147);
    grade.position.y = 0.004; grupo.add(grade);
    // Anéis concêntricos de arena de treino (referência visual de alcance e identidade)
    for(const [r0,r1,cor,op] of [[2.5,2.62,0x8ea69a,0.22],[6.0,6.15,0xc8b27c,0.24],[12.0,12.18,0x8ea69a,0.14]]){
      const anel = new THREE.Mesh(
        new THREE.RingGeometry(r0,r1,64),
        new THREE.MeshBasicMaterial({color:cor,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false})
      );
      anel.rotation.x = -Math.PI/2; anel.position.y = 0.008; grupo.add(anel);
    }
    // Pilares de pedra com capitel e tochas/lanternas quentes nos cantos internos
    const matChama = new THREE.MeshBasicMaterial({color:0xffb85c,fog:false});
    const matBrasa = new THREE.MeshBasicMaterial({color:0xffd89c,transparent:true,opacity:0.45,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
    for(let i=-24;i<=24;i+=8) for(const [x,z] of [[i,-24],[i,24],[-24,i],[24,i]]){
      marcar({tipo:'obstaculo',x,z,l:1.25,p:1.25});
      peca(new THREE.BoxGeometry(1.15,0.4,1.15),0x6b6760,x,0.2,z,grupo);
      peca(new THREE.BoxGeometry(0.95,2.8,0.95),0x8f887d,x,1.6,z,grupo);
      peca(new THREE.BoxGeometry(1.25,0.28,1.25),0xa69e91,x,3.1,z,grupo);
      if(Math.abs(x)===24 && Math.abs(z)===24){
        const chama = new THREE.Mesh(new THREE.OctahedronGeometry(0.28,0),matChama);
        chama.position.set(x,3.62,z); grupo.add(chama);
        const halo = new THREE.Mesh(new THREE.SphereGeometry(0.65,10,8),matBrasa);
        halo.position.set(x,3.62,z); grupo.add(halo);
      }
    }
    // corredor de escalada: duas paredes de frente uma para a outra
    for(const x of [7,12]){
      const w={x,z:8,l:1,p:5,h:9};
      paredes.push(w); marcar({tipo:'construcao',x:w.x,z:w.z,l:w.l,p:w.p});
      peca(new THREE.BoxGeometry(w.l,w.h,w.p),0x7d776d,w.x,w.h/2,w.z,grupo);
      for(let y=1;y<w.h;y+=1.5) peca(new THREE.BoxGeometry(w.l+0.06,0.12,w.p+0.06),0x5a5752,w.x,y,w.z,grupo);
    }
    // 4 lanternas baixas nos cantos do círculo médio com luz ambiente quente
    for(const [x,z] of [[-12,-12],[12,-12],[-12,12],[12,12]]){
      marcar({tipo:'obstaculo',x,z,r:0.45,cor:'#ffb85c'});
      peca(new THREE.BoxGeometry(0.45,1.2,0.45),0x5a5752,x,0.6,z,grupo);
      const orbe = new THREE.Mesh(new THREE.OctahedronGeometry(0.2,0),matChama);
      orbe.position.set(x,1.42,z); grupo.add(orbe);
      const l = new THREE.PointLight(0xffaa55,0.75,11,1.8);
      l.position.set(x,1.8,z); grupo.add(l);
    }
  }
};
