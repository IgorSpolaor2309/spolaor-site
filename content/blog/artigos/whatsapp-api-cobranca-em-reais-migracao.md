---
{
  "titulo": "API do WhatsApp cobrada em reais: o que a sua empresa precisa conferir até 30 de junho de 2027",
  "descricao": "A Meta passou a faturar a API do WhatsApp em reais no Brasil e vai parar de entregar mensagens de contas em dólar em julho de 2027. Veja quem precisa agir.",
  "status": "publicado",
  "publicadoEm": "2026-12-14T08:45:00-03:00",
  "atualizadoEm": "2026-12-14T08:45:00-03:00",
  "turno": "2026-12-14-manha",
  "servicos": ["atendimento", "consultoria"],
  "fontes": [
    {
      "titulo": "Preços na Plataforma do WhatsApp Business, seção Localização da cobrança para o Brasil (Meta for Developers, documentação oficial)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      "consultadoEm": "2026-12-14",
      "trecho": "Lembramos que os clientes qualificados precisam migrar todas as contas de mensagens do portfólio empresarial para BRL até 30 de junho de 2027 para evitar interrupções, já que a partir de 1º de julho de 2027, a Meta não entregará mais mensagens de contas que não sejam de BRL de clientes qualificados."
    },
    {
      "titulo": "Sobre a localização de cobrança no Brasil para clientes de mensagens do WhatsApp Business que usam o faturamento mensal (Central de Ajuda para Empresas da Meta)",
      "url": "https://www.facebook.com/business/help/4344414845795884",
      "consultadoEm": "2026-12-14",
      "trecho": "Todas as faturas emitidas pelo Facebook Brasil devem ser pagas localmente usando o boleto bancário emitido com a fatura. Em caso de atraso no pagamento do boleto, será cobrada uma multa de 10% e juros de 1% ao mês."
    },
    {
      "titulo": "Change billing currency via API (Meta for Developers, documentação oficial, atualizada em 26/11/2026)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/change-billing-currency",
      "consultadoEm": "2026-12-14",
      "trecho": "Your business phone numbers stay where they are. They belong to the WhatsApp account hierarchy, and the new Messaging account is linked to that same hierarchy, so nothing about the numbers changes. Coexistence and Authorized Agents Messaging accounts are not eligible for migration via this API."
    }
  ],
  "historico": [
    { "em": "2026-12-14T08:45:00-03:00", "turno": "2026-12-14-manha", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Se a sua empresa usa a API oficial do WhatsApp (a WhatsApp Business Platform, a que fica por trás de sistemas de atendimento, robôs e agentes de IA) e paga a Meta em dólar, há um prazo marcado: **30 de junho de 2027**. A partir de 1º de julho de 2027, a Meta deixa de entregar as mensagens das contas que não estiverem em reais (BRL) dos clientes que ela chama de "qualificados" no Brasil. A regra trata das contas de mensagens da API, não do aplicativo WhatsApp Business usado sozinho no celular.

A boa notícia é que há seis meses e meio para resolver, e a troca não muda o número de telefone. O risco é ela ficar entre a empresa e o fornecedor do sistema, sem ninguém combinar de quem é a tarefa. Abaixo, o que a Meta publicou e o que conferir.

## O que a Meta mudou

Segundo a [página oficial de preços da plataforma](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), consultada em 14 de dezembro de 2026, a cobrança local para o Brasil começou a ser liberada em 1º de julho de 2026 e, desde 16 de julho, todos os provedores de soluções e empresas integradas diretamente que se qualificam podem criar contas de mensagens em reais. As cobranças dessas contas são faturadas em reais pela empresa local da Meta, o Facebook Brasil.

A [Central de Ajuda para Empresas da Meta](https://www.facebook.com/business/help/4344414845795884) detalha o resto, num artigo voltado a empresas com endereço registrado no Brasil que pagam por faturamento mensal (linha de crédito):

- **Quem já é cliente** e tem contas em dólar continua sendo faturado em dólar pela Meta Platforms Inc. até migrar. Desde 1º de julho de 2026, só pode criar contas novas em reais.
- **Quem chegou depois de 1º de julho de 2026** só consegue criar contas em reais.
- **A fatura em reais é emitida pela Facebook Serviços Online do Brasil Ltda** e paga por boleto emitido junto com ela. Se o boleto atrasar, a Meta informa multa de 10% e juros de 1% ao mês.
- **A partir de 1º de julho de 2027**, mensagens de contas que não sejam em reais deixam de ser entregues. Por isso, o portfólio empresarial precisa ter só contas em reais até lá.

## Quem precisa agir

A Meta define como "clientes qualificados" os provedores de soluções e as empresas integradas diretamente cujo país "Vendido para" (Sold-To), na Central de Cobrança da Meta, é o Brasil. As duas condições contam juntas: o tipo de cliente e o país "Vendido para". A Central de Ajuda também diz que a moeda da conta depende da pessoa jurídica usada para criá-la. Na prática:

- **Se a sua empresa usa a API sem provedor de soluções** (integração direta, com sistema próprio ou feito sob encomenda) e o país "Vendido para" dela na Central de Cobrança é o Brasil, ela está no grupo descrito pela Meta, e a migração é responsabilidade sua. Confira em que moeda está cada conta de mensagens.
- **Se você usa a API por meio de um fornecedor** (um provedor de soluções), a regra alcança o fornecedor quando o "Vendido para" dele é o Brasil. Se a conta e a forma de pagamento estão em nome da sua empresa, confirme com ele qual pessoa jurídica aparece na Central de Cobrança e como as suas contas serão tratadas. Se a conta não for migrada, quem fica sem mensagens a partir de julho de 2027 é o seu atendimento; peça a resposta por escrito.
- **Se você não sabe** quem paga a Meta pelas suas mensagens, essa é a primeira coisa a descobrir. Verifique se o contrato com o fornecedor fala da cobrança da Meta ou só do sistema.

## O que acontece com o número, os modelos e o histórico

A [documentação da migração de moeda](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/change-billing-currency), atualizada pela Meta em 26 de novembro de 2026, explica como a troca funciona quando é feita pela API criada para isso. Em resumo:

- **O número não muda.** A migração cria uma nova conta de mensagens, na moeda nova, ligada à mesma estrutura da conta do WhatsApp. Os números de telefone continuam onde estão.
- **Os modelos de mensagem vão junto**, com os fluxos (Flows) que eles usam. Fluxos que nenhum modelo usa não são migrados. A Meta avisa que modelos em formato desatualizado podem não migrar e que os modelos ganham identificadores novos na conta nova; se algum sistema seu envia modelos pelo identificador, ele precisa ser ajustado.
- **O histórico fica para trás.** Os relatórios de envio, entrega, custo e volume anteriores continuam na conta antiga, e os dados novos aparecem na conta nova. Se você acompanha custo por mês, guarde os números de antes da troca.
- **A nova conta precisa de forma de pagamento** antes de a migração ser concluída. A linha de crédito pode ser anexada pela própria API; o cartão de crédito precisa ser cadastrado à mão no Gerenciador de Negócios.
- **Contas em coexistência ficam de fora dessa API.** Coexistência é quando o mesmo número funciona no aplicativo WhatsApp Business do celular e na API ao mesmo tempo (explicamos em [WhatsApp Business no celular e API no mesmo número](/whatsapp-business-no-celular-e-api-no-mesmo-numero)). A documentação diz que essas contas não podem ser migradas por essa API. Ela não diz, nessa página, qual é o caminho para elas. Se for o seu caso, pergunte ao fornecedor como ele vai fazer a troca antes de junho.

## E o preço por mensagem, muda?

A forma de cobrar não muda com a moeda: a Meta continua cobrando por mensagem entregue, com as regras que explicamos em [mensagens de serviço na API do WhatsApp voltaram a ser cobradas](/whatsapp-api-cobranca-mensagens-de-servico).

Sobre os valores: a página de preços anuncia uma atualização de tabelas para 1º de janeiro de 2027, mas a descrição cita mudanças nas tabelas em dólar, rupia indiana e rupia indonésia e nas tarifas da Colômbia, não no Brasil. Conferimos as planilhas oficiais em reais linkadas na página: para mensagens enviadas a números do Brasil, a tabela de 1º de janeiro de 2027 traz os mesmos valores da tabela em vigor desde 1º de outubro de 2026, na tarifa de lista, R$ 0,3217 por mensagem de marketing e R$ 0,035 por mensagem de utilidade, autenticação ou serviço (no serviço, acima da faixa gratuita; utilidade e autenticação podem ter desconto por volume). Tabelas podem mudar de novo: pelo calendário publicado na mesma página, a Meta só atualiza preços no primeiro dia de cada trimestre (1º de janeiro, 1º de abril, 1º de julho ou 1º de outubro), com aviso prévio. Vale conferir a página antes de cada orçamento.

O que muda de fato é quem emite a cobrança e em que moeda. Para quem paga por linha de crédito (faturamento mensal), a Central de Ajuda informa fatura do Facebook Brasil em reais, paga por boleto. Como isso afeta impostos e a contabilidade da sua empresa é pergunta para o seu contador; a página da Meta não trata desse ponto.

## O que conferir agora

1. **Descubra quem paga a Meta.** Procure no contrato ou pergunte ao fornecedor: a conta do WhatsApp Business está no portfólio da sua empresa, com forma de pagamento sua, ou na estrutura do fornecedor?
2. **Veja a moeda de cada conta de mensagens.** Se a cobrança é sua, confira na Central de Cobrança da Meta qual pessoa jurídica e qual país aparecem como "Vendido para" e em que moeda está cada conta de mensagens.
3. **Peça ao fornecedor uma data.** Pergunte se ele já migrou as contas para reais e, se não, quando vai migrar, se haverá algum intervalo sem envio e o que ele precisa de você (acesso de administrador, forma de pagamento).
4. **Se usa coexistência, trate como caso à parte.** A API de migração não serve para essas contas; pergunte qual será o procedimento.
5. **Ajuste o financeiro.** Se a sua empresa paga por linha de crédito, a fatura em reais vem com boleto, que tem vencimento, multa e juros. Combine quem recebe a fatura, quem paga e quem confere.
6. **Guarde os relatórios antigos** de custo e volume antes da migração, se usa esses números para acompanhar o atendimento.
7. **Marque a data no calendário** com folga. Recomendamos não deixar para junho: a troca envolve fornecedor, acesso ao portfólio e forma de pagamento, e cada um pode atrasar.

Imagine, como ilustração, uma clínica que contratou em 2025 um sistema de agendamento com lembretes pelo WhatsApp, com a conta da Meta ainda cobrada em dólar, e em que ninguém combinou quem cuida disso. Se a conta não for migrada, em 1º de julho de 2027 os lembretes simplesmente param de chegar, e o primeiro sinal é o aumento de faltas. Uma conversa com o fornecedor em janeiro evita isso.

## Onde a Spolaor entra

Se a sua empresa atende pelo WhatsApp com sistema ou robô e não sabe como está a conta na Meta, podemos ajudar a levantar a situação numa [consultoria em tecnologia](https://www.spolaortecnologia.com.br/consultoria). E, se você está pensando em colocar um [atendimento com IA no WhatsApp](https://www.spolaortecnologia.com.br/atendimento-ia) ligado à API oficial, a cobrança da Meta entra na conversa desde o começo.
