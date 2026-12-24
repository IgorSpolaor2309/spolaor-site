---
{
  "titulo": "Promoções pela API do WhatsApp: o que muda até 13 de outubro de 2027 e o que perguntar ao fornecedor",
  "descricao": "A Meta vai parar de aceitar mensagens de marketing pela Cloud API do WhatsApp em outubro de 2027. Veja quem é afetado, as datas e o que conferir agora.",
  "status": "publicado",
  "publicadoEm": "2026-12-24T08:30:00-03:00",
  "atualizadoEm": "2026-12-24T08:30:00-03:00",
  "turno": "2026-12-24-manha",
  "servicos": ["atendimento", "automacao"],
  "fontes": [
    {
      "titulo": "Marketing Messages API for WhatsApp (Meta for Developers, documentação oficial, atualizada em 11/12/2026)",
      "url": "https://developers.facebook.com/docs/whatsapp/marketing-messages-api-for-whatsapp/",
      "consultadoEm": "2026-12-24",
      "trecho": "Cloud API will stop supporting marketing messages on October 13, 2027. From that date, all WhatsApp marketing message API delivery consolidates on the Marketing Messages API for WhatsApp"
    },
    {
      "titulo": "Route template messages by category (Meta for Developers, documentação oficial, atualizada em 21/09/2026)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/route-template-messages",
      "consultadoEm": "2026-12-24",
      "trecho": "A template’s category can change after approval if WhatsApp determines that its content does not match the template category guidelines. For example, a template created as UTILITY can be updated to MARKETING if its content is promotional."
    },
    {
      "titulo": "Onboarding to Marketing Messages API for WhatsApp (Meta for Developers, documentação oficial)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/onboarding",
      "consultadoEm": "2026-12-24",
      "trecho": "If a business phone number is already registered on Cloud API, verification is not required when registering for MM API for WhatsApp. MM API for WhatsApp registration adds no new phone numbers."
    },
    {
      "titulo": "Get started with Marketing Messages API for WhatsApp (Meta for Developers, documentação oficial)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/get-started",
      "consultadoEm": "2026-12-24",
      "trecho": "Onboard WhatsApp Business app users — businesses already using the WhatsApp Business app can also be onboarded to use MM API for WhatsApp"
    },
    {
      "titulo": "Onboard business customers to Marketing Messages API for WhatsApp (Meta for Developers, documentação oficial)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/onboard-business-customers",
      "consultadoEm": "2026-12-24",
      "trecho": "Businesses who are successfully onboarded after choosing this option will then be able to use your app to message their customers at scale, but still have the ability to send messages on a one-to-one basis using the WhatsApp Business app."
    }
  ],
  "historico": [
    { "em": "2026-12-24T08:30:00-03:00", "turno": "2026-12-24-manha", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Se a sua empresa manda promoções, cupons ou avisos de campanha pela API oficial do WhatsApp (a WhatsApp Business Platform, que fica por trás de sistemas de atendimento, CRMs e ferramentas de disparo), há uma data marcada pela Meta: **13 de outubro de 2027**. A partir dela, a Cloud API deixa de aceitar mensagens de marketing, e quem tentar enviar por ali recebe erro. As promoções continuam possíveis, mas por outro caminho, a Marketing Messages API for WhatsApp, que a Meta trata como sucessora.

Lembretes de horário, confirmações de pedido, códigos de acesso e as conversas do atendimento não mudam. E há uma data anterior para quem ainda vai começar: contas de mensagens criadas a partir de **13 de abril de 2027** já nascem sem poder mandar marketing pela Cloud API.

## O que a Meta anunciou

Segundo a [documentação oficial da Marketing Messages API for WhatsApp](https://developers.facebook.com/docs/whatsapp/marketing-messages-api-for-whatsapp/), atualizada pela Meta em 11 de dezembro de 2026 e consultada em 24 de dezembro, o calendário é este:

- **19 de novembro de 2025:** a Marketing Messages API sai da fase de testes abertos e passa a ter disponibilidade geral.
- **13 de outubro de 2026:** a Meta anuncia o fim do suporte a mensagens de marketing na Cloud API.
- **13 de abril de 2027:** contas de mensagens criadas nesta data ou depois não conseguem enviar marketing pela Cloud API, só pela Marketing Messages API. As contas criadas antes continuam podendo usar a Cloud API para marketing até outubro.
- **13 de outubro de 2027:** fim do envio de marketing pela Cloud API em todo o mundo. Depois disso, o envio por ali "vai produzir um erro", nas palavras da documentação.

A mesma página diz que as mensagens de serviço, de autenticação e de utilidade continuam na Cloud API, e que a mudança não afeta as chamadas de voz do WhatsApp Business. A documentação trata da API; o aplicativo WhatsApp Business usado sozinho no celular não aparece entre os afetados.

## Quem precisa se preocupar

Na prática, o assunto é para quem usa a API e manda **modelos de mensagem da categoria marketing**: ofertas, novidades, convite para voltar a comprar, aviso de liquidação. Três situações comuns:

- **Você contratou um sistema ou ferramenta de disparo** que manda campanhas pelo WhatsApp oficial. A troca de caminho é técnica e, em geral, fica com o fornecedor. O que cabe a você é saber se ele já fez e, se não, quando vai fazer.
- **A sua empresa tem integração própria** com a Cloud API, sem provedor no meio. Nesse caso a adaptação é da sua equipe ou de quem mantém o sistema. A Meta estima que a maioria das integrações leva cerca de duas semanas.
- **Você só manda lembretes, confirmações e respostas de atendimento.** Pelo que a Meta publicou, essas mensagens continuam na Cloud API. Mesmo assim, vale ler o próximo item, porque um modelo pode mudar de categoria sem você perceber.

A mudança anunciada é na Cloud API. A documentação não menciona o aplicativo WhatsApp Business usado sozinho no celular, sem API; pelo que foi publicado, não há o que adaptar nesse caso. As listas de transmissão do aplicativo têm regras próprias, que explicamos em [lista de transmissão no WhatsApp Business](/lista-de-transmissao-whatsapp-business-quem-recebe-e-quanto-custa).

## O detalhe que pega de surpresa: o modelo que vira marketing

A [página da Meta sobre o roteamento por categoria](https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/route-template-messages) avisa que a categoria de um modelo pode mudar depois de aprovado, se o WhatsApp concluir que o conteúdo não combina com ela. O exemplo da própria Meta: um modelo criado como utilidade pode passar a marketing se o conteúdo for promocional. A documentação principal reforça que mensagens de utilidade reclassificadas como marketing precisam seguir pela Marketing Messages API.

Imagine, como ilustração, uma loja que manda pela API um aviso de "seu pedido saiu para entrega" com uma linha a mais: "aproveite 10% na próxima compra". Se o WhatsApp reclassificar esse modelo como marketing e o sistema continuar mandando pela Cloud API depois de outubro de 2027, a Cloud API recusa o envio com erro, e o cliente deixa de receber o aviso de entrega (e a promoção junto). Por isso a recomendação da Meta para quem integra é manter um registro atualizado da categoria de cada modelo e escolher o caminho de envio por ela.

Para quem não é técnico, a regra prática é mais simples: **mantenha aviso com cara de aviso**. Aviso de pedido, de horário ou de pagamento sem oferta embutida reduz o risco de reclassificação.

## O que muda (e o que não muda) na troca

Pelas páginas oficiais de [entrada na Marketing Messages API](https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/onboarding) e de [primeiros passos](https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/get-started):

- **O número continua o mesmo.** A Marketing Messages API funciona sobre o número já registrado na Cloud API; o cadastro não acrescenta números e não pede nova verificação de um número que já está na Cloud API.
- **Os modelos aprovados continuam valendo.** A Meta diz que não é preciso recriar modelos e que a nova API usa o mesmo modelo de cobrança da Cloud API. Sobre preço por mensagem, explicamos as regras gerais em [mensagens de serviço na API do WhatsApp voltaram a ser cobradas](/whatsapp-api-cobranca-mensagens-de-servico).
- **É preciso aceitar os termos da Marketing Messages API.** Quem trabalha com provedor é orientado a pedir que alguém com controle total do portfólio empresarial aceite os termos no Gerenciador do WhatsApp. Quem integra direto aceita pelo painel do aplicativo de desenvolvedor.
- **Quem usa o aplicativo WhatsApp Business junto com a API** (a chamada coexistência, explicada em [WhatsApp Business no celular e API no mesmo número](/whatsapp-business-no-celular-e-api-no-mesmo-numero)) também pode ser incluído na nova API, segundo a documentação da Meta, e continua podendo responder um a um pelo aplicativo.
- **Há troca de dados de desempenho com a Meta.** Depois da entrada, os eventos de entrega, leitura e clique são compartilhados automaticamente com a Meta para otimizar as campanhas. A Meta diz que não vende esses dados, e o compartilhamento pode ser desligado nas configurações da conta do WhatsApp Business ou, mensagem a mensagem, pela API. Se a sua empresa tem aviso de privacidade, vale conferir se ele cobre o uso do WhatsApp para campanhas (falamos disso em [aviso de privacidade no site da empresa](/aviso-de-privacidade-no-site-da-empresa)).

A Meta também destaca recursos da nova API para mensagens de marketing, como entrega otimizada para quem tende a se interessar pela mensagem, prazo de validade da mensagem (para não chegar atrasada uma oferta que já acabou) e métricas de conversão no site e no aplicativo. Algumas otimizações não valem em certos países; o Brasil não está na lista de exceções publicada. Quanto isso muda o resultado de uma campanha depende do público e da mensagem: o teste citado pela Meta foi um teste A/B com cerca de 12 milhões de mensagens de marketing entregues por anunciantes da Índia em janeiro de 2025, comparando só mensagens de alto engajamento com o envio padrão da Cloud API, e não dá para supor o mesmo efeito para qualquer negócio.

## O que fazer agora

1. **Descubra se você manda marketing pela API.** Pergunte ao fornecedor (ou a quem mantém a integração) quais modelos da sua conta estão na categoria marketing e por qual caminho eles são enviados hoje.
2. **Peça uma data por escrito.** Se ainda não migrou para a Marketing Messages API, quando vai migrar, se há algum intervalo sem envio e o que ele precisa de você (por exemplo, alguém com controle total do portfólio para aceitar os termos).
3. **Pergunte sobre modelos reclassificados.** O sistema percebe quando um modelo muda de utilidade para marketing e troca o caminho de envio? Se não percebe, depois de outubro esse modelo para de sair.
4. **Revise os avisos com oferta embutida.** Separe aviso de pedido ou de horário de promoção, cada um no seu modelo.
5. **Se vai criar conta nova em 2027**, por exemplo ao abrir uma nova unidade ou se a troca de fornecedor envolver criar uma conta nova, lembre que a partir de 13 de abril a conta nova só manda marketing pela Marketing Messages API. Inclua isso no escopo combinado com o fornecedor.
6. **Marque as duas datas no calendário**, com folga: 13 de abril e 13 de outubro de 2027. Junho de 2027 já tem outro prazo da Meta para quem usa a API no Brasil e ainda paga em dólar, a [cobrança em reais](/whatsapp-api-cobranca-em-reais-migracao); dá para tratar os dois assuntos na mesma conversa com o fornecedor.

## Onde a Spolaor entra

Se as promoções e os avisos da sua empresa dependem de um sistema ligado ao WhatsApp e você não sabe por onde eles saem, a [automação de processos](https://www.spolaortecnologia.com.br/automacao) começa justamente por esse levantamento: o que é enviado, por qual caminho e o que quebra se a regra mudar. E, se a ideia é colocar um [atendimento com IA no WhatsApp](https://www.spolaortecnologia.com.br/atendimento-ia) na API oficial, o projeto já pode considerar que, se um dia houver campanhas pelo mesmo número, elas terão de sair pela Marketing Messages API.
