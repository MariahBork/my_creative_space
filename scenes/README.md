# scenes

Cada pasta e uma cena do My Creative Space, e cada cena e um punhado de PNGs
mais um `cena.json` que diz o que se move e o que responde ao clique.

**A lista completa de camadas de cada sala, com o que desenhar em cada arquivo,
esta em [docs/camadas.md](../docs/camadas.md).**

## Estrutura

    scenes/
      entrada/     capa (balsa)
      home/        um quarto com voce na mesa
      projects/    mesa de trabalho
      bookshelf/   estante
      gallery/     galeria com os tres quadros
      pub/         balcao
      cozy/        poltrona, vitrola e estante
      devlog/      mesa com lampada e caneca
      about/       prateleira com o CRT
      contact/     panda na janela
      notfound/    404, a definir

## O que o cena.json controla

- `tamanho`: [largura, altura] em pixels da cena. Todos os PNGs da pasta tem
  que ter exatamente esse tamanho.
- `camadas`: uma linha por PNG. `arquivo` e o nome do arquivo. `anim` escolhe
  o movimento: `balancar`, `idle`, `flutuar`, `tremular`, `pulsar`, `girar`,
  `subir` ou `descer`. `luz: true` faz a camada so aparecer quando a luz da
  cena esta acesa. `origem` e o [x, y] do eixo de giro quando a animacao e
  `girar`.
- `cliques`: cada ponto tem `id`, `acao`, `rotulo` e `area`. `area` e
  [x, y, largura, altura] em pixels da cena, medindo no seu PNG. Enquanto
  `area` for `null`, o ponto fica declarado mas nao recebe clique.

## Como exportar do iSprite

1. Desenhe no tamanho nativo e nao redimensione depois. 320x180 serve, ou
   640x360, desde que todas as camadas da mesma cena tenham o mesmo tamanho.
2. Exporte PNG. As camadas que nao sao o fundo precisam de fundo transparente.
3. Exporte cada camada na tela inteira, com a peca na posicao final, sem recortar.
4. Nao salve como JPEG e nao amplie com interpolacao suave: e isso que borra.
5. Sobe os arquivos para a pasta da cena no GitHub, com o nome exato que esta
   no `cena.json`. O bloco cinza que aparece hoje no lugar do PNG some sozinho
   assim que o arquivo chega.

## Adicionar uma cena nova

1. Crie a pasta em `scenes/` com os PNGs e um `cena.json`.
2. Na pagina, coloque `<section class="cena" data-cena="nome-da-pasta"></section>`
   e carregue `js/main.js` e `js/scene.js`.
