# Revisão das telas · JapanTrip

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

## Decisões para a implementação

- **A · Selo do roteiro.** O carimbo identifica o lugar. O estado publicado de cada parada orienta o destaque da próxima visita.
- **B · Selo e registro pessoal.** O viajante pode ativar os registros neste aparelho. Carimbar uma parada também conta como visita para calcular a próxima parada nesse aparelho. Desfazer o carimbo restaura o estado publicado. Os quadros do dia ilustram essa variante depois da ativação.

A aprovação cobre os fluxos e os cenários de verificação da proposta. O futuro álbum de fotos pessoais será desenhado em outra etapa. [Arquitetura](../../features/travel-diary/architecture.md) · [Verificação](../../features/travel-diary/test-spec.md)
