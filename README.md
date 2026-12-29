# TomaziMods

Site que hospeda os mods do repositório [TomaziMods](https://github.com/DanielTomazi/TomaziMods), separados por console e por jogo. Cada mod tem download, imagens dele funcionando e instruções de uso. Feito em Angular 22, com todas as páginas pré-renderizadas.

![Página inicial, com as capas dos jogos de PlayStation 2](docs/imagens/biblioteca.webp)

**Neste arquivo:** [partes do site](#partes-do-site) · [como rodar](#como-rodar) · [pastas](#pastas) · [como acrescentar um mod](#como-acrescentar-um-mod) · [publicação](#publicação)

## Partes do site

### Biblioteca

É a página inicial, mostrada acima. Reúne as capas dos jogos, separadas por console, com o ano e a quantidade de mods de cada um. A arte do topo muda conforme o jogo que está sob o mouse. Clicar em uma capa abre a página do jogo.

### Página do console

Mostra só os jogos de um console, com uma apresentação curta e o link do emulador usado nos testes.

![Página do PlayStation 2, com os quatro jogos](docs/imagens/console.webp)

### Página do jogo

Lista os mods daquele jogo, cada um com imagem, resumo, tamanho e botão para baixar. Ao lado ficam a história do jogo, os dados de lançamento e a versão usada; embaixo, as telas. O botão **Ver no GitHub** abre a pasta do jogo no repositório de mods.

![Página do Getting Up, com três mods](docs/imagens/jogo.webp)

### Página do mod

É onde se baixa o mod. As imagens dele funcionando ocupam o centro e abrem em tela cheia. O painel ao lado tem:

- **Baixar mod:** o ZIP com os arquivos, o programa que aplica o mod e as instruções;
- **Como instalar:** leva direto ao passo a passo;
- **Pasta do jogo no GitHub:** abre o código;
- a versão do jogo exigida, onde o mod foi testado, o espaço necessário e a data da última mudança.

![Página do mod Grafites Novos](docs/imagens/mod.webp)

#### Comparador de antes e depois

Nos mods gráficos, as imagens dão lugar a um comparador. Arrastar a divisória mostra a mesma cena sem o mod e com ele.

![Comparador do mod Gráficos Remasterizados](docs/imagens/comparador.webp)

#### Aba Instalação

Traz o passo a passo, com três ajudas:

- **Marcar os passos feitos:** o progresso fica salvo no navegador.
- **Gerador de comando:** a pessoa preenche os caminhos dos arquivos e copia o comando pronto.
- **Verificador de ISO:** confere se a ISO é a mesma usada no mod. A leitura acontece no navegador, e nada é enviado.

A aba também tem os controles do mod, quando há, os problemas comuns e como remover.

![Aba Instalação do Menu de Personagens](docs/imagens/instalacao.webp)

#### Abas Grafites, Áreas e Personagens

Mostram tudo o que o mod acrescenta. Os 87 grafites do Getting Up têm busca, filtro por tipo e ampliação.

![Aba Grafites, com busca e filtro por tipo](docs/imagens/grafites.webp)

As 104 áreas novas do Yu-Gi-Oh! GX funcionam do mesmo jeito, separadas pelo lugar do mapa que abre cada uma.

![Aba Áreas, com busca e filtro por lugar do mapa](docs/imagens/areas.webp)

Os 234 personagens do Bully aparecem por categoria, na mesma ordem do menu do jogo.

![Aba Personagens, separada por categoria](docs/imagens/personagens.webp)

#### Aba Testes

Diz o que já foi testado, o que foi testado em parte, o que falta testar e o que não funciona.

![Aba Testes do Menu de Personagens](docs/imagens/testes.webp)

A aba **Arquivos** explica para que serve cada arquivo do ZIP, e a **Descrição** conta o que o mod faz e o que é preciso para instalar.

### Busca

Abre em qualquer página, pelo botão do topo ou com **Ctrl K**. Encontra jogos, mods, grafites, áreas e personagens, mesmo sem os acentos.

![Busca aberta, com os resultados de "lobo"](docs/imagens/busca.webp)

### No celular

Todas as páginas se adaptam à tela. O site também pode ser instalado como aplicativo, e as páginas já abertas funcionam sem internet.

![Quatro páginas do site no celular](docs/imagens/celular.webp)

## Como rodar

Requer Node.js 22.22 ou mais novo.

```bash
npm install
npm start
```

O site abre em `http://localhost:4200`.

| Comando                               | O que faz                                             |
| ------------------------------------- | ----------------------------------------------------- |
| `npm start`                           | Servidor de desenvolvimento                           |
| `npm run build`                       | Versão de produção em `dist/gaming-mods-site/browser` |
| `npm run preview`                     | Abre a versão de produção em `http://localhost:4300`  |
| `npm test`                            | Testes com Vitest                                     |
| `npm run lint`                        | ESLint, com regras de acessibilidade                  |
| `npm run format`                      | Prettier                                              |
| `npm run content:import -- "caminho"` | Gera de novo os ZIPs, as imagens e os dados dos mods  |

## Pastas

```text
src/
├── app/
│   ├── content/     jogos, mods e consoles, em arquivos tipados
│   │   └── games/   uma pasta por jogo: resumo, detalhes e mods
│   ├── core/        cabeçalho, rodapé, busca, metadados e armazenamento
│   ├── features/    uma pasta por página
│   └── shared/      componentes e funções usados em mais de uma página
└── styles/          cor de destaque de cada jogo, tipografia e animações
docs/imagens/        capturas usadas neste arquivo
public/downloads/    ZIPs dos mods, gerados pelo importador
public/media/        imagens geradas pelo importador
tools/               importador de conteúdo e servidor de prévia
```

## Como acrescentar um mod

1. Em `tools/import-content.mjs`, inclua a pasta do mod em `PACKAGES` e as imagens novas. Rode `npm run content:import`, com o repositório de mods clonado com o histórico completo.
2. Crie `src/app/content/games/<jogo>/mods/<mod>.ts`, seguindo o tipo `ModDetails`.
3. Acrescente o resumo e o download do mod em `summary.ts`, na pasta do jogo.
4. Registre o arquivo em `MOD_LOADERS`, em `src/app/content/catalog.ts`.

Quando o mod mudar, rode o importador outra vez: ele refaz o ZIP e atualiza o tamanho e a data mostrados na página. A lista de grafites do Getting Up vem do `Instrucoes.md` do mod, e a de áreas do Yu-Gi-Oh! GX, dos arquivos e das imagens do Novas Áreas.

Para um jogo novo, crie a pasta com `summary.ts` e `details.ts`, acrescente o identificador em `GameSlug`, a cor em `src/styles/_themes.scss` e o registro em `catalog.ts`. Para um console novo, comece por `src/app/content/consoles.ts`.

## Publicação

Na Vercel, basta importar o repositório: o `vercel.json` já define o build, a pasta publicada, a página 404 e o cache.

O resultado do build é só de arquivos estáticos e serve em qualquer hospedagem. Se o site ficar em uma subpasta, como no GitHub Pages, informe o caminho:

```bash
npm run build -- --base-href /SiteMods/
```

Configure a hospedagem para mostrar `nao-encontrado/index.html` nos endereços que não existem.

## Direitos

Projeto de fã, sem ligação com as empresas dos jogos. O repositório não contém ISOs nem BIOS. Capas, telas e marcas pertencem aos respectivos titulares; a origem de cada imagem está na página do jogo.
