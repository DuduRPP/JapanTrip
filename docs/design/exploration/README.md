# JapanTrip V2 · Estudos de carimbos

Três direções para o mesmo dia da viagem. O conteúdo vem de **Ueno e Asakusa**, em 9 de janeiro de 2027. A duração de 70 minutos no Sensō-ji vem do roteiro. As cores e os carimbos são propostas para avaliação. [Arquivo do Paper](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS) · [Dados do dia](../../../src/data/trip.json)

![Estudos originais de carimbos com a lanterna de Asakusa, a estação de Ueno e um cartão-postal de Tóquio](stamp-studies.png)

| Direção | Como se lê o diário | Paleta proposta |
| --- | --- | --- |
| **Caderno de estação** | Uma abertura de caderno. O título serifado conduz a leitura e o selo circular ocupa a margem. O viajante encontra duração, mapa e próxima parada junto ao texto. | Papel `#FAF4E6`, tinta `#242820`, vermelhão `#AF3929`, ocre claro `#E7C486` |
| **Bilhete de inverno** | Uma ficha de percurso. Números alinhados e uma linha contínua ajudam a percorrer as paradas com uma mão. O bilhete da estação identifica a cidade. | Papel `#EFF3DE`, verde `#173F33`, lima `#CFDA76`, ocre `#815014` |
| **Cartas de Tóquio** | Um postal abre o dia. A fotografia local tem legenda e crédito, com um selo pequeno na borda. Abaixo dela, cada parada reúne endereço e mapa. | Papel `#FBF1EE`, ameixa `#50243E`, ardósia `#425665`, rosa `#D9AFAE` |

## Referências

Os três quadros usam a mesma amostra de conteúdo. Abra as imagens para ampliar ou use o arquivo do Paper para inspecionar as camadas.

| Caderno de estação | Bilhete de inverno | Cartas de Tóquio |
| --- | --- | --- |
| [![Quadro creme com selo de Asakusa](caderno-de-estacao.jpg)](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1) | [![Bilhete verde com o selo de Ueno](bilhete-de-inverno.jpg)](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a1D) | [![Postal com a fotografia do Kaminarimon](cartas-de-toquio.jpg)](https://app.paper.design/file/01M9HWZXWJPSHVXCRGVHEM08GS/Pa1/a2S) |

A lanterna do Kaminarimon já aparece nas fotos do roteiro. Ela dá ao primeiro estudo uma silhueta reconhecível. Os três desenhos são estudos originais gerados para o JapanTrip. A referência da campanha *My Japan Railway* orientou o uso de um motivo local e de pequenas falhas de tinta na ilustração. [Fotografia de Toshihiro Oimatsu, CC BY 2.0](https://commons.wikimedia.org/wiki/File:Sensoji_Kaminarimon.jpg) · [Estudo da campanha](https://www.dentsu.co.jp/en/showcase/my_japan_railway.html)

## Direção escolhida

O mantenedor escolheu o papel creme, o vermelhão e os carimbos do **Caderno de estação** com as fotografias creditadas de **Cartas de Tóquio**. Usar as fotos existentes para reconhecer os lugares. Durante a viagem, priorizar o roteiro de hoje, a próxima parada e o mapa. Na revisão seguinte, o mantenedor escolheu selos de cidade com registros pessoais opcionais no aparelho. Consulte as [telas atuais](../screens/README.md). O álbum pessoal de fotos fica para uma etapa futura.

Com a direção aprovada, desenhar no Paper o caminho da capa até o dia, uma parada e seu mapa, e a troca de base no roteiro. Mostrar navegação por teclado e toque, retorno à mesma página ao trocar o idioma, estado offline, guias da cidade e prévia da impressão. Verificar as versões estreita e larga com conteúdo real antes da implementação.

Na comparação dos componentes, avaliar o Sheet do shadcn para o roteiro móvel e um tratamento de foto do Magic UI para a galeria. Qualquer efeito deve manter o conteúdo legível com movimento reduzido e na impressão. Ações de mapa, duração, créditos e estado de visita precisam continuar compreensíveis sem cor.
