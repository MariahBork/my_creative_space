# My Creative Space

Portfólio pessoal com estética retrô e pixel art, feito em **HTML, CSS e JavaScript
puro** — sem framework e sem build. A ideia foi criar um cantinho com a minha cara em vez
de mais um template genérico de portfólio.

## O que tem na página

- **Troca de tema** claro e escuro, com a escolha salva no navegador
- **Dois idiomas** (português e inglês), com os textos carregados de um arquivo JSON
- **Dev log** que lê as entradas de `data/logs.json` e monta a lista na página
- **Player de música lo-fi** na página do cantinho aconchegante
- **Modais e interações** para os cards de projeto
- **Acessibilidade**: navegação por teclado e preferência de movimento reduzido

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `html/index.html` | entrada do site |
| `html/home.html` | página inicial, com apresentação e destaques |
| `html/projects.html` | lista de projetos com cards e modal de detalhe |
| `html/cozy.html` | o cantinho lo-fi, com player de música |
| `html/blog.html` | dev log, carregado de `data/logs.json` |
| `html/about.html` | sobre mim |
| `html/contact.html` | formulário de contato |
| `data/lang.json` | textos nos dois idiomas |

## Como executar

O site precisa de um servidor local: o JavaScript usa `fetch` para ler
`data/lang.json` e `data/logs.json`, e o navegador bloqueia isso quando a página é
aberta direto do disco (`file://`).

```bash
git clone https://github.com/MariahBork/my_creative_space.git
cd my_creative_space
cd "My Web Page"
python3 -m http.server 8000
```

Depois abra `http://localhost:8000/html/index.html`.

Não há dependências para instalar — tudo é HTML, CSS e JavaScript nativos.

## Estrutura

```
My Web Page/
├── html/                 páginas
├── css/
│   ├── base.css          reset e tokens de cor
│   ├── layout.css        grid e estrutura
│   ├── themes.css        temas claro e escuro
│   ├── animations.css    transições e efeitos
│   └── accessibility.css preferências de acessibilidade
├── js/
│   ├── theme.js          alternância de tema
│   ├── language.js       troca de idioma
│   ├── devlogs.js        carrega o dev log do JSON
│   ├── audio.js          player de música
│   ├── interactions.js   modais e cards
│   ├── loader.js         carregamento inicial
│   └── accessibility.js  navegação por teclado
├── data/
│   ├── lang.json         traduções
│   └── logs.json         entradas do dev log
└── assets/
    └── music/            faixa lo-fi
```

## Sobre as imagens

As imagens de prévia dos projetos e a ilustração da vila ainda são **placeholders** em
SVG (`assets/images/placeholder.svg` e as cópias em `project-cards/`). Eles existem para
que a página não mostre ícone quebrado, mas precisam ser trocados pelas artes de verdade.
Basta substituir os arquivos mantendo o nome, ou apontar o `src` do HTML para o arquivo
novo.

## Acessibilidade

- Os controles são alcançáveis por teclado, com foco visível
- `accessibility.js` respeita `prefers-reduced-motion` e desliga as animações quando o
  sistema pede
- Os temas mantêm contraste suficiente entre texto e fundo

## Próximos passos

- Trocar os placeholders SVG pelas artes de verdade
- Publicar no GitHub Pages para o site ficar no ar
- Separar os textos fixos das páginas para dentro do `lang.json`
- Testar a navegação por leitor de tela

## Tecnologias

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

**Autora:** Mariah Bork · Ciência da Computação, Univali
