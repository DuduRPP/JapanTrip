# Roteiro da V2 · verificação proposta

Executar os cenários sobre a versão de produção em `/JapanTrip/`. Comparar com os [contratos da V1](../../../CONTEXTO.md). Estas verificações acompanham a implementação após a aprovação das telas.

| Cenário | Ação e resultado esperado |
| --- | --- |
| Hoje | Fixar a data local em 9 de janeiro de 2027. A capa leva a Ueno e Asakusa. Antes e depois das datas da viagem, a capa oferece o índice. |
| Próxima parada | Usar dados de teste com a primeira parada principal concluída. Verificar nome, duração e destino do link da próxima visita. Cobrir todas concluídas, parada opcional e último dia. |
| Histórico e idioma | Abrir um dia por alias e um prato por link direto. Alternar PT, JA e EN e usar Voltar. Preservar o item e o foco de leitura. |
| Roteiro e guias | Percorrer uma base, um bate-volta e um deslocamento sem perder a ordem. Abrir hospedagem, comida e compras. Conferir endereços, preços, créditos e fontes. |
| Carimbos | Antes da adesão, conferir cidade e nome independentemente da cor. Ativar, registrar, recarregar e desfazer. Verificar próxima parada, isolamento entre dias e falha de armazenamento. Conferir que os dados compartilhados preservam seus valores. |
| Carimbos do roteiro | No celular e no desktop, conferir o mesmo carimbo SVG nas duas estadias em Tóquio. Sob a segunda estadia, verificar o recuo, os nomes e os desenhos distintos de Kamakura e Nikkō nos dias 13 e 15 de janeiro. Conferir a indicação de retorno e a ausência de miniaturas fotográficas no roteiro. |
| Descrições do dia | Em PT, JA e EN, comparar o texto visível de cada parada com a descrição integral em `src/data/trip.json`. Incluir a próxima parada, as demais pendentes, as visitadas e as opcionais. Marcar e desfazer uma visita e conferir que o texto continua visível e sem cortes. |
| Descoberta visual | Conferir as fotos da capa, do dia e das comidas. No dia de Asakusa, localizar as demais visitas e o que comer sem perder acesso ao próximo mapa. Verificar as ações da capa antes e durante a viagem. |
| Bandeiras | Abrir o seletor por toque e teclado. Conferir a bandeira colorida com o nome de cada idioma, a seleção atual e a preservação da rota. |
| Impressão | Gerar PDF em cada idioma. Verificar início, último dia, deslocamentos, imagens, créditos, marcas e quebras de página. |
| Offline | Abrir online, aguardar a confirmação, desconectar e reabrir uma rota profunda. Conferir fotos e fontes. Repetir após uma nova versão e com cache interrompido. |
| Acessibilidade | Testar o fluxo Hoje → parada → mapa em tela estreita e larga. Abrir e fechar o painel por teclado, conferir foco, zoom, alvos de toque e movimento reduzido. |

Testar seleção da próxima parada e agrupamento com unidades determinísticas. Usar Playwright para histórico, painel, cache e impressão. Usar o link de mapa como limite do teste para evitar dependência da rede externa. Validar o build com os comandos do [guia de verificação](../../testing.md).
