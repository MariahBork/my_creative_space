# A visão: o portfólio como um jogo

Este arquivo é a referência do My Creative Space. Ele diz qual é a direção do projeto, quais regras mantêm a pixel art integrada ao site e em que ordem as coisas são construídas. Quando uma decisão nova contradisser algo aqui, este arquivo é atualizado junto.

## A ideia em uma frase

O site não tem uma cena dentro dele. O site é a cena.

Quem abre o portfólio vê uma única tela de 320 por 180 pixels, ampliada em escala inteira, e tudo que existe nela mora dentro dessa tela: o menu, os botões, os textos, a luz, os contatos e a troca de sala. Trocar de página é atravessar uma porta. O botão de entrar é uma placa na jangada. O menu é uma fileira de tabuletas penduradas na parede.

## Por que a versão anterior não servia

A primeira versão publicada era uma página comum com a cena dentro de uma caixa: cabeçalho em cima, menu em lista, rodapé embaixo, botões arredondados com brilho, e no meio da página um retângulo reservado para a arte. Por mais pixel art que entrasse ali, ela continuaria parecendo um quadro pendurado num site. A interface e a arte eram duas coisas separadas, cada uma com sua linguagem.

## As cinco regras

1. Uma tela só. Nada existe fora do palco. Sem cabeçalho, sem rodapé, sem barra de rolagem, sem texto solto na página. Sobras de tela ficam na cor de fundo, #141320.
2. Uma grade, uma paleta. Todo elemento ocupa coordenadas inteiras dentro de 320 por 180 pixels. Toda cor vem da paleta fechada do projeto. Cor nova só entra quando é acrescentada a esta lista.
3. A interface é objeto de cenário. O que seria menu é placa de madeira pendurada. O que seria botão é placa, ícone ou objeto aceso. O que seria campo de formulário é uma nota de papel na mesa. A fonte é a mesma em toda parte.
4. Nada de suavização. Escala sempre em múltiplos inteiros, `image-rendering: pixelated`, movimento em passos discretos (`steps`), transição em blocos, sem gradiente, sem sombra difusa, sem canto arredondado.
5. Tudo responde e tudo volta. Objeto clicável reage (levanta, clareia, balança, acende, solta um balãozinho) e todo clique que muda algo é reversível.

## A paleta fechada

| Uso | Cor |
|---|---|
| céu e água noturna | #1D1D3D, #2D3A5D |
| água | #24304F |
| estrela | #5DADE2 |
| luz | #F4C469, #F7E3A8 |
| madeira | #6B4F37, #4A382D, #8B6D4D |
| tampo e chão | #A47754 |
| parede | #B89C82 |
| terracota | #D99A6C |
| pato | #F7D12A |
| planta | #3D663B |
| almofada | #4B3860 |
| contorno | #241D1A |

## O que é arte e o que é código

Do iSprite vem o desenho: fundo da sala, objetos que se mexem ou se acendem, e a camada de luz. Do código vem o que precisa ser vivo e barato de mudar: escala do palco, partículas (vapor, poeira no ar, estrela cadente), tremor de luz, piscar de estrelas, transições, cursor e toda a interface (placas, textos, ícones de 12x12 pixels).

A divisão importa porque o código funciona sem arte nenhuma. Enquanto um PNG não existe, um bloco cinza com o nome do arquivo ocupa o lugar dele e a sala continua jogável. A arte substitui o bloco, e nada no código muda.

## A estrutura de uma sala

Cada sala é uma pasta em `scenes/` com os PNGs e um `cena.json`.

```json
{
  "id": "entrada",
  "tamanho": [320, 180],
  "camadas": [
    { "arquivo": "fundo.png", "alt": "céu, água e margem" },
    { "arquivo": "balsa.png", "anim": "balancar", "alt": "balsa com o pato e o panda" },
    { "arquivo": "luz.png", "luz": true, "anim": "pulsar", "alt": "clarão da vela" }
  ],
  "cliques": [
    { "id": "pato", "acao": "pato", "rotulo": "apertar o pato", "area": [196, 118, 22, 18] }
  ],
  "interface": [
    { "tipo": "placa", "texto": "entrar na sala", "destino": "home", "area": [128, 132, 64, 18] }
  ]
}
```

- `camadas`: os PNGs empilhados. `anim` aceita `balancar`, `idle`, `flutuar`, `tremular`, `pulsar`, `girar`, `subir` e `descer`.
- `cliques`: área invisível que dispara uma ação da sala.
- `interface`: elementos desenhados em pixel (placa, ícone, texto, cartaz) com destino ou ação. É aqui que a navegação passa a morar, no lugar do atual `<nav>`.

## O mapa das salas

| Sala | O que tem dentro | Arte de referência | O que se mexe |
|---|---|---|---|
| entrada | a jangada, o carregamento e a placa de entrar | balsa com pato de fones e panda | balanço da balsa, chama, estrelas, água |
| sala (home) | o quarto com a mesa, a luminária e a janela | arte nova, você no quarto | luz, vapor, pato, poeira |
| projetos | mesa digitalizadora, pegboard, tintas | mesa de trabalho | luz, planta, pato |
| estante | três prateleiras: super-heróis, anime, Agatha Christie | estante (refazer em pixel art) | luz, plantas, casinha |
| galeria | três quadros iluminados e banco | galeria | luzes, pato |
| pub | balcão, torneira de chope, bandeirinhas | balcão | luz, bandeirinhas, pato |
| cantinho | poltrona, vitrola, estante, janela | poltrona com vitrola | disco, luz, player lo-fi |
| diário | mesa com luminária, caderno e caneca | mesa com controle e caneca | vapor, luz, pato |
| sobre | prateleira com monitor CRT, figuras e baú | prateleira com o CRT | tela, luz, planta |
| contato | panda na janela, toca-discos, tigela de bolinhas | panda na janela | sol descendo ao escrever, moinho, disco |
| 404 | a definir depois | nenhuma ainda | a definir |

Cada sala tem um patinho de borracha. Ele é a assinatura do site e a base de uma mecânica boba: quem acha o pato numa sala ganha um risco e um contador. Na sala do contato ele é quase invisível, perdido no campo.

## Tema, idioma e acessibilidade

O tema noite e dia deixa de ser cor de fundo de página e passa a ser paleta da sala em duas versões. O idioma troca só os textos da cena, guardados em `data/lang.json`. Os dois continuam sendo ícones de pixel no canto da sala.

Teclado alcança cada objeto clicável, cada um tem nome legível por leitor de tela, `prefers-reduced-motion` para as animações ambientes, e o conteúdo principal de cada sala continua existindo como texto alternativo fora do palco, apenas para leitores de tela e buscadores.

## O checklist do iSprite

Para cada sala, exporte as camadas todas no mesmo tamanho e só depois suba:

1. Tamanho nativo da tela, 320x180 (ou 640x360), sem redimensionar depois.
2. PNG. Só o fundo pode ter fundo opaco; as demais camadas precisam de transparência real.
3. Nome exato do arquivo que está no `cena.json`.
4. Nada de JPEG e nada de ampliar com interpolação: é isso que borra.
5. Ao subir na pasta da sala, o bloco cinza some e a arte entra no lugar.

## Ordem de construção

1. Motor do palco, entrada e sala, com o desenho feito por código. Publicar e conferir no link.
2. Trocar o desenho pelo PNG do iSprite sala por sala, começando pela entrada.
3. As salas restantes herdam o motor e só ganham JSON e arte.
4. Patinho escondido, contador e uma preferência salva no navegador (luz acesa, patos achados).
5. Contato ligado a um serviço de envio e a sala 404 definida.
6. Polimento: som, transições entre salas, toque no celular.

## Decisões em aberto

- Resolução: 320x180 (mais fácil de desenhar e mais grosso no pixel) ou 640x360 (mais detalhe). O padrão assumido é 320x180.
- Uma página só com endereço por sala (`#home`, `#pub`) ou uma página HTML por sala. O padrão assumido é uma página só, com o hash guardando o endereço.
- Se a 404 vira uma sala própria ou reaproveita a do contato.
- Se entra som de efeito, além do lo-fi que já existe.

## O que já existe no repositório

O estado atual (28/12/2026) ainda é a versão anterior: onze páginas HTML na raiz, motor de camadas em `js/scene.js`, dez salas com `cena.json` e espaços reservados para a arte, publicado em <https://mariahbork.github.io/my_creative_space/>. As pastas `css/`, `js/`, `data/`, `scenes/` e `assets/` continuam valendo. O que muda no passo 1 é a interface sair do HTML e passar para dentro da cena.
