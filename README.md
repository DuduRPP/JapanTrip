<p align="center"><img src="public/icons/diario-192.png" width="84" height="84" alt="Ícone do diário JapanTrip"></p>
<h1 align="center">JapanTrip · Viagem ao Japão</h1>
<p align="center">Um diário de 33 dias pelo Japão, de 8 de janeiro a 9 de fevereiro de 2027, em português, japonês e inglês.</p>
<p align="center"><a href="https://dudurpp.github.io/JapanTrip/"><strong>Abrir o diário publicado</strong></a> · <a href="docs/ROTEIRO-INVERNO-2027.md">Consultar o roteiro de inverno</a></p>

[![Publicação no GitHub Pages](https://github.com/DuduRPP/JapanTrip/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/DuduRPP/JapanTrip/actions/workflows/pages.yml)

[![Capa da V1 publicada, com o torii de Itsukushima e as cidades do roteiro](docs/screenshots/capa.jpg)](https://dudurpp.github.io/JapanTrip/)

## O diário publicado

- Siga os dias e deslocamentos na ordem da viagem. Consulte paradas, trajetos, passeios opcionais, fotos e mapas.
- Abra os guias das cidades para encontrar hotéis, pratos, restaurantes e lojas. Os links de referência e endereços em japonês ajudam durante a visita.
- Troque de idioma na página aberta, salve o roteiro completo em PDF ou instale o diário para consultar dados e fotos offline.

## Desenvolvimento da V2

Esta branch prepara a V2 em Astro, React, TypeScript e Tailwind CSS. O diário combina os carimbos vermelhos do Caderno de estação com as fotografias de Cartas de Tóquio. A capa acima é da V1. A implementação de referência, com instruções para executar o diário publicado, está na [branch de backup](https://github.com/DuduRPP/JapanTrip/tree/backup/v1).

Use Node.js 24 ou outra versão compatível com [package.json](package.json). Rode os comandos na raiz do projeto.

```sh
npm ci
npm run dev
```

Abra o endereço local informado pelo Astro, no caminho `/JapanTrip/`. Para verificar tipos, executar o Oxlint, gerar o site estático em `dist/` e testar a versão de produção localmente, execute os comandos abaixo.

```sh
npm run check
npm run lint
npm run build
npm run preview
```

## Onde trabalhar

| Tarefa | Referência |
| --- | --- |
| Comparar as direções visuais da V2 | [Estudos de carimbos e paletas](docs/design/exploration/README.md) |
| Revisar a proposta de navegação | [Oito telas do Paper](docs/design/screens/README.md), [direção escolhida](DESIGN.md), [fluxos](docs/features/travel-diary/architecture.md) e [verificação](docs/features/travel-diary/test-spec.md) |
| Alterar o roteiro e suas traduções | [Dados](src/data/trip.json) e [guia de preenchimento](docs/GUIA-PREENCHIMENTO.md) |
| Cadastrar uma foto, autoria, licença e texto alternativo | [Catálogo](src/data/photos.json) e [fotos locais](public/photos/) |
| Consultar as rotas, o PDF, o modo offline e as regras de conteúdo da V1 | [Contexto do produto](CONTEXTO.md) |
| Iniciar uma sessão de Orca, Codex ou Antigravity | [Instruções para agentes](AGENTS.md), [arquitetura](docs/architecture.md) e [workflow de frontend](docs/frontend-workflow.md) |
| Conferir o comportamento da V2 antes da revisão | [Cenários de paridade](docs/testing.md) |

A V1 está em `main` e em `backup/v1`. Cada mudança da V2 passa por uma branch de trabalho e um PR para `dev`. O mantenedor aprova o sistema visual, depois as telas e a navegação, e decide quando integrar a versão estável em `main`. A publicação usa GitHub Pages.
