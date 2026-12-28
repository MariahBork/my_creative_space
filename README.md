# My Creative Space

Portfólio pessoal de Mariah Bork em pixel art. HTML, CSS e JavaScript puros: sem framework e sem etapa de build.

**No ar em:** <https://mariahbork.github.io/my_creative_space/>

**Direção do projeto:** [docs/visao.md](docs/visao.md) descreve o portfólio como um jogo de tela única, com a pixel art integrada ao site. O restante deste README descreve o estado atual do repositório até essa mudança ser aplicada.

## Como rodar localmente

O site precisa de um servidor local: as cenas são carregadas com `fetch` e o navegador bloqueia isso quando a página é aberta direto do disco.

```bash
python3 -m http.server 8000
```

Depois abra <http://localhost:8000/>.

## Estrutura

```
.
├── index.html          Entrada: capa com a cena da balsa
├── home.html           Início
├── projects.html       Projetos
├── bookshelf.html      Estante (o que eu leio)
├── gallery.html        Galeria
├── pub.html            Pub
├── cozy.html           Cantinho aconchegante + player lo-fi
├── devlog.html         Diário de desenvolvimento
├── about.html          Sobre
├── contact.html        Contato
├── 404.html            Página não encontrada
├── .nojekyll           diz ao GitHub Pages para servir os arquivos como estão
├── docs/               documento de visão do projeto
├── css/                estilos
├── js/                 scripts
├── data/               conteúdo em JSON
├── scenes/             uma pasta por cena (ver scenes/README.md)
└── assets/             imagens e música
```

### css/

| Arquivo | O que faz |
|---|---|
| `main.css` | único arquivo que as páginas carregam; importa os outros na ordem |
| `base.css` | reset, cores e fontes |
| `layout.css` | cabeçalho, navegação, main, rodapé |
| `components.css` | botões, cards, modal, volume |
| `themes.css` | tema noite e tema dia |
| `animations.css` | hover e fade-in |
| `accessibility.css` | alto contraste e fonte maior |
| `scene.css` | aparência e animações das cenas |

### js/

| Arquivo | O que faz | Onde é carregado |
|---|---|---|
| `main.js` | tema, idioma, volume e atalhos | todas as páginas |
| `scene.js` | monta uma cena a partir do `cena.json` | páginas com cena |
| `projects.js` | modal dos projetos | `projects.html` |
| `devlogs.js` | lista do diário | `devlog.html` |
| `contact.js` | formulário de contato | `contact.html` |

## Publicação

O GitHub Pages serve a branch `main`, na raiz do repositório. Todo push em `main` entra no ar em alguns instantes, sem build. O arquivo `.nojekyll` evita que o GitHub passe os arquivos por Jekyll.

## Convenções

- Toda página tem o mesmo esqueleto: `head` com um único `<link>` para `css/main.css`, os dois botões de controle, `header`, `nav`, `main`, `footer` e os scripts no fim do `body`.
- A página atual é marcada no menu com `aria-current="page"`.
- Cada página tem no máximo uma cena, declarada como `<section class="cena" data-cena="id"></section>`. O id é o nome da pasta em `scenes/`.
- Textos traduzíveis levam `data-i18n="chave"` e a chave correspondente em `data/lang.json`.
- Todos os caminhos são relativos, então o site funciona tanto na raiz de um domínio quanto em subpasta (`/my_creative_space/`).
- Scripts carregam só o que a página usa: `main.js` em todas, `scene.js` nas que têm cena, e o script próprio quando existe.

## Páginas e cenas

| Página | Cena | Arte |
|---|---|---|
| Entrada | `entrada` | balsa com pato e panda |
| Início | `home` | quarto, arte nova a fazer |
| Projetos | `projects` | mesa de trabalho |
| Estante | `bookshelf` | estante (refazer em pixel art) |
| Galeria | `gallery` | galeria com três quadros |
| Pub | `pub` | balcão |
| Cantinho | `cozy` | poltrona, vitrola, estante |
| Diário | `devlog` | mesa com luminária e caneca |
| Sobre | `about` | prateleira com monitor CRT |
| Contato | `contact` | panda na janela |
| 404 | `notfound` | a definir |

## Ao criar uma página nova

1. Copie o esqueleto de `home.html` e troque `<title>`, `<h1>`, `aria-current` e o `data-cena`.
2. Crie a pasta em `scenes/<novo-id>/` com o `cena.json` e os PNGs.
3. Adicione o link no `<nav>` de todas as páginas (o menu está copiado em cada uma).
4. Se a página tiver comportamento próprio, crie `js/<nome>.js` e carregue só nela.
5. Se houver texto novo para traduzir, acrescente a chave em `data/lang.json`.

## Pendências

- Aplicar a direção descrita em `docs/visao.md`: interface dentro da cena, uma tela só.
- Exportar as artes em camadas (ver `scenes/README.md`).
- Preencher as áreas de clique de cada cena em `cena.json`.
- Definir a cena da página 404.
- Ligar o formulário de contato a um serviço de envio.
