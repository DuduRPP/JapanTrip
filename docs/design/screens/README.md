# Revisão das telas · JapanTrip

## Quinta rodada · fotos, carimbos e roteiro

O mantenedor aprovou os [quadros e planos da quinta rodada](https://github.com/DuduRPP/JapanTrip/issues/1#issuecomment-7694303057) com duas observações sobre as imagens. Cada parada aproveita as fotos disponíveis. Para os pratos das páginas de cidade, procurar primeiro uma fotografia do prato com autorização de uso e créditos. Quando faltar uma foto adequada, identificar o desenho como ilustração.

- [Kamakura e Enoshima no celular](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1N0) e [no desktop](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1PH) mostram o Buda inteiro, a Enoden e a vista do Fuji perto das paradas correspondentes.
- O [painel do roteiro](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1KH) abre com todas as estadias expandidas. A data ganha destaque antes do número do dia. O carimbo azul de Osaka distingue a cidade de Tóquio.
- A [visita concluída](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1OH) recebe o carimbo da cidade. A barra inferior reúne Hoje, Roteiro e Cidades. JapanTrip leva à capa, onde permanece o cartão Comidas.

## Quarta rodada · capa e navegação

O mantenedor aprovou os [planos de implementação e testes](https://github.com/DuduRPP/JapanTrip/issues/1#issuecomment-7677248583) com um ajuste final. No cabeçalho, o botão à esquerda abre o roteiro apenas pelo ícone. O PDF também tem um ícone próprio. Os dois controles mantêm nomes acessíveis nos três idiomas.

Na [capa do desktop](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a149) e na [capa do celular](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a19A), três cartões levam ao primeiro dia, às cidades e às comidas. Cada um dos 18 carimbos abre a respectiva cidade. [Durante a viagem](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1J6), a próxima parada e o mapa têm prioridade. A aba [Cidades](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1EA) usa fotos dos lugares. [Comidas](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1GB) destaca um prato por destino.

A [ilustração de inverno](../../../public/photos/miyajima-winter.webp) foi criada com IA a partir da [foto do torii de Itsukushima por Jakub Hałun](https://commons.wikimedia.org/wiki/File:Itsukushima-jinja_torii_at_sunset,_Miyajima,_Japan,_20240816_1839_4180.jpg), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A cena ganhou neve, textura de xilogravura e enquadramento panorâmico.

## Terceira rodada · aprovada para implementação

O mantenedor aprovou em conversa os quadros da terceira rodada e autorizou a implementação com a arquitetura e os cenários de verificação apresentados na revisão d12ea465c8cbe6afd47990fa6ea5c9fc7d40afe6. A revisão técnica e a decisão de merge seguem no [PR #2](https://github.com/DuduRPP/JapanTrip/pull/2).

O roteiro identifica cada cidade pelo nome e por um carimbo SVG próprio. A segunda estadia em Tóquio mostra como os carimbos menores e o recuo situam os bate-voltas a Kamakura e Nikkō dentro da base. Uma nova visita à mesma cidade repete seu desenho. [Folha dos 18 carimbos](r3-carimbos.svg)

No dia de Ueno e Asakusa, cada parada exibe a descrição completa do roteiro em português. Os dois quadros incluem os textos das cinco visitas principais e das duas opcionais, inclusive a descrição do Parque de Ueno depois de carimbado. O mapa da próxima parada continua acessível no início da página.

| Tela | Paper | Prévia |
| --- | --- | --- |
| Roteiro com carimbos | [Bases e bate-voltas](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aX7) | [Celular](r3-roteiro-mobile.jpg) |
| Dia com descrições | [Ueno e Asakusa no celular](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aS0) | [Celular](r3-hoje-mobile.jpg) |
| Dia em tela larga | [Ueno e Asakusa no desktop](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aUQ) | [Desktop](r3-dia-desktop.jpg) |

As capas e o seletor de idiomas estão na segunda rodada abaixo. A [arquitetura](../../features/travel-diary/architecture.md) e os [cenários de verificação](../../features/travel-diary/test-spec.md) registram os critérios para implementar essas telas nos três idiomas.

## Segunda rodada

O mantenedor escolheu selos de cidade com visitas pessoais opcionais, salvas no aparelho. Pediu mais fotos, uma hierarquia visível entre a base e os bate-voltas, mais destaque para as ações da capa, as próximas paradas e as comidas do dia, além de bandeiras coloridas no seletor de idiomas.

| Abrir no Paper | O que conferir | Prévia local |
| --- | --- | --- |
| [Capa antes da viagem](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aDJ) | Postal de Miyajima, acesso ao roteiro, primeiro dia, cidades, comidas, PDF e instalação | [Desktop](capa-postal-desktop.jpg) |
| [Capa durante a viagem](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aF0) | O dia de hoje e a próxima parada em destaque | [Celular](capa-hoje-mobile.jpg) |
| [Roteiro por base](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aNG) | Fotos das cidades e segunda estadia em Tóquio expandida. Kamakura e Nikkō aparecem dentro da base, com datas e retorno a Tóquio | [Celular](r2-roteiro-mobile.jpg) |
| [Hoje](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aIN) | Mapa do Sensō-ji, carimbo pessoal, sequência das próximas visitas, pratos, opcionais e visita concluída | [Celular](r2-hoje-mobile.jpg) |
| [Dia em tela larga](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aL5) | Paradas e comidas lado a lado, com fotografias creditadas e locais para comer | [Desktop](r2-dia-desktop.jpg) |
| [Escolha de idioma](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aG2) | 🇧🇷 Português, 🇯🇵 日本語 e 🇬🇧 English com indicação da seleção atual | [Celular](idioma-capa-mobile.jpg) |

Os quadros são propostas editáveis. Os fluxos e critérios para implementação estão na [arquitetura](../../features/travel-diary/architecture.md) e na [especificação de testes](../../features/travel-diary/test-spec.md).

## Primeira rodada · histórico

Em 9 de janeiro de 2027, o viajante abre **Hoje** no celular, vê a próxima parada e pode abrir o mapa. Para comparar as telas, a amostra considera uma visita já concluída ao Parque de Ueno. A próxima parada é o Sensō-ji. A fotografia do Kaminarimon vem do catálogo do projeto. O estado de visita é ilustrativo.

| Tela | Quadro editável | Prévia |
| --- | --- | --- |
| Antes da viagem | [Capa, datas e acesso ao roteiro](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a7W) | [Celular](capa-mobile.jpg) |
| Dia da viagem | [Próxima parada e mapa](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a47) | [Celular](hoje-mobile.jpg) |
| Dia em tela larga | [Foto, duração e sequência de paradas](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a5J) | [Desktop](dia-desktop.jpg) |
| Escolher outro dia | [Painel com dias e deslocamentos](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a8Q) | [Celular](roteiro-mobile.jpg) |
| Guia da cidade | [Tóquio, comidas, compras e hotéis](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aB5) | [Celular](guia-toquio.jpg) |
| Mudança de base | [Ônibus noturno de Tóquio a Osaka](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aAB) | [Prévia](troca-de-base.jpg) |
| Impressão | [Página com as três primeiras paradas do dia](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/aCK) | [Prévia](previa-impressao.jpg) |
| Escolha de carimbos | [Identidade da cidade e visitas pessoais](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a5K) | [Comparação](selos-e-visitas.jpg) |

## Opções de carimbo apresentadas na primeira rodada

- **A · Selo do roteiro.** O carimbo identifica o lugar. O estado publicado de cada parada orienta o destaque da próxima visita.
- **B · Selo e registro pessoal.** O viajante pode ativar os registros neste aparelho. Carimbar uma parada também conta como visita para calcular a próxima parada nesse aparelho. Desfazer o carimbo restaura o estado publicado. Os quadros do dia ilustram essa variante depois da ativação.

A aprovação cobre os fluxos e os cenários de verificação da proposta. O futuro álbum de fotos pessoais será desenhado em outra etapa. [Arquitetura](../../features/travel-diary/architecture.md) · [Verificação](../../features/travel-diary/test-spec.md)
