---
{
  "titulo": "De onde veio cada cliente? Como registrar a origem dos contatos sem dar trabalho à equipe",
  "descricao": "Como saber se o contato veio do Google, do Instagram ou de indicação: links marcados, mensagem pronta no WhatsApp e um campo simples na planilha ou no CRM.",
  "status": "publicado",
  "publicadoEm": "2026-12-02T08:50:00-03:00",
  "atualizadoEm": "2026-12-02T08:50:00-03:00",
  "turno": "2026-12-02-manha",
  "servicos": ["sistemas", "automacao"],
  "fontes": [
    {
      "titulo": "Criadores de URLs: coletar dados da campanha com URLs personalizados (Ajuda do Google Analytics)",
      "url": "https://support.google.com/analytics/answer/10917952?hl=pt-BR",
      "consultadoEm": "2026-12-02",
      "trecho": "Ao adicionar parâmetros a um URL, você deve usar sempre utm_source, utm_medium e utm_campaign. [...] Os valores dos parâmetros diferenciam maiúsculas de minúsculas. Por exemplo, utm_source=google é diferente de utm_source=Google."
    },
    {
      "titulo": "Dimensões da Origem do tráfego, codificação manual e codificação automática (Ajuda do Google Analytics)",
      "url": "https://support.google.com/analytics/answer/11242870?hl=pt-BR",
      "consultadoEm": "2026-12-02",
      "trecho": "Origem: de onde vem seu tráfego, como Google, Baidu e Bing. Mídia: como os usuários chegam ao seu site ou app, por exemplo, resultados orgânicos, CPC e e-mail."
    },
    {
      "titulo": "Como usar o recurso de conversa em um clique (Central de Ajuda do WhatsApp)",
      "url": "https://faq.whatsapp.com/5913398998672934/?locale=pt_BR",
      "consultadoEm": "2026-12-02",
      "trecho": "Use o URL https://wa.me/númerodetelefonedowhatsapp/?text=textourl e insira seu número de telefone em formato internacional no lugar de númerodetelefonedowhatsapp. A mensagem pronta será exibida automaticamente no campo destinado ao texto na conversa."
    },
    {
      "titulo": "Lei nº 13.709, de 14 de agosto de 2018: Lei Geral de Proteção de Dados Pessoais, art. 6º (Presidência da República, texto compilado)",
      "url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm",
      "consultadoEm": "2026-12-02",
      "trecho": "III - necessidade: limitação do tratamento ao mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos em relação às finalidades do tratamento de dados"
    }
  ],
  "historico": [
    { "em": "2026-12-02T08:50:00-03:00", "turno": "2026-12-02-manha", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Para saber de onde veio cada cliente, não é preciso um sistema caro nem perguntar tudo a todo mundo. Para a maioria das pequenas empresas, recomendamos três coisas: **um campo "origem" com poucas opções fixas** na planilha ou no CRM, **links marcados** em cada lugar onde a empresa aparece (Instagram, Perfil da Empresa no Google, anúncio, e-mail) e, para quem atende pelo WhatsApp, **links com mensagem pronta diferente para cada canal**. O mais importante não é a ferramenta, e sim decidir a lista de origens e quem preenche, em que momento.

Este texto é para quem recebe contatos por vários caminhos (site, Instagram, Google, indicação, WhatsApp) e, no fim do mês, não sabe responder qual deles trouxe os clientes que fecharam.

## Por que vale registrar a origem

Sem esse dado, a decisão sobre onde colocar tempo e dinheiro vira impressão. Imagine uma clínica que paga anúncio e também posta todo dia no Instagram. Se a recepção não anota como cada paciente chegou, a clínica não consegue comparar os dois esforços, nem perceber que boa parte dos pacientes novos veio por indicação de quem já era paciente.

A origem também ajuda no dia a dia: quem chegou pelo anúncio de um serviço específico já sabe o que quer; quem veio por indicação costuma perguntar de outro jeito. Saber isso na primeira mensagem ajuda a responder melhor.

Uma ressalva honesta: nenhum método acerta 100%. Muita gente vê a empresa no Instagram, pesquisa no Google dias depois e chama no WhatsApp. O objetivo realista é ter um registro consistente o bastante para comparar canais, não uma resposta perfeita para cada cliente.

## Passo 1: uma lista curta de origens

Evite deixar a origem como texto livre. Em pouco tempo a planilha tem "insta", "Instagram", "IG", "viu no insta" e "rede social", e ninguém consegue somar.

Recomendamos uma lista fechada, com seis a oito opções, por exemplo:

- Google (pesquisa ou Maps)
- Instagram
- Anúncio
- Indicação
- Site
- Cliente antigo
- Outro (com observação)

Na planilha, isso pode ser uma lista suspensa na coluna "origem". No CRM, um campo de escolha obrigatório no cadastro do contato. A lista deve refletir os canais que a empresa realmente usa; se ninguém anuncia, não precisa da opção "anúncio".

Se o contato veio por indicação, vale um segundo campo opcional: quem indicou. É uma informação útil para agradecer ou para um programa de indicação, mas, como é dado de outra pessoa, registre só se for usar.

## Passo 2: marcar os links do site

Quando o cliente chega pelo site, dá para saber de onde ele veio sem perguntar nada, se o site usa Google Analytics e os links foram marcados com **parâmetros UTM**. São pedaços de texto colocados no fim do endereço, como neste exemplo:

`https://www.suaempresa.com.br/?utm_source=instagram&utm_medium=social&utm_campaign=bio`

Segundo a [ajuda oficial do Google Analytics](https://support.google.com/analytics/answer/10917952?hl=pt-BR), `utm_source` identifica o referenciador (por exemplo, google, newsletter4, outdoor), `utm_medium` a mídia (por exemplo, cpc, banner, e-mail) e `utm_campaign` a campanha (produto, slogan ou código promocional). Outra página da ajuda, sobre [dimensões de origem do tráfego](https://support.google.com/analytics/answer/11242870?hl=pt-BR), resume a diferença: a origem é de onde vem o tráfego, e a mídia é como as pessoas chegam ao site (resultados orgânicos, CPC, e-mail). A página dos criadores de URLs diz ainda que, ao adicionar parâmetros a um URL, devem ser usados sempre esses três, e que os valores diferenciam maiúsculas de minúsculas: `utm_source=google` é diferente de `utm_source=Google`. Os dados aparecem no relatório "Aquisição > Aquisição de tráfego". O Google também oferece um criador de URLs para montar o endereço sem digitar à mão.

Na prática, recomendamos:

- **Um link marcado por lugar**: um para a bio do Instagram, um para o site no Perfil da Empresa no Google, um para cada anúncio, um para cada e-mail.
- **Tudo em minúsculas e sempre com o mesmo nome.** Se hoje é `instagram`, não pode ser `Instagram` no mês que vem.
- **Uma lista dos links criados**, numa planilha simples, para ninguém inventar nomes novos.

O limite: o UTM mostra de onde veio a **visita ao site**. Se a pessoa entra no site e depois chama no WhatsApp ou liga, essa informação não chega sozinha à conversa nem ao cadastro do cliente. Para ligar uma coisa à outra é preciso o próximo passo ou uma integração entre site e CRM.

Se você usa o Perfil da Empresa no Google, também vale entender o que o próprio Google mostra sobre buscas, ligações e cliques. Explicamos isso em [o que cada número do relatório de performance mede](/relatorio-de-performance-perfil-da-empresa-google).

## Passo 3: mensagem pronta diferente em cada link do WhatsApp

Para quem recebe a maior parte dos contatos pelo WhatsApp, um recurso simples ajuda bastante. A [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/5913398998672934/?locale=pt_BR) explica o link de conversa em um clique (`https://wa.me/` seguido do número em formato internacional) e como acrescentar uma mensagem pronta com `?text=`. Segundo a página, a mensagem pronta aparece automaticamente no campo de texto da conversa. O texto da mensagem precisa estar codificado para endereço (o espaço vira `%20`, por exemplo).

A ideia é usar uma mensagem diferente para cada lugar:

- no site: "Olá, vim pelo site e queria um orçamento";
- na bio do Instagram: "Olá, vi vocês no Instagram";
- no anúncio de um serviço: "Olá, vi o anúncio de limpeza de pele".

Quem atende passa a ver a origem logo na primeira mensagem e marca o campo no cadastro. Como a mensagem fica no campo de texto antes do envio, a pessoa pode apagá-la ou mudá-la; por isso, trate como pista e não como certeza. Se a mensagem não veio, a pergunta "como você conheceu a gente?" continua valendo.

Para o link do WhatsApp no Google, veja também [como colocar o WhatsApp no Perfil da Empresa no Google e organizar quem responde](/whatsapp-no-perfil-da-empresa-no-google).

## Passo 4: definir quem preenche e quando

O registro falha quando "todo mundo" é responsável. Recomendamos combinar:

- **Quem**: quem faz o primeiro atendimento.
- **Quando**: no cadastro do contato, não depois do fechamento. Lembrar a origem semanas depois raramente dá certo.
- **Como conferir**: uma vez por semana, olhar quantos contatos ficaram sem origem ou como "Outro". Se forem muitos, a lista precisa de ajuste ou a equipe precisa de um lembrete.

Quando o volume cresce, essa etapa pode ser automatizada: o formulário do site grava a origem do link marcado direto no CRM, e, com uma integração entre o WhatsApp e o CRM, a mensagem pronta pode sugerir a origem, que quem atende confirma. Isso não é obrigatório para começar; a lista fechada e o hábito vêm antes.

## O que a LGPD tem a ver com isso

A origem do contato fica junto de dados pessoais (nome, telefone), então entra no cuidado que a empresa já precisa ter com eles. A Lei Geral de Proteção de Dados lista, no [art. 6º](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), o princípio da necessidade: limitar o tratamento "ao mínimo necessário" para a finalidade. Na nossa leitura, isso combina com a recomendação prática de registrar só o que a empresa vai usar (a origem e, se for o caso, quem indicou) e não acumular detalhes sem propósito. Para dúvidas sobre o seu caso, vale consultar quem cuida da parte jurídica da empresa.

## O que fazer agora

1. Escreva a lista de origens que fazem sentido para o seu negócio (seis a oito opções).
2. Crie a coluna ou o campo "origem" com essas opções fixas.
3. Troque os links do Instagram, do Perfil da Empresa no Google e dos anúncios por links marcados.
4. Crie um link de WhatsApp com mensagem pronta para cada canal.
5. Combine quem preenche e confira na primeira semana quantos contatos ficaram sem origem.

Se os contatos já estão espalhados entre planilha, celular e caderno, talvez seja a hora de ler [quando a planilha de clientes deixa de dar conta e um CRM passa a fazer sentido](/planilha-de-clientes-ou-crm-quando-trocar). A Spolaor desenvolve [CRM e sistemas sob medida](https://www.spolaortecnologia.com.br/sistemas) com campos como a origem do contato pensados para o jeito que a equipe trabalha, e faz [automação de processos](https://www.spolaortecnologia.com.br/automacao) para que essa informação seja preenchida uma vez só, sem depender da memória de ninguém. Registrar a origem não aumenta as vendas por si só, mas mostra onde o esforço está dando retorno.
