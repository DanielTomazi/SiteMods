# GamingMods, o site

Site que hospeda os mods do repositório [GamingMods](https://github.com/DanielTomazi/GamingMods), separados por console e por jogo. Cada mod tem download, imagens dele funcionando e instruções de uso. Feito em Angular 22, com todas as páginas pré-renderizadas.

## O que tem no site

- **Biblioteca:** as capas dos jogos, separadas por console.
- **Página do jogo:** a lista de mods, as telas e os dados do jogo.
- **Página do mod:** download em ZIP, imagens, instalação passo a passo, testes e arquivos. Os mods gráficos têm um comparador de antes e depois; os que acrescentam personagens ou grafites têm a lista completa, com busca.
- **Gerador de comando:** a pessoa preenche os caminhos e copia o comando pronto.
- **Verificador de ISO:** calcula o SHA-256 no navegador, sem enviar o arquivo.
- **Busca (Ctrl K):** jogos, mods, grafites e personagens.
- **PWA:** depois da primeira visita, as páginas já abertas funcionam sem internet.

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
public/downloads/    ZIPs dos mods, gerados pelo importador
public/media/        imagens geradas pelo importador
tools/               importador de conteúdo e servidor de prévia
```

## Como acrescentar um mod

1. Em `tools/import-content.mjs`, inclua a pasta do mod em `PACKAGES` e as imagens novas. Rode `npm run content:import`, com o repositório de mods clonado com o histórico completo.
2. Crie `src/app/content/games/<jogo>/mods/<mod>.ts`, seguindo o tipo `ModDetails`.
3. Acrescente o resumo e o download do mod em `summary.ts`, na pasta do jogo.
4. Registre o arquivo em `MOD_LOADERS`, em `src/app/content/catalog.ts`.

Quando o mod mudar, rode o importador outra vez: ele refaz o ZIP e atualiza o tamanho e a data mostrados na página. A lista de grafites do Getting Up vem do `Instrucoes.md` do mod.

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
