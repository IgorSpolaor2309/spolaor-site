---
{
  "titulo": "Nome que aparece no Pix da empresa: de onde vem e o que fazer quando o cliente estranha",
  "descricao": "O app do cliente mostra o nome fantasia ou a razão social do CNPJ, não o nome da loja. Entenda a regra do Banco Central e como evitar desconfiança no pagamento.",
  "status": "publicado",
  "publicadoEm": "2026-12-24T18:45:00-03:00",
  "atualizadoEm": "2026-12-24T18:45:00-03:00",
  "turno": "2026-12-24-tarde",
  "servicos": ["lojas", "automacao"],
  "fontes": [
    {
      "titulo": "Manual Operacional do DICT, versão 8.5 (Banco Central do Brasil, Regulamento Pix)",
      "url": "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/X_ManualOperacionaldoDICT.pdf",
      "consultadoEm": "2026-12-24",
      "trecho": "Para pessoa jurídica, deverá ser usada a razão social no campo Name, e o nome fantasia poderá ser preenchido no campo TradeName, mas somente quando este constar na inscrição da empresa no CNPJ. No caso de Microempreendedores Individuais, MEI, não é permitido o preenchimento do campo TradeName, que deve ficar vazio."
    },
    {
      "titulo": "Requisitos Mínimos para a Experiência do Usuário, versão 7.3 (Banco Central do Brasil, Regulamento Pix, dezembro de 2025)",
      "url": "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IV_RequisitosMinimosparaExperienciadoUsuario.pdf",
      "consultadoEm": "2026-12-24",
      "trecho": "No caso de CNPJ, o nome informado deve ser o Nome Fantasia da empresa, caso exista. Caso não exista, o nome informado deve ser o Nome Empresarial/Razão Social"
    },
    {
      "titulo": "Requisitos Mínimos para a Experiência do Usuário, versão 7.4, com vigência a partir de 01/03/2027 (Banco Central do Brasil, Regulamento Pix)",
      "url": "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/versoes_futuras/IV_RequisitosMinimosparaExperienciadoUsuario-versao7-4.pdf",
      "consultadoEm": "2026-12-24",
      "trecho": "Ao realizar pagamento Pix a partir de contato salvo, o PSP deve alertar o usuário pagador sempre que houver divergência entre a identificação do recebedor associada ao contato salvo e aquela apresentada na iniciação da transação, caracterizada por alteração do nome ou do CPF/CNPJ do usuário recebedor."
    }
  ],
  "historico": [
    { "em": "2026-12-24T18:45:00-03:00", "turno": "2026-12-24-tarde", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
O nome que o cliente vê na hora de confirmar um Pix não é o nome que a empresa escolhe no banco nem o nome da loja no Instagram. Pelas regras do Banco Central para o aplicativo do consumidor (o app do banco que a pessoa física usa no celular), a tela mostra o **nome fantasia registrado na chave Pix**, que só pode ser o que consta no CNPJ, e, se a chave não tiver nome fantasia, a **razão social**. Se a sua marca é "Doce da Ana" e o CNPJ não tem nome fantasia, o cliente vai ver algo como "Ana Paula Souza Comércio de Alimentos Ltda" e pode achar que está pagando a pessoa errada.

A boa notícia é que dá para evitar boa parte dessa dúvida com duas medidas: deixar o cadastro do CNPJ coerente com a marca e avisar o cliente, antes do pagamento, qual nome vai aparecer.

## De onde o aplicativo tira esse nome

Toda chave Pix fica registrada num diretório central do Banco Central, o DICT. O [Manual Operacional do DICT](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/X_ManualOperacionaldoDICT.pdf) (versão 8.5) diz que os nomes ligados à chave "devem estar conforme" o cadastro na Receita Federal. Para empresas, a regra é:

- o nome principal da chave é a **razão social**, escrita por extenso, sem abreviação, incluindo termos como LTDA ou ME;
- o **nome fantasia** pode ser incluído, mas "somente quando este constar na inscrição da empresa no CNPJ";
- no caso de **MEI**, o campo de nome fantasia da chave "deve ficar vazio".

Na tela de confirmação, o manual de [Requisitos Mínimos para a Experiência do Usuário](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IV_RequisitosMinimosparaExperienciadoUsuario.pdf) (versão 7.3, de dezembro de 2025) define o que o app mostra antes de o cliente confirmar: nome do recebedor, CPF mascarado ou CNPJ, chave Pix, valor e a opção de cancelar. Esse manual vale para aplicativos destinados a pessoas físicas; no app ou internet banking de empresa a regra não é a mesma, e a tela pode mostrar a razão social. Para CNPJ, "o nome informado deve ser o Nome Fantasia da empresa, caso exista. Caso não exista, o nome informado deve ser o Nome Empresarial/Razão Social". A mesma regra vale nas telas de pagamento por QR Code. Em todas essas telas, só o CPF aparece mascarado; o CNPJ aparece completo.

Na prática, isso quer dizer três coisas:

1. **O banco não pode colocar o nome que você quiser.** Nome que não está no CNPJ não entra na chave.
2. **Para MEI, o cliente vê o nome empresarial que está no CNPJ**, porque o MEI não pode ter nome fantasia na chave.
3. **Se o nome fantasia registrado na chave é antigo ou diferente da marca atual**, é ele que aparece. E se o CNPJ tem nome fantasia mas a chave não, o cliente vê a razão social.

## Quando o nome é de outra empresa

Há um caso comum em lojas virtuais: o QR Code é gerado pela plataforma ou pelo intermediador de pagamento, e o Pix cai numa conta em nome dele. O próprio manual do DICT descreve esse tipo de intermediário, que tem conta em seu próprio nome "para receber recursos de um pagador em favor do destinatário final", e cita marketplaces e intermediadores de pagamentos. Como o app mostra os dados do titular da chave que vai receber, o cliente pode ver o nome do intermediador, e não o da loja. Isso depende de como cada intermediador opera, então vale perguntar ao seu: "quando meu cliente paga por Pix, que nome e que CNPJ aparecem na tela dele?". E testar com um pagamento de valor baixo, feito do seu próprio celular.

Esse é o ponto em que muita gente desiste. Para o cliente, um nome desconhecido na tela de pagamento parece sinal de golpe. Falamos do que o comprador costuma conferir antes de pagar em [loja virtual parece golpe: o que o cliente confere](/loja-virtual-parece-golpe-o-que-o-cliente-confere).

## O que muda em março de 2027 para quem troca de nome ou de banco

A [versão 7.4 dos Requisitos Mínimos](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/versoes_futuras/IV_RequisitosMinimosparaExperienciadoUsuario-versao7-4.pdf), com vigência a partir de 01/03/2027, cria um alerta novo. Quando alguém paga a partir de um **contato salvo**, o banco dessa pessoa deve avisar se o nome ou o CPF/CNPJ do recebedor mudou em relação ao que estava salvo, e pedir confirmação antes de concluir. O manual dá exemplos de mensagem, como "O recebedor deste Pix é diferente do contato salvo. Confira os dados antes de continuar".

Isso afeta quem tem clientes que pagam sempre pelo mesmo contato salvo, como mensalidades, assinaturas e encomendas recorrentes. O contato salvo guarda a chave Pix usada. Se a mesma chave (celular ou e-mail) passar para outro CNPJ, ou se mudar o nome que aparece nela (a razão social ou o nome fantasia registrado na chave, por exemplo na passagem de MEI para microempresa), esses clientes podem ver o alerta. É uma proteção contra golpe, mas sem aviso prévio pode assustar. Nossa recomendação: avise a sua base de clientes antes da troca, pelo canal que você já usa com eles, explicando o nome novo que vai aparecer.

## O que fazer na sua empresa

**Confira o que o cliente vê.** Peça para alguém de fora fazer um Pix pequeno para cada chave da empresa e tirar print da tela de confirmação. É ali que está o nome real que o cliente lê.

**Ajuste o cadastro, se fizer sentido.** Se a empresa não é MEI e o CNPJ já tem nome fantasia, mas o cliente vê a razão social, pergunte ao banco se o nome fantasia está na chave. Se o CNPJ não tem nome fantasia, ou tem um que não corresponde mais à marca, a correção é feita no registro da empresa, não no banco. Converse com o seu contador sobre a alteração. Depois que o CNPJ estiver atualizado, pergunte ao banco como atualizar os dados da chave: o manual do DICT prevê esse fluxo, com validação do nome novo na Receita Federal.

**Avise antes do pagamento.** Na loja virtual, na página de pagamento e no e-mail ou mensagem do pedido, um texto curto resolve muito: "No Pix, vai aparecer o nome [nome fantasia ou razão social que aparece no app, ou nome do intermediador], CNPJ [número]. É a nossa empresa." O mesmo vale para a mensagem com a chave Pix que você manda no WhatsApp e para o cartaz do QR Code no balcão.

**Mostre o CNPJ no site.** Se o cliente vê no rodapé do site o mesmo nome e o mesmo CNPJ que aparecem no app do banco, fica mais fácil reconhecer a empresa.

**Confirme o recebimento pelo sistema, não pelo print.** O nome certo na tela ajuda o cliente a confiar, mas quem vende precisa conferir se o dinheiro entrou. Explicamos como fazer isso com QR Code por venda em [como saber quem pagou o Pix](/como-saber-quem-pagou-o-pix).

## Um exemplo para ilustrar

Imagine uma confeitaria que vende por encomenda, com marca "Doce da Ana", CNPJ de microempresa sem nome fantasia e chave Pix no próprio CNPJ. O cliente novo recebe a chave pelo WhatsApp, abre o app e vê uma razão social que não reconhece. Ele pergunta se está certo, ou simplesmente desiste. Com o nome fantasia registrado no CNPJ e atualizado na chave, a tela mostraria "Doce da Ana". Enquanto isso não acontece, uma frase na mensagem com a chave ("vai aparecer o nome Ana Paula Souza Comércio de Alimentos Ltda, é a nossa empresa") já evita a pergunta.

## Onde a Spolaor entra

Se a sua loja virtual tem pagamento por Pix e você não sabe que nome o cliente vê, ou quer mostrar razão social, CNPJ e aviso de pagamento nos lugares certos da compra, podemos ajudar a organizar isso numa [loja virtual](https://www.spolaortecnologia.com.br/lojas-virtuais). E se o problema é conferir pagamentos e dar baixa nos pedidos sem olhar extrato o dia todo, isso é trabalho de [automação de processos](https://www.spolaortecnologia.com.br/automacao).
