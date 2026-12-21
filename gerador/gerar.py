"""Gera as estampas da pasta tex/ a partir dos desenhos em JavaScript.

Uso:  pip install playwright && playwright install chromium
      python gerador/gerar.py                      # todas
      python gerador/gerar.py cometa-ceu nanquim   # só algumas
"""
import base64, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

AQUI = Path(__file__).resolve().parent
TEX = AQUI.parent / "tex"
ESTAMPAS = {
    'sabores':'url(sabores(),.9)',
    'colcha':'url(colcha(0),.82)',
    'colcha-relevo':'url(colcha(1),.45)',
    'vitral':'url(vitral(0),.86)',
    'vitral-relevo':'url(vitral(1),.7)',
    'nanquim':'url(nanquim(),.88)',
    'cometa-perola':'url(cometa("perola"),.88)',
    'cometa-ceu':'url(cometa("ceu"),.88)',
    'cometa-grama':'url(cometa("grama"),.88)',
    'cometa-sol':'url(cometa("sol"),.88)',
    'cometa-candy':'url(cometa("candy"),.88)',
    'mundo':'url(mundo(),.9)',
    'viva':'url(viva())',
    'mao':'url(mao(0),.82)',
    'mao-relevo':'url(mao(1),.7)',
    'tab-linha':'url(tabLinha(),.88)',
    'tab-cor':'url(tabCor(),.9)'
}

def main():
    nomes = sys.argv[1:] or list(ESTAMPAS)
    with sync_playwright() as p:
        nav = p.chromium.launch()
        for nome in nomes:
            pag = nav.new_page()
            pag.set_default_timeout(600000)
            pag.goto((AQUI / "gerar.html").as_uri())
            dados = pag.evaluate(ESTAMPAS[nome])
            (TEX / f"{nome}.webp").write_bytes(base64.b64decode(dados.split(",")[1]))
            print("ok", nome)
            pag.close()
        nav.close()

if __name__ == "__main__":
    main()
