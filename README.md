<p align="center"><img src="public/icons/diario-192.png" width="84" height="84" alt="Ícone do diário JapanTrip"></p>
<h1 align="center">JapanTrip · Viagem ao Japão</h1>
<p align="center">Um diário de 33 dias pelo Japão, de 8 de janeiro a 9 de fevereiro de 2027, em português, japonês e inglês.</p>
<p align="center"><a href="https://dudurpp.github.io/JapanTrip/"><strong>Abrir o diário publicado</strong></a> · <a href="docs/ROTEIRO-INVERNO-2027.md">Consultar o roteiro de inverno</a></p>

[![Publicação no GitHub Pages](https://github.com/DuduRPP/JapanTrip/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/DuduRPP/JapanTrip/actions/workflows/pages.yml)

## Como usar o diário

![Capa com o torii de Miyajima no inverno, três atalhos e os carimbos das 18 cidades](docs/screenshots/v2/capa-desktop.jpg)

[Capa no celular](docs/screenshots/v2/capa-mobile.jpg) · [Hoje](docs/screenshots/v2/hoje-mobile.jpg) · [Ueno e Asakusa](docs/screenshots/v2/dia-mobile.jpg) · [Roteiro](docs/screenshots/v2/roteiro-mobile.jpg) · [Cidades](docs/screenshots/v2/cidades-mobile.jpg) · [Comidas](docs/screenshots/v2/comidas-mobile.jpg)

- **Hoje.** Durante a viagem, abra o dia da data local do aparelho pela capa. A próxima parada reúne mapa, duração e trajeto. As descrições completas acompanham as visitas principais, opcionais e já realizadas.
- **Roteiro.** Cada cidade tem um carimbo. Abra uma base para percorrer os dias e bate-voltas daquela estadia. Os deslocamentos ligam as bases na ordem da viagem.
- **Hospedagem.** O roteiro identifica o hotel de cada base. Nos dias de mudança, abra os cartões de check-out e check-in para ver a estação mais próxima, o endereço e o mapa. As reservas também aparecem na página de hotéis da cidade e as mudanças de hotel aparecem no PDF.
- **Visitas pessoais.** Ative os carimbos no aparelho para registrar ou desfazer uma visita. O diário considera as suas marcas e as visitas já concluídas no roteiro ao escolher a próxima parada.
- **Cidades e comidas.** Toque em um dos 18 carimbos da capa ou escolha uma cidade pela foto. Em Comidas, escolha um prato para descobrir onde prová-lo. Troque entre 🇧🇷 Português, 🇯🇵 日本語 e 🇬🇧 English na página aberta.
- **Fotos e ilustrações.** Toque em uma imagem para ampliá-la. Nos diretórios, toque no nome para abrir a cidade ou o prato. No roteiro diário, a foto principal vem primeiro e as miniaturas acompanham as paradas.
- **Offline e PDF.** Abra o diário com conexão e aguarde a confirmação de que o conteúdo está disponível offline. Mapas e referências externas precisam de rede. No celular, procure o botão de PDF no fim da página, junto à opção de instalar o diário. No computador, use o ícone no cabeçalho. O PDF abre no [roteiro compacto](docs/screenshots/v2/roteiro-compacto.png), com paradas, links para mapas, deslocamentos e sugestões de comida. Para incluir fotos, descrições e guias das cidades, selecione o diário completo antes de imprimir.

## Imagens do diário

[Kamakura e Enoshima no celular](docs/screenshots/v2/kamakura-mobile.jpg) · [Versão desktop](docs/screenshots/v2/kamakura-desktop.jpg) · [Painel do roteiro](docs/screenshots/v2/painel-mobile.jpg) · [Visita carimbada](docs/screenshots/v2/carimbo-mobile.jpg)

As fotos dos pratos representam a receita e podem ter sido feitas em outro estabelecimento. As 32 fotos de pratos e as 17 novas fotos de paradas vieram do Wikimedia Commons e foram recodificadas em JPEG, com redução de tamanho quando necessária. O [catálogo de imagens](src/data/photos.json) registra as fontes, os autores e as licenças. Os 15 desenhos de pratos criados com IA aparecem com a indicação de ilustração.

## Instalação e desenvolvimento

A V2 usa Astro com React e TypeScript, Tailwind CSS e Oxlint. Os dados do roteiro e as traduções ficam no repositório. O build estático inclui as fontes, as fotografias locais e os recursos de instalação do diário.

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

Para testar as rotas, os carimbos e os fluxos no Chromium, rode os testes na raiz do projeto. A suíte de navegador usa a versão de produção em um servidor de prévia local.

```sh
npm test
npx playwright install chromium
npm run build
npm run test:e2e
```

## Onde trabalhar

| Tarefa | Referência |
| --- | --- |
| Comparar as direções visuais da V2 | [Estudos de carimbos e paletas](docs/design/exploration/README.md) |
| Revisar a proposta de navegação | [Telas aprovadas no Paper](docs/design/screens/README.md), [direção escolhida](DESIGN.md), [fluxos](docs/features/travel-diary/architecture.md) e [verificação](docs/features/travel-diary/test-spec.md) |
| Alterar o roteiro e suas traduções | [Dados](src/data/trip.json) e [guia de preenchimento](docs/GUIA-PREENCHIMENTO.md) |
| Cadastrar uma foto, autoria, licença e texto alternativo | [Catálogo](src/data/photos.json) e [fotos locais](public/photos/) |
| Consultar as rotas, o PDF, o modo offline e as regras de conteúdo da V1 | [Contexto do produto](CONTEXTO.md) |
| Iniciar uma sessão de Orca, Codex ou Antigravity | [Instruções para agentes](AGENTS.md), [arquitetura](docs/architecture.md) e [workflow de frontend](docs/frontend-workflow.md) |
| Conferir o comportamento da V2 antes da revisão | [Cenários de paridade](docs/testing.md) |

A branch [backup/v1](https://github.com/DuduRPP/JapanTrip/tree/backup/v1) guarda o diário original. A V2 passa por revisão em um PR para `dev`. A publicação no GitHub Pages acontece quando o mantenedor promove a versão estável a `main`.
