"""Teste automático: carrega o jogo, ataca com cada arma e cada elemento e confere se há erros.
Requisitos: pip install playwright && playwright install chromium
Uso: python tests/teste_combate.py
"""
import pathlib
from playwright.sync_api import sync_playwright

URL = (pathlib.Path(__file__).resolve().parent.parent / "index.html").as_uri()
COMBOS = [("sem", [None, None]), ("agua", ["agua", None]), ("terra", ["terra", None]), ("fogo", ["fogo", None]),
          ("ar", ["ar", None]), ("gelo", ["agua", "terra"]), ("lava", ["terra", "fogo"]), ("raio", ["fogo", "ar"])]

with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    pg = b.new_page(viewport={"width": 900, "height": 500})
    erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.goto(URL); pg.wait_for_timeout(1200)
    for nome, runas in COMBOS:
        pg.evaluate("(r)=>{ runasElem[0]=r[0]; runasElem[1]=r[1]; recalcular(); }", runas)
        linha = []
        for arma in ["espada", "cajado", "arco"]:
            dano = pg.evaluate("""async(a)=>{ armaEq=a; aplicarArma(); tAtq=0; cdAtq=0; hpB=MAXB; congT=0; degeloT=0; burnT=0;
                heroi.position.set(0,0,0); heroi.rotation.y=0; boneco.position.set(0,0,2.2); tB=99; estB='espera';
                atacar(); await new Promise(r=>setTimeout(r,durAtq*1000+250)); return MAXB-hpB; }""", arma)
            linha.append((arma, dano))
        print(nome, linha)
        assert all(d > 0 for _, d in linha), f"sem dano em {nome}"
    assert not erros, erros
    print("OK: sem erros de JavaScript")
    b.close()
