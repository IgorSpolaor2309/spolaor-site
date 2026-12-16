---
{
  "titulo": "Atendimento com IA no WhatsApp: o que as regras da Meta exigem e quando passar para uma pessoa",
  "descricao": "Na API do WhatsApp, a Meta permite IA no atendimento, mas exige caminho claro para uma pessoa ou outro canal. O que dizem as regras e o que conferir.",
  "status": "publicado",
  "publicadoEm": "2026-12-16T08:50:00-03:00",
  "atualizadoEm": "2026-12-16T08:50:00-03:00",
  "turno": "2026-12-16-manha",
  "servicos": ["atendimento", "automacao"],
  "fontes": [
    {
      "titulo": "Política de Mensagens do WhatsApp Business (WhatsApp, última atualização em 23 de setembro de 2026)",
      "url": "https://business.whatsapp.com/policy?lang=pt_BR",
      "consultadoEm": "2026-12-16",
      "trecho": "You may use automation when responding during the 24-hour window, but must also have available prompt, clear, and direct escalation paths. These escalation paths include: Transferência para um agente humano na conversa Número de telefone E-mail"
    },
    {
      "titulo": "Meta Terms for WhatsApp Business Platform (Meta, Last Modified: September 23, 2026)",
      "url": "https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform",
      "consultadoEm": "2026-12-16",
      "trecho": "Notwithstanding the foregoing, you may retain an AI Provider as your Solution Provider."
    },
    {
      "titulo": "New pricing policy for AI Providers leveraging the WhatsApp Business Platform (Meta for Developers, atualizada em 15 de dezembro de 2026)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers",
      "consultadoEm": "2026-12-16",
      "trecho": "This page is specific to “AI Providers” using the WhatsApp Business Platform. This does NOT change how Meta charges all other businesses using the WhatsApp Business Platform."
    }
  ],
  "historico": [
    { "em": "2026-12-16T08:50:00-03:00", "turno": "2026-12-16-manha", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Sim, a empresa pode usar inteligência artificial para responder clientes no WhatsApp, inclusive pela API oficial. A regra da Meta que proíbe "provedores de IA" mira, pela leitura dos termos, quem oferece a IA como o próprio produto (como um assistente que conversa sobre qualquer assunto), e não a empresa que usa IA para atender os próprios clientes; quem decide cada caso, segundo os termos, é a Meta. Mas, para quem usa a API, a política do WhatsApp Business põe uma condição para a automação: o cliente precisa ter um caminho imediato, claro e direto para falar com uma pessoa ou com outro canal de atendimento. Abaixo, o que dizem os documentos oficiais e como transformar isso em regras práticas para o seu atendimento.

## O que a política do WhatsApp Business diz sobre automação

A [Política de Mensagens do WhatsApp Business](https://business.whatsapp.com/policy?lang=pt_BR), com última atualização em 23 de setembro de 2026, vale para o app WhatsApp Business e para a Plataforma do WhatsApp Business (a API). Na parte específica da plataforma, ela diz que a empresa pode usar automação ao responder dentro da janela de 24 horas, "but must also have available prompt, clear, and direct escalation paths" (mas precisa ter caminhos de escalonamento imediatos, claros e diretos). A página lista como exemplos desses caminhos:

- transferência para um agente humano na própria conversa;
- número de telefone;
- e-mail;
- suporte na web, no site da empresa;
- visita à loja (por exemplo, uma loja física ou agência bancária);
- formulário de suporte.

Ou seja, a política não exige que uma pessoa assuma a conversa dentro do próprio WhatsApp: telefone, e-mail ou formulário também aparecem na lista. O que ela não aceita, pela leitura do texto, é a automação sem saída, em que o cliente fica preso numa conversa com o robô sem saber como chegar a alguém.

A mesma política traz outras regras que pesam no desenho de um atendimento com IA:

- **Janela de 24 horas.** A empresa pode responder sem modelo de mensagem dentro da janela de atendimento de 24 horas, que é reiniciada a cada nova mensagem do cliente. Fora dela, só pode enviar modelos de mensagem aprovados. Na prática, a IA não pode "puxar conversa" com o cliente depois de um dia de silêncio com texto livre.
- **Dados sensíveis.** A política pede que a empresa não divulgue nem peça às pessoas números completos de cartão de pagamento, de conta financeira, de documentos de identidade ou outras informações confidenciais. Uma IA que, para "agilizar", pede o número do cartão no chat está fora da regra.
- **Contato de suporte no perfil.** O perfil do WhatsApp Business deve ter informações de contato do suporte ao cliente: e-mail, site ou telefone, corretos e atualizados.
- **Quem pede para parar.** A empresa deve respeitar o pedido de quem não quer mais receber mensagens, feito dentro ou fora do WhatsApp. Sobre como registrar isso, veja [cliente pediu para sair das promoções no WhatsApp](/cliente-pediu-para-sair-das-promocoes-whatsapp).

## A proibição de "provedores de IA": a quem ela se aplica

Segundo a página da Meta sobre provedores de IA, os termos da plataforma do WhatsApp Business restringem desde 15 de janeiro de 2026 o uso da API por "provedores de IA". Na versão em vigor dos [Meta Terms for WhatsApp Business Platform](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform) (última modificação em 23 de setembro de 2026), a seção 4.7 proíbe provedores e desenvolvedores de tecnologias de inteligência artificial de usar a plataforma para oferecer essas tecnologias quando elas são a funcionalidade principal ("primary (rather than incidental or ancillary) functionality"), conforme a Meta determinar.

Três pontos dessa seção interessam a quem contrata atendimento com IA:

1. **O que importa é a função principal.** Pela nossa leitura, quando a IA é um meio para atender os clientes da empresa (tirar dúvidas, marcar horário, encaminhar pedido), ela tende a ser acessória ao negócio, e não o produto. Mas os termos dizem que essa avaliação cabe à Meta. A [página da Meta sobre a cobrança de provedores de IA](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers), atualizada em 15 de dezembro de 2026, descreve esses provedores como desenvolvedores de grandes modelos de linguagem, plataformas de IA generativa e assistentes de IA de uso geral, e diz que a política "does NOT change how Meta charges all other businesses" (não muda a cobrança das demais empresas que usam a plataforma).
2. **O fornecedor pode ser uma empresa de IA.** Os termos dizem expressamente que a empresa pode contratar um provedor de IA como seu provedor de solução ("you may retain an AI Provider as your Solution Provider").
3. **Os dados das conversas não podem treinar outra IA além de um modelo exclusivo da empresa.** A mesma seção proíbe deixar que dados da plataforma, inclusive anônimos, agregados ou derivados, sejam usados para criar, desenvolver, treinar ou melhorar sistemas de IA. A exceção é o ajuste fino de um modelo de uso exclusivo da empresa, desde que isso não sirva para treinar ou melhorar outros modelos.

E o Brasil? A página da Meta lista o Brasil (+55) entre os mercados em que a Meta diz ser legalmente obrigada a permitir que provedores de IA enviem mensagens de serviço a usuários, com cobrança desde 11 de março de 2026. Pela descrição da página, isso trata de assistentes de uso geral oferecidos por empresas de IA, não do atendimento de uma pequena empresa. Para o seu negócio, a cobrança continua a da [tabela geral da API](/whatsapp-api-cobranca-mensagens-de-servico).

## O que perguntar ao fornecedor de atendimento com IA

Com base nesses documentos, recomendamos levar estas perguntas para a conversa com quem vai montar ou vender a solução:

- **Como o cliente chega a uma pessoa?** Por palavra-chave ("atendente"), por botão, por número de telefone informado na conversa? Em quanto tempo alguém da equipe vê o pedido?
- **O que acontece fora do horário da equipe?** Se ninguém pode assumir à noite, a IA precisa dizer isso e oferecer outro caminho (telefone, e-mail, formulário) ou o horário em que uma pessoa retorna.
- **Para onde vão os dados das conversas?** Peça por escrito que eles não sejam usados para criar, treinar ou melhorar nenhum modelo de IA além de um de uso exclusivo da sua empresa, como pedem os termos da Meta, e que o fornecedor diga onde ficam guardados e por quanto tempo. Isso também conversa com a sua [política de privacidade](/aviso-de-privacidade-no-site-da-empresa).
- **A IA pede algum dado que a política proíbe?** Confira os fluxos de pagamento e de cadastro: nada de número completo de cartão, de conta ou de documento pelo chat.
- **Quem responde se a IA errar?** Os termos dizem que a empresa é responsável por todas as atividades que acontecem nas suas contas. Na prática, o que a IA diz em nome da empresa é a empresa dizendo.

## Quando passar a conversa para uma pessoa

A política exige o caminho; quando usá-lo é decisão do negócio. Na maioria dos casos, recomendamos que a IA transfira (ou ofereça a transferência) quando:

- **o cliente pede.** "Quero falar com alguém" não deve gerar uma nova tentativa de resposta automática;
- **é reclamação, cancelamento ou cobrança contestada.** São conversas em que errar o tom ou a informação custa caro e que, em geral, precisam de registro;
- **a resposta depende de avaliação:** orçamento fora do padrão, exceção à política de troca, caso clínico, negociação de valor;
- **a IA não encontra a resposta nas informações que recebeu**, em vez de improvisar;
- **o cliente repete a mesma pergunta** ou mostra irritação, sinal de que a automação não está resolvendo.

Um exemplo, como ilustração: imagine uma clínica de estética em que a IA responde sobre horários, preços de tabela e preparo para procedimentos, e marca a avaliação. Se a paciente relata uma reação depois de um procedimento, a IA não tenta orientar: avisa que uma pessoa da equipe vai responder, diz até que horário isso acontece e deixa o telefone da clínica. A conversa entra numa fila que alguém confere várias vezes ao dia.

Se a sua empresa é obrigada a seguir o decreto do SAC, há regras próprias sobre atendimento humano; explicamos a quem ele se aplica em [novo decreto do SAC: ele vale para a minha empresa?](/novo-decreto-do-sac-vale-para-minha-empresa).

## API própria ou o agente do app?

A política de mensagens cobre o app WhatsApp Business e a API. A exigência do caminho para uma pessoa está na parte específica da plataforma (a API), mas as regras gerais, como não pedir dados sensíveis, manter o contato de suporte no perfil e respeitar quem pede para parar, valem também para o app. Se você atende pelo app no celular, a própria Meta oferece um agente de IA, com regras e limites próprios, que detalhamos em [agente de IA da Meta no WhatsApp Business](/agente-de-ia-da-meta-no-whatsapp-business). A diferença entre usar o app e conectar o número a um sistema está em [WhatsApp Business no celular e API no mesmo número](/whatsapp-business-no-celular-e-api-no-mesmo-numero).

Se você quer uma IA que responda com as informações do seu negócio, registre os pedidos e passe a conversa para a equipe no momento certo, conheça o [atendimento com IA no WhatsApp](https://www.spolaortecnologia.com.br/atendimento-ia) da Spolaor. Se a transferência para a equipe precisa cair num lugar organizado (fila, responsável, retorno), isso entra na [automação de processos](https://www.spolaortecnologia.com.br/automacao).

## Resumo para conferir hoje

1. O cliente consegue chegar a uma pessoa, ou a outro canal, de forma rápida e clara? (Recomendamos que esse caminho esteja disponível em qualquer ponto da conversa.)
2. Fora do horário da equipe, a IA avisa e oferece outro caminho?
3. A IA evita pedir número de cartão, de conta ou de documento?
4. O perfil do WhatsApp tem e-mail, site ou telefone de suporte atualizados?
5. Está escrito, no contrato com o fornecedor, que os dados das conversas não treinam nenhum modelo além de um de uso exclusivo da sua empresa?

Este texto resume documentos públicos da Meta consultados em 16 de dezembro de 2026. A política informa que pode ser atualizada sem aviso prévio, salvo quando a lei exigir, então vale conferir as páginas originais antes de tomar decisões.
