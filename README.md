# Bola das 32 bandeiras

Estudo de design de uma bola de futebol com tema de Copa: 32 gomos, um país em cada um. São 9 conceitos em 3D para girar no navegador.

| Cometa | Sabores do Mundo | Colcha do Mundo |
|---|---|---|
| ![Cometa](img/cometa-perola.webp) | ![Sabores do Mundo](img/sabores.webp) | ![Colcha do Mundo](img/colcha.webp) |

## Conceitos

- **Sabores do Mundo**: uma comida típica por país.
- **Volta ao Mundo**: um símbolo de cada país sobre a bandeira.
- **Colcha do Mundo**: os símbolos bordados, com gomos que se encaixam.
- **Cometa**: cada bandeira deixa um rastro nas suas cores. Cinco fundos: Pérola, Céu, Gramado, Pôr do sol e Candy.
- **Nanquim**: preto e branco, em que cada tipo de traço representa uma cor.
- **Bola Tabela**: clique num país eliminado e o gomo perde a cor, até sobrar a campeã.
- **Vitral**: bandeiras em cacos de vidro colorido.
- **Feito à Mão**: bordado, mosaico, xilogravura e tecelagem.
- **Costura Viva**: as bandeiras atravessam a costura e entram na vizinha.

## Como rodar

O navegador não carrega as estampas com o arquivo aberto direto do disco, então use um servidor local:

```bash
python -m http.server 8000
```

Depois abra <http://localhost:8000>. A página busca o [Three.js](https://threejs.org) 0.159 e a fonte Rubik pela internet.

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | A página: cena 3D, controles e textos |
| `bola.js` | Geometria dos 32 gomos, lista de países e a posição de cada um |
| `tex/` | Estampas (4096 x 4096) e mapas de relevo |
| `img/` | Miniaturas |
| `gerador/` | Código que desenha as estampas |

Para refazer uma estampa: `python gerador/gerar.py cometa-ceu`.

## Observações

- Os 32 países são um exemplo, não a lista oficial de uma Copa.
- As bandeiras foram adaptadas ao formato do gomo e não seguem as proporções oficiais.
- Projeto independente, sem vínculo com a FIFA ou com fabricantes de bolas.
- Alguns símbolos, como o Cristo Redentor e a Ópera de Sydney, podem exigir autorização para uso comercial.
