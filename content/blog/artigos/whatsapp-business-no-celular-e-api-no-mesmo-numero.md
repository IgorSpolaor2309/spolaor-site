---
{
  "titulo": "WhatsApp Business no celular e API no mesmo número: o que continua no app e o que muda ao conectar um sistema",
  "descricao": "Dá para ligar o número do WhatsApp Business a um sistema sem largar o app. Veja o que continua no celular, o que é desligado e como fica a cobrança das mensagens.",
  "status": "publicado",
  "publicadoEm": "2026-12-04T08:50:00-03:00",
  "atualizadoEm": "2026-12-04T08:50:00-03:00",
  "turno": "2026-12-04-manha",
  "servicos": ["atendimento", "sistemas"],
  "fontes": [
    {
      "titulo": "Onboard WhatsApp Business app users (Meta for Developers, documentação da WhatsApp Business Platform)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users",
      "consultadoEm": "2026-12-04",
      "trecho": "After a business customer chooses this option and onboards successfully, they can use your app to send high volumes of messages. They can still send messages on a one-to-one basis using the WhatsApp Business app, and WhatsApp keeps messaging history between both apps in sync."
    },
    {
      "titulo": "Pricing on the WhatsApp Business Platform (Meta for Developers)",
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      "consultadoEm": "2026-12-04",
      "trecho": "Non-template messages (\"type\":\"text\", \"type\":\"image\", and so on) can only be sent in an open 24-hour customer service window, which opens and resets with each user message."
    },
    {
      "titulo": "API solutions for WhatsApp Business App Users (Meta, material explicativo de preços em PDF)",
      "url": "https://developers.facebook.com/resources/API-solutions-for-WhatsApp-Business-App-users.pdf",
      "consultadoEm": "2026-12-04",
      "trecho": "Messages sent from the WhatsApp Business app itself, will remain free (same as today), and messages sent from the API Partner Platform will be charged based on the existing API pricing model (same as today)."
    }
  ],
  "historico": [
    { "em": "2026-12-04T08:50:00-03:00", "turno": "2026-12-04-manha", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Sim: a Meta permite que um número que já está no aplicativo WhatsApp Business seja conectado à API oficial (a Cloud API) **sem sair do app**. Depois da conexão, a equipe continua conversando pelo celular, um sistema (de atendimento, CRM ou agente de IA) passa a enviar e receber pelo mesmo número, e o WhatsApp mantém o histórico sincronizado entre os dois. O que muda é o que fica desligado no app, o que o sistema não enxerga e quanto custa cada mensagem, dependendo de onde ela sai.

Tudo o que está abaixo vem da documentação da Meta para desenvolvedores, consultada em 4 de dezembro de 2026: a página [Onboard WhatsApp Business app users](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users), que trata justamente desse caso (a própria página diz que em canais de suporte e documentação de parceiros ele aparece com o nome de "Coexistence", coexistência), a [página de preços da plataforma](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) e um PDF explicativo de preços que a Meta indica nessa documentação. São textos em inglês escritos para empresas que fazem a integração, não para o dono do número; aqui está a parte que interessa a quem vai decidir.

## Por que isso importa para quem já atende pelo app

Para muita empresa pequena, a dúvida antes de contratar um sistema é se vai ser preciso trocar de número ou largar o app. Isso pesa, porque o número já é conhecido dos clientes, a equipe sabe usar o app e há muita conversa guardada ali.

Com a conexão do número do app à API, dá para manter o atendimento pessoa a pessoa no celular e, ao mesmo tempo, usar um sistema para o que o app não faz bem: registrar cada contato num CRM, mandar confirmações e lembretes automáticos, colocar um agente de IA para responder perguntas frequentes ou dividir o atendimento entre várias pessoas com controle de quem respondeu o quê.

## Como a conexão é feita

A empresa não faz isso sozinha nas configurações do app. A documentação descreve um fluxo de cadastro (o *Embedded Signup*) oferecido por um parceiro da Meta, que precisa ser *Solution Partner* ou *Tech Provider*. Em resumo:

1. No fluxo do parceiro, a empresa escolhe conectar a conta que já tem no WhatsApp Business app e informa o número.
2. O WhatsApp mostra um código de verificação; a empresa recebe no app uma mensagem da conta oficial do Facebook Business, toca em conectar e confirma.
3. No mesmo passo, o app dá à empresa a opção de **compartilhar o histórico de conversas** com o parceiro.
4. A empresa cola o código e termina o cadastro.

Alguns pontos práticos que a documentação traz:

- O app precisa estar na versão **2.24.17 ou superior**.
- Depois da conexão, o parceiro tem **24 horas** para sincronizar contatos e histórico. Se não fizer, a conexão precisa ser desfeita e o processo, refeito. A Meta orienta o parceiro a pedir que a empresa deixe o app aberto durante a sincronização, que pode levar alguns minutos.
- A sincronização traz os contatos que têm WhatsApp e, se a empresa autorizar o compartilhamento do histórico, as conversas individuais dos últimos seis meses. Pelo que descreve a documentação, os arquivos de mídia só vêm para mensagens dos 14 dias anteriores à conexão. **Conversas em grupo não são sincronizadas.**
- Se a empresa já trabalhou com outro parceiro e ainda compartilha a linha de crédito antiga, pode aparecer um erro na troca, que o novo parceiro precisa resolver.

A página consultada não traz lista de países em que o recurso está ou não disponível. Antes de contratar, peça ao fornecedor que confirme que a conexão do número do app funciona para o seu número e que ele está habilitado para oferecê-la.

## O que continua igual no app

As conversas individuais continuam no app, com as restrições da seção seguinte. Além delas, segundo a tabela de recursos da documentação, ficam **sem mudança** no aplicativo:

- contatos;
- grupos;
- chamadas de voz e vídeo;
- catálogo, pedidos e status;
- ferramentas de mensagem: mensagem de saudação, mensagem de ausência, respostas rápidas, etiquetas e mensagens de marketing do próprio app;
- perfil comercial (nome, endereço, site) e canais.

Um detalhe que costuma passar despercebido: quase tudo dessa lista funciona **só no app**. A mesma tabela marca esses recursos do app (chamadas, catálogo, etiquetas, respostas rápidas, mensagem de ausência, perfil comercial) como não suportados na Cloud API, ou seja, o que está configurado no app não passa para o sistema. Assim, as etiquetas que a equipe usa no celular não viram automaticamente campos do sistema, e a mensagem de ausência configurada no app não substitui uma regra de resposta no sistema. Se a organização do atendimento depende de etiquetas, vale combinar com o fornecedor como isso será refeito do lado do sistema.

## O que é desligado no app

A documentação lista quatro recursos que são desligados quando o número é conectado:

- **mensagens temporárias** são desativadas;
- **visualização única** é desativada;
- **localização em tempo real** é desativada;
- **listas de transmissão** são desativadas: não dá para criar novas, e as existentes ficam só para leitura.

Este último é o que mais pesa para comércio que avisa promoções por lista de transmissão. A tabela mantém sem mudança a ferramenta de mensagens de marketing do próprio app, mas a lista de transmissão deixa de existir. Se os envios para muitos clientes de uma vez forem feitos pelo sistema, eles usam modelos de mensagem aprovados e cobrados conforme a tabela da Meta, com o cuidado de respeitar quem pediu para não receber (veja [como registrar quem saiu das promoções](/cliente-pediu-para-sair-das-promocoes-whatsapp)).

## Aparelhos vinculados

O app permite vincular até quatro aparelhos "acompanhantes" (computador, tablet). Na conexão com a API, **todos são desvinculados**, e a empresa pode vinculá-los de novo depois. A documentação informa que o WhatsApp para Windows e o WhatsApp para WearOS não são compatíveis com esse modo. Se a recepção atende pelo aplicativo do WhatsApp no Windows, recomendamos resolver isso antes, por exemplo passando a atender pela tela do próprio sistema de atendimento ou por outro acesso que o fornecedor confirme ser compatível.

## Quanto custa: depende de onde a mensagem sai

Esta é a regra que mais confunde, e a documentação é clara sobre ela:

- **Mensagem enviada pelo app do celular continua gratuita**, como antes.
- **Mensagem enviada pelo sistema** (pela API) segue a [tabela de preços da plataforma](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).

As mensagens enviadas pelo app também não estão sujeitas à janela de atendimento de 24 horas e não abrem, estendem nem afetam as janelas da API. Já pela API valem as regras de sempre: resposta livre (texto, imagem) só dentro da janela de 24 horas que se abre a cada mensagem do cliente; fora dela, só modelo de mensagem aprovado. A Meta não cobra as primeiras 1.000 mensagens de serviço por mês de cada número; os modelos, em regra, são cobrados conforme a categoria (marketing, utilidade, autenticação), com as exceções descritas na página de preços. Explicamos essa conta em detalhe em [mensagens de serviço na API do WhatsApp](/whatsapp-api-cobranca-mensagens-de-servico).

Uma regra que a documentação destaca: se o cliente mandou mensagem **pouco antes** da conexão, o sistema só pode responder com um modelo, porque a janela de atendimento da API ainda não foi aberta. A resposta livre pelo sistema só vale para mensagens que chegarem depois de conectado. Pelo app, a equipe continua podendo responder normalmente.

O PDF de preços da Meta observa ainda que o envio de modelos de mensagem não é feito pela interface do app: modelos só saem pelo sistema.

## Como desfazer

Se não der certo, a empresa desconecta pelo próprio app. A documentação, em inglês, descreve o caminho como **Settings > Account > Business Platform > Disconnect Account** (os nomes no app em português podem ser diferentes). O parceiro não consegue fazer esse desligamento pela API quando o número está nos dois lugares.

## Para quem isso costuma fazer sentido

Recomendamos considerar a conexão quando:

- o número já é conhecido dos clientes e trocar de número seria um problema;
- a equipe quer continuar respondendo pelo celular, mas precisa que os contatos e o histórico fiquem registrados num sistema;
- há mensagens que se repetem e poderiam sair automaticamente (confirmação de horário, aviso de pedido pronto, lembrete);
- a empresa quer testar um agente de IA no atendimento sem tirar as pessoas da conversa.

Pode não fazer sentido quando o negócio depende das listas de transmissão do app, quando o atendimento é todo feito pelo WhatsApp no Windows, ou quando o volume é pequeno e o app, com etiquetas e respostas rápidas, já dá conta. Se a dúvida é sobre o agente de IA que a própria Meta oferece dentro do app, explicamos o que ele faz em [agente de IA da Meta no WhatsApp Business](/agente-de-ia-da-meta-no-whatsapp-business).

## Antes de conectar, confira

1. Versão do app (2.24.17 ou superior) e se o fornecedor é parceiro da Meta habilitado para conectar números do app.
2. Se o número está ligado a algum parceiro antigo.
3. Se a equipe usa listas de transmissão, mensagens temporárias ou o WhatsApp no Windows, e o que vai substituir cada um.
4. Como as etiquetas e respostas rápidas do app serão refeitas no sistema.
5. Quem vai deixar o app aberto no dia da conexão, para a sincronização terminar dentro das 24 horas.
6. Quais mensagens vão sair pelo sistema (e entram na conta da Meta) e quais continuam pelo celular.

Se a ideia é conectar o WhatsApp a um atendimento com IA ou a um CRM sem perder o número e o histórico, a Spolaor pode ajudar a planejar a integração e o que muda na rotina da equipe: conheça o [atendimento com IA no WhatsApp](https://www.spolaortecnologia.com.br/atendimento-ia) e os [sistemas e CRM sob medida](https://www.spolaortecnologia.com.br/sistemas).
