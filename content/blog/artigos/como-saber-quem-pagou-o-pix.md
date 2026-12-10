---
{
  "titulo": "Como saber quem pagou o Pix: QR Code fixo, QR Code por venda e baixa automática",
  "descricao": "Por que o QR Code fixo no balcão dificulta saber quem pagou, como o identificador da transação (txid) resolve e o que perguntar ao banco antes de automatizar.",
  "status": "publicado",
  "publicadoEm": "2026-12-10T08:50:00-03:00",
  "atualizadoEm": "2026-12-10T08:50:00-03:00",
  "turno": "2026-12-10-manha",
  "servicos": ["automacao", "sistemas"],
  "fontes": [
    {
      "titulo": "Manual de Padrões para Iniciação do Pix, versão 2.10.0 (Banco Central do Brasil, Regulamento Pix)",
      "url": "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf",
      "consultadoEm": "2026-12-10",
      "trecho": "Como todas as transações terão o mesmo txid, a capacidade de conciliação posterior é limitada"
    },
    {
      "titulo": "Comprovante de Pix falso: como identificar esse golpe? (Blog Nubank, publicado em 2022, atualizado em 2025)",
      "url": "https://blog.nubank.com.br/comprovante-de-pix-falso-como-identificar-esse-golpe/",
      "consultadoEm": "2026-12-10",
      "trecho": "não conclua a venda ou entregue o produto até certificar o seu saldo e extrato e identificar que o valor realmente foi depositado em sua conta."
    }
  ],
  "historico": [
    { "em": "2026-12-10T08:50:00-03:00", "turno": "2026-12-10-manha", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Para saber quem pagou cada Pix sem ficar caçando valores no extrato, cada cobrança precisa sair com uma identificação própria. No Pix, essa identificação existe e tem nome: é o **identificador da transação**, o txid. Quando a empresa gera um QR Code (ou um "Pix Copia e Cola") para cada venda, pedido ou mensalidade, com um txid diferente, o pagamento volta com essa marca, e dá para ligar o dinheiro recebido à cobrança certa. Com um QR Code fixo no balcão ou só com a chave Pix, todo mundo paga "a mesma coisa", e a conferência vira trabalho manual.

Este texto é para quem recebe muitos Pix por dia (loja, restaurante, prestador de serviço, escola, clínica) e ainda descobre quem pagou olhando o extrato e os prints enviados pelo WhatsApp. As regras técnicas citadas vêm do [Manual de Padrões para Iniciação do Pix](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf), documento do Banco Central que faz parte do Regulamento Pix (versão 2.10.0, consultada em 10 de dezembro de 2026).

## Por que o extrato sozinho não resolve

O problema aparece quando o volume cresce. Dois clientes pagam R$ 80,00 na mesma hora; o pagamento sai da conta do marido e o pedido está no nome da esposa; alguém manda o print de um Pix que não caiu. Quem confere precisa adivinhar qual pagamento é de qual pedido, e isso toma tempo todos os dias.

Sobre o print, vale cautela: comprovante enviado por mensagem não confirma o crédito. O blog do Nubank, em texto sobre o golpe do comprovante falso, recomenda que, se o vendedor suspeitar do comprovante, não conclua a venda nem entregue o produto "até certificar o seu saldo e extrato e identificar que o valor realmente foi depositado em sua conta", e lembra que o comprovante de um Pix **agendado** não garante o pagamento, porque o agendamento pode ser cancelado. O próprio manual do Banco Central, nos exemplos de pagamento com QR Code, prevê que o recebedor confirme o crédito no aplicativo do banco ou de forma automatizada, consultando o banco.

## Os três jeitos de cobrar e o que cada um permite conferir

O manual descreve os tipos de QR Code do Pix e, num anexo, casos de uso com as respectivas limitações. Em resumo:

### QR Code fixo (estático), igual para todos

É o QR Code impresso perto do caixa, com a chave Pix e, às vezes, um valor. O QR Code estático tem só cinco configurações: a chave, que é obrigatória, e, como opcionais, o identificador da transação, um campo de texto livre, o valor e um dado usado no Pix Saque.

Quando o QR Code é o mesmo para todos os clientes e não tem valor definido, o manual é direto: "Como todas as transações terão o mesmo txid, a capacidade de conciliação posterior é limitada". Para esse caso, ele diz que a conciliação, se necessária, "só pode ser feita de forma bem simplificada, sem a possibilidade de tratar transações em paralelo". Na prática, o caixa olha o último pagamento que entrou e o valor pago. Funciona com fila pequena; com dois clientes pagando ao mesmo tempo, não.

Um uso que o manual cita para produtos padronizados, vendidos a preço fixo: imprimir **um QR Code fixo por produto**, cada um com valor definido e txid próprio (associado, por exemplo, ao código do produto). Segundo o manual, isso permite algum controle posterior, como saber quantos de cada item foram vendidos, consultando o extrato ou a API Pix do banco.

### QR Code gerado na hora, um para cada venda

O mesmo QR Code estático pode ser gerado no momento da venda, por um sistema, com um txid único, que nunca foi usado antes. O manual indica esse caso para negócios de pequeno porte "que exigem um processo de conciliação dos recebimentos". O identificador "deve ser retransmitido intacto" pelo banco de quem paga, o que permite ao recebedor "identificar e correlacionar a transferência".

Há um limite importante: nos QR Codes estáticos, o banco de quem recebe não tem como garantir que o txid não se repita, porque esses códigos não são registrados no banco antes. O manual diz que, nesse caso, a consistência "fica totalmente a cargo do usuário recebedor". Ou seja: quem gera o código (o seu sistema) precisa cuidar para não repetir identificador.

### Cobrança Pix (QR Code dinâmico), registrada no banco

No QR Code dinâmico, a cobrança é criada antes no banco, pela API Pix (o manual também prevê a geração pelo aplicativo do banco), com um txid que o banco não deixa repetir para o mesmo CNPJ ou CPF, nem se a cobrança anterior tiver sido cancelada ou baixada. Segundo o manual, o objetivo do txid é permitir "associar a transação Pix à cobrança correlata". O manual indica esse formato para comércio com volume médio ou alto e para venda on-line, e descreve o mesmo mecanismo para cobranças com vencimento, como mensalidades.

Duas funções da API Pix fazem diferença na rotina:

- **Consulta pela cobrança.** O sistema pergunta ao banco se a cobrança daquele txid foi paga, em vez de alguém procurar no extrato.
- **Aviso automático (webhook).** O banco avisa o sistema da empresa quando entra um Pix ligado a um txid. O manual observa que "Somente Pix associados a um txid serão informados" por esse aviso: pagamento feito direto na chave, sem txid, não chega por esse caminho.

Para quem atende em balcão e não tem tela para mostrar um QR Code a cada venda, o manual também descreve o "QR Code dinâmico impresso": um código fixo colado no caixa que, a cada venda, passa a mostrar a cobrança daquele momento, criada pelo sistema da loja.

## O que perguntar ao banco antes de automatizar

O manual estabelece que o banco que quiser oferecer aos clientes uma integração automatizada com o Pix deve fazê-lo pela API Pix, seguindo as especificações do Banco Central. Se o seu banco oferece, em que condições e a que custo, só ele responde. Recomendamos levar estas perguntas:

1. **O banco oferece a API Pix para a minha conta?** E o que é preciso para ativar (cadastro, credenciais de acesso para o sistema)?
2. **Dá para criar cobranças imediatas e com vencimento?** As com vencimento interessam a quem cobra mensalidade ou parcela.
3. **Há aviso automático (webhook) de pagamento?** É ele que permite dar baixa sem ninguém consultar o extrato.
4. **O aplicativo do banco gera QR Code com valor e identificação por venda?** Para quem ainda não vai integrar sistema, isso já reduz a confusão.
5. **Quanto custa receber por cobrança Pix?** Pergunte se há tarifa e em que condições, e peça a resposta por escrito.

Se a cobrança também sai por boleto, vale conferir a cobrança híbrida, que junta boleto e Pix no mesmo documento: explicamos em [Boleto e Pix no mesmo documento](/boleto-e-pix-no-mesmo-documento-cobranca-hibrida). Para mensalidades com débito automático no Pix, veja [Pix Automático para mensalidades](/pix-automatico-mensalidade-o-que-pedir-ao-banco). E, para quem cobra sinal de horário marcado, o [artigo sobre sinal por Pix](/sinal-por-pix-horario-marcado) trata da regra de cancelamento e da devolução.

## Um exemplo de como fica a rotina

Imagine, como ilustração, uma loja que vende por WhatsApp e entrega no bairro. Hoje a atendente manda a chave Pix, o cliente manda o print, e no fim do dia alguém confere o extrato contra a lista de pedidos.

Com cobrança por pedido, o fluxo muda: o sistema de pedidos cria a cobrança no banco com o número do pedido ligado ao txid, envia o QR Code ou o "Pix Copia e Cola" ao cliente, recebe o aviso do banco quando o pagamento entra e marca o pedido como pago. A atendente só olha os pedidos que continuam pendentes. O print deixa de ser necessário, porque a confirmação vem do banco.

Não é preciso começar pelo mais completo. Na maioria dos casos faz sentido ir por etapas:

- **Poucos pagamentos por dia:** QR Code fixo e conferência no aplicativo do banco antes de entregar.
- **Fila no caixa ou muitos pedidos iguais:** QR Code com valor e identificação gerado por venda, mesmo que pelo aplicativo do banco.
- **Volume alto, venda on-line ou mensalidades:** cobrança pela API Pix com aviso automático, ligada ao sistema de pedidos, agenda ou cadastro de alunos.

## Onde a Spolaor entra

Ligar a cobrança do banco ao seu controle de pedidos, agenda ou mensalidades é o tipo de trabalho que fazemos em [automação de processos](https://www.spolaortecnologia.com.br/automacao): a cobrança sai com identificação, a baixa acontece quando o banco confirma e a equipe só cuida das exceções. Se o controle ainda está espalhado em planilhas e conversas, um [sistema sob medida](https://www.spolaortecnologia.com.br/sistemas) pode reunir pedidos, clientes e pagamentos num lugar só. Para começar pela conversa, [fale com a Spolaor](https://www.spolaortecnologia.com.br/contato).
