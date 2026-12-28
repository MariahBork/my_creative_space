# As camadas de cada sala

Guia de produção para o iSprite. Para cada sala: quais PNGs desenhar, o que se mexe em cada um e o que responde ao clique.

Enquanto um arquivo não existe, um bloco cinza com o nome dele ocupa o lugar na tela. A sala funciona mesmo assim, e o que você sobe entra no lugar na hora.

## A regra que resolve a maior parte das dúvidas

Cada coisa tem um de três destinos:

1. Não se mexe, não acende e não é clicável? Vai para o `fundo.png`, junto com o resto do cenário fixo.
2. Se mexe, acende ou recebe clique? Vira um PNG próprio, transparente, só com aquela peça.
3. É ar, luz passageira ou letra (vapor, poeira, estrela cadente, texto, placa, ícone, cursor, transição)? Fica no código, e você não desenha.

Uma peça com qualquer dessas três propriedades não pode estar dentro do `fundo.png`. Uma peça sem nenhuma delas não precisa de camada própria.

## Regras de exportação

- Tamanho: 320 x 180 pixels. Para mais detalhe, 640 x 360, desde que todas as camadas da mesma sala tenham o mesmo tamanho.
- Exporte cada camada na tela inteira, com a peça já na posição final. Não recorte em volta do desenho: assim as camadas empilham sozinhas, sem ajuste de posição.
- Só o `fundo.png` é opaco. Os outros saem com fundo transparente.
- PNG, nunca JPEG. Não amplie depois de exportar.
- Nome em minúsculas, sem acento, igual ao da lista.
- A paleta é a de `docs/visao.md`.

## A camada de luz

Todo quarto tem luminária que acende e apaga. A `luz.png` é só o clarão: um halo quente semitransparente, sem o objeto que emite a luz. Com a luz acesa o código mostra a camada; apagada, ela some e a sala cai para tons frios. Por isso o fundo precisa ficar bonito também com a luz apagada.

## O pato

Todo quarto tem um `pato.png`, transparente, por volta de 20 x 18 pixels, escondido em algum canto. É a assinatura do site e a base da caça ao pato: quem acha todos ganha um contador. Pode ser o mesmo desenho em todas as salas, mudando só o lugar. Na sala do contato ele é quase invisível, perdido no campo.

## Quanto de arte cada sala pede

| Sala | PNGs | Os que têm animação |
|---|---|---|
| Entrada | 4 | balançar, tremular, pulsar |
| Sala (home) | 4 | tremular, idle |
| Projetos | 4 | tremular, balançar, idle |
| Estante | 5 | tremular, balançar, pulsar, idle |
| Galeria | 3 | pulsar, idle |
| Pub | 4 | tremular, balançar, idle |
| Cantinho | 4 | tremular, girar, idle |
| Diário | 3 | tremular, idle |
| Sobre | 5 | tremular, pulsar, balançar, idle |
| Contato | 8 | pulsar, girar, descer, idle |
| 404 | a definir | a definir |

As animações são aplicadas pelo código, não precisam vir do iSprite: cada camada é um quadro único e o navegador a levanta um ou dois pixels em passos discretos. Só `girar` pede que a peça esteja centralizada na própria camada, para rodar no eixo certo.

---

## Entrada

A capa. A jangada flutua no escuro, com o pato de fones e o panda, e a vela acesa. A placa "entrar na sala" é desenhada por código; não precisa estar na arte.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | céu estrelado, lua, nuvens finas, água e reflexos | nenhuma | nenhum |
| `balsa.png` | jangada, pato de fones, panda e o pé da vela, sem a chama | balançar | clicar no pato |
| `chama.png` | só a chama da vela | tremular | nenhum |
| `luz.png` | só o clarão da vela e o reflexo quente na água | pulsar | nenhum |

Feito por código: a placa de entrar, o carregamento em três quadradinhos, a estrela cadente e o brilho da água.

## Sala (home)

O quarto com você na mesa. É a primeira arte que não existe entre as referências e precisa ser desenhada do zero.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | parede listrada, rodapé, janela com céu noturno vazio, prateleira, mesa, caderno, caneca, almofada, tapete | nenhuma | nenhum |
| `luz.png` | halo da luminária de mesa | tremular | a camada some e volta pelo clique na luminária |
| `voce.png` | você sentada na mesa, de costas ou de lado | idle | nenhum |
| `pato.png` | pato sobre a mesa | idle | clicar, ele pula |

Feito por código: vapor da caneca, estrelas piscando na janela, poeira no ar quando a luz está acesa.

## Projetos

A mesa de trabalho, com a mesa digitalizadora, o painel perfurado de desenhos e a prateleira de tintas.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | mesa, mesa digitalizadora com caneta, caderno, caixa de lápis, painel perfurado, tintas, janela, luminária | nenhuma | nenhum |
| `luz.png` | halo da luminária | tremular | liga e apaga |
| `planta.png` | só a planta da janela | balançar | clicar, ela mexe |
| `pato.png` | pato | idle | pula |

## Estante

A estante do "o que eu leio", com as três prateleiras e a casa em miniatura.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | estante, livros, luminária de mesa, vaso, casa em miniatura com as janelinhas apagadas | nenhuma | nenhum |
| `luz.png` | halo da luminária | tremular | liga e apaga |
| `plantas.png` | as plantas penduradas | balançar | nenhum |
| `casinha.png` | só as janelinhas acesas da casa em miniatura | pulsar | clicar, acende |
| `pato.png` | pato | idle | pula |

## Galeria

A parede com os três quadros iluminados, o banco de madeira e o vaso.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | parede, molduras e telas dos quadros, banco, vaso com planta | nenhuma | nenhum |
| `luzes.png` | os três cones de luz das luminárias sobre os quadros | pulsar | clicar, acende e apaga |
| `pato.png` | pato no banco | idle | pula |

## Pub

O balcão com a torneira de chope, as bandeirinhas e o copo com espuma.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | balcão, prateleiras com garrafas, copo com espuma, tigela de petiscos, cúpula da luminária pendente | nenhuma | nenhum |
| `luz.png` | halo da luminária pendente | tremular | liga e apaga |
| `bandeirinhas.png` | as bandeirolas penduradas | balançar | nenhum |
| `pato.png` | pato | idle | pula |

Feito por código: espuma e bolhinhas quando clicam na torneira.

## Cantinho (cozy)

A poltrona com o ursinho, a estante, a janela e a vitrola.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | poltrona, ursinho, estante, janela, almofada, cobertor, tapete, vitrola sem o disco | nenhuma | nenhum |
| `luz.png` | halo da luminária de pé | tremular | liga e apaga |
| `disco.png` | o disco da vitrola, centralizado na camada | girar | clicar, toca o lo-fi |
| `pato.png` | pato | idle | pula |

## Diário (devlog)

A mesa com a luminária, o caderno aberto, o controle e a caneca.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | mesa, parede listrada, janela, luminária, caderno com rabiscos, controle, caneca | nenhuma | nenhum |
| `luz.png` | halo da luminária | tremular | liga e apaga |
| `pato.png` | pato | idle | pula |

Feito por código: vapor da caneca e poeira. A caneca não precisa de camada própria.

## Sobre (about)

A prateleira com o monitor antigo, as figuras de ação, o urso, o baú e o abajur.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | parede de madeira, prateleira, monitor com a tela apagada, figuras, urso, baú, abajur, vaso | nenhuma | nenhum |
| `luz.png` | halo do abajur | tremular | liga e apaga |
| `tela.png` | só o que aparece na tela do monitor | pulsar | clicar, liga e desliga o monitor |
| `planta.png` | as vinhas pendentes | balançar | nenhum |
| `pato.png` | pato | idle | pula |

## Contato

A sala mais rica, e a única que olha para fora. O panda espera na janela o pôr do sol com o moinho ao longe.

| arquivo | o que tem dentro | animação | clique |
|---|---|---|---|
| `fundo.png` | quarto, janela com moldura, parede com quadro e prateleira, planta, mesa com toca-discos sem o disco, almofada, cobertor, tigela, paisagem (céu, colinas, lago e casa) sem o sol e sem as pás do moinho | nenhuma | nenhum |
| `sol.png` | o disco do sol | descer, o código o faz andar devagar | nenhum |
| `moinho.png` | só as pás do moinho, com o eixo no centro da camada | girar | nenhum |
| `disco.png` | o disco do toca-discos, centralizado na camada | girar | clicar, toca |
| `luz.png` | halo da luminária da parede | tremular | liga e apaga |
| `panda.png` | o panda-vermelho no parapeito | idle | nenhum |
| `bolinhas.png` | as bolinhas de gude dentro da tigela | nenhuma | clicar, sacodem |
| `pato.png` | o pato escondido no campo, dois pixels perdidos perto do moinho | idle | pula |

Se quiser simplificar, corte nesta ordem: `bolinhas.png`, depois `disco.png`, depois `luz.png`. Com `fundo.png`, `sol.png`, `moinho.png`, `panda.png` e `pato.png` a sala já funciona.

## 404

Ficou para o final e ainda não tem cena. Quando chegar a hora, uma sala nova pede os mesmos quatro arquivos de sempre: `fundo.png`, uma luz, uma peça que se mexe e o `pato.png`.

---

## Por onde começar

1. Entrada. É a capa, e é a primeira coisa que todo mundo vê.
2. Sala (home). É a porta de entrada do resto.
3. Pub ou Galeria, a que você estiver com mais vontade de desenhar.
4. As outras, uma a uma. Cada sala é um commit e uma arte, sem pressa.

Dentro de cada sala, a ordem é sempre a mesma: `fundo.png` primeiro (para a sala existir), depois a `luz.png`, depois as peças que se mexem, e por último o `pato.png`.

## O que não precisa de PNG

Texto, placas de menu, ícones de tema e idioma (12 x 12 pixels desenhados por código), cursor, vapor, poeira, estrelas cadentes, transições em blocos e o contador de patos. Tudo isso vive no motor e obedece à paleta.
