# Roteiro da V2 · proposta para aprovação

```mermaid
flowchart LR
  URL["URL do diário e idioma"] --> Day["Página do dia"]
  Data["Roteiro e catálogo de fotos"] --> Day
  Data --> Print["Roteiro para impressão"]
  Day --> City["Guias da cidade"]
  Day --> Map["Mapa externo da parada"]
  Day --> Nav["Painel do roteiro"]
  Nav --> URL
```

## Entradas do diário

| Entrada | Comportamento proposto |
| --- | --- |
| Capa durante a viagem | Oferecer o dia da data local do aparelho. Fora das datas, abrir o índice da viagem. Um link direto abre sempre o destino solicitado. |
| Dia | Destacar a próxima parada principal pendente, em ordem de roteiro. Mostrar duração e acesso ao mapa. Exibir o texto integral de `description` de cada parada em `src/data/trip.json` no idioma atual. Manter a descrição visível após a visita. As paradas opcionais ficam em uma seção própria. Quando todas as principais estiverem concluídas, oferecer o próximo dia ou o índice no último dia. |
| Roteiro | Agrupar dias e bate-voltas pela base de hospedagem. Intercalar os deslocamentos e as visitas sem pernoite. O painel móvel e o índice largo seguem a mesma ordem. |
| Cidade | Ligar visão geral, hotéis, comidas e compras ao mesmo lugar. Cada indicação do dia abre o prato ou a loja correspondente com texto e referências em contexto. |
| Idioma e histórico | Conservar aliases, fragmentos e parâmetros de item dos links V1. Voltar e avançar restauram destino e idioma. |
| PDF e PWA | Imprimir o roteiro completo no idioma atual. Armazenar no aparelho roteiro, imagens locais e fontes. Mostrar a confirmação offline depois que o cache estiver pronto. |

## Responsabilidades

A página raiz do Astro serve em `/JapanTrip/`. O navegador resolve as rotas por fragmento existentes. A camada React em TypeScript apresenta o estado da rota e mantém as interações do painel e do idioma. Os dados, as traduções e os créditos continuam nos arquivos versionados. Reaproveitar os comportamentos de agrupamento, datas e preços registrados na [arquitetura](../../architecture.md).

O mantenedor escolheu selos de cidade com visitas pessoais opcionais. Agrupar as marcas locais por dia e ID da parada. Após a adesão, a união das paradas já concluídas no roteiro com as marcas pessoais determina a próxima visita. Desfazer remove a marca local. Em falha de armazenamento, informar o problema e manter o roteiro acessível. O álbum pessoal fica no backlog.

## Revisão das telas

A capa, o dia e as páginas de comida mantêm as fotos. A capa antes da viagem dá acesso ao roteiro, às cidades e às comidas. Durante a viagem, Hoje ganha destaque. No painel e no índice, cada base e cada destino de bate-volta aparecem com nome e carimbo SVG próprio, sem miniatura fotográfica. O ID da cidade determina o desenho em todas as estadias. O dia reúne as paradas principais, opcionais e os pratos de `foodIds` com fotos e créditos disponíveis. As bandeiras coloridas acompanham os nomes dos três idiomas e a troca conserva a rota. [Telas no Paper](../../design/screens/README.md)

## Sequência de implementação

1. Resolver rota, idioma e dia atual. Testar primeiro links da V1 e troca de idioma.
2. Entregar navegação, próxima parada, cidades e deslocamentos com os dados reais.
3. Aplicar as visitas pessoais opcionais e testar o armazenamento local. Reutilizar o conteúdo nas páginas de impressão e validar o ciclo de cache.
4. Revisar o build de produção nas larguras de celular e desktop. Comparar com o Paper e executar os [cenários da entrega](test-spec.md).
