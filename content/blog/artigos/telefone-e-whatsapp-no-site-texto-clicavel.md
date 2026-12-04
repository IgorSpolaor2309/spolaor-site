---
{
  "titulo": "Telefone e WhatsApp no site: por que deixar em texto clicável, e não em imagem",
  "descricao": "Número em imagem não pode ser tocado, copiado nem ampliado sem perder nitidez. Como deixar telefone e WhatsApp clicáveis e conferir no celular.",
  "status": "publicado",
  "publicadoEm": "2026-12-04T18:40:00-03:00",
  "atualizadoEm": "2026-12-04T18:40:00-03:00",
  "turno": "2026-12-04-tarde",
  "servicos": ["diagnostico-site", "sites"],
  "fontes": [
    {
      "titulo": "Understanding SC 1.4.5: Images of Text (Level AA), Understanding WCAG 2.2 (W3C, Web Accessibility Initiative)",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html",
      "consultadoEm": "2026-12-04",
      "trecho": "If authors can use text to achieve the same visual effect, they should present the information as text rather than using an image."
    },
    {
      "titulo": "<a>: The Anchor element (MDN Web Docs, Mozilla)",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a",
      "consultadoEm": "2026-12-04",
      "trecho": "tel: link behavior varies with device capabilities: Cellular devices autodial the number. Most operating systems have programs that can make calls, like Skype or FaceTime."
    },
    {
      "titulo": "Como usar o recurso de conversa em um clique (Central de Ajuda do WhatsApp)",
      "url": "https://faq.whatsapp.com/5913398998672934/?locale=pt_BR",
      "consultadoEm": "2026-12-04",
      "trecho": "Não é necessário adicionar zeros, parênteses nem travessões ao inserir o número de telefone em formato internacional."
    },
    {
      "titulo": "Lei nº 13.146, de 6 de julho de 2015 (Lei Brasileira de Inclusão), norma atualizada (Legislação Informatizada, Câmara dos Deputados)",
      "url": "https://www2.camara.leg.br/legin/fed/lei/2015/lei-13146-6-julho-2015-781174-normaatualizada-pl.html",
      "consultadoEm": "2026-12-04",
      "trecho": "Art. 63. É obrigatória a acessibilidade nos sítios da internet mantidos por empresas com sede ou representação comercial no País ou por órgãos de governo, para uso da pessoa com deficiência"
    },
    {
      "titulo": "Requisitos de destino (Central de Ajuda sobre Políticas de Publicidade do Google)",
      "url": "https://support.google.com/adspolicy/answer/6368661?hl=pt-BR",
      "consultadoEm": "2026-12-04",
      "trecho": "O telefone que aparece no seu anúncio precisa estar no site indicado na publicidade. [...] O número precisa ser um texto. Se for uma imagem, não obedecerá à política."
    }
  ],
  "historico": [
    { "em": "2026-12-04T18:40:00-03:00", "turno": "2026-12-04-tarde", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Telefone e WhatsApp no site devem estar escritos em texto e com link, não dentro de uma imagem. No celular, número em texto com link abre a ligação ou a conversa com um toque; número que faz parte de uma figura (um banner, um rodapé montado no programa de design, um cartão de visita escaneado) obriga a pessoa a decorar e digitar, não pode ser copiado e não pode ser ampliado ou ajustado como o resto do texto.

Parece detalhe, mas é o caminho do contato. Se o seu site existe para gerar ligação, mensagem ou pedido de orçamento, vale conferir esse ponto antes de qualquer outra melhoria. Abaixo, o que as diretrizes e regras dizem, como deixar cada contato clicável e um teste de cinco minutos para fazer no seu próprio celular.

## Por que número em imagem atrapalha

Três motivos, do mais prático ao mais formal:

- **Não dá para tocar.** Num site no celular, quem quer ligar espera tocar no número. Se ele é parte de uma imagem, nada acontece, e a pessoa precisa memorizar o número, sair do navegador e discar. É mais um passo em que o contato pode se perder.
- **Não dá para adaptar.** As diretrizes de acessibilidade do W3C, a WCAG 2.2, têm um critério só sobre isso (1.4.5, "Imagens de texto"). O texto que explica o critério resume: "Use text instead of pictures of text" (use texto, e não fotos de texto), porque as pessoas não conseguem alterar a aparência do texto que está numa imagem. A [página do W3C](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html) cita quem precisa de outro tamanho ou tipo de letra, outras cores de fundo e de fonte, outro espaçamento ou outro alinhamento, e diz que, se é possível obter o mesmo efeito visual com texto, a informação deve ser apresentada como texto. As exceções incluem os casos em que a aparência é essencial, como o logotipo.
- **Há uma regra de acessibilidade para sites de empresas.** A [Lei Brasileira de Inclusão (Lei nº 13.146/2015)](https://www2.camara.leg.br/legin/fed/lei/2015/lei-13146-6-julho-2015-781174-normaatualizada-pl.html), no art. 63, diz que é obrigatória a acessibilidade nos sites mantidos por empresas com sede ou representação comercial no País, para uso da pessoa com deficiência, "conforme as melhores práticas e diretrizes de acessibilidade adotadas internacionalmente". A lei não cita a WCAG pelo nome; na nossa leitura, ela é um bom exemplo do tipo de diretriz internacional a que o artigo se refere. A lei também não fala especificamente de telefone em imagem; o ponto aqui é que deixar o contato em texto é um passo simples na direção do que ela pede.

Este texto não é parecer jurídico. Em caso de dúvida sobre as obrigações de acessibilidade do seu site, vale conferir com quem cuida da parte legal da empresa.

## Se você anuncia com ligação no Google, o número no site precisa estar em texto

Quem usa anúncios do Google com o número de telefone tem mais um motivo. Na política de [requisitos de destino do Google Ads](https://support.google.com/adspolicy/answer/6368661?hl=pt-BR), uma das formas de comprovar o número do anúncio é mostrá-lo no site indicado na publicidade, e a página é direta: "O número precisa ser um texto. Se for uma imagem, não obedecerá à política." A outra forma prevista é comprovar que o domínio é seu (vinculando o Search Console ou instalando a tag de conversões ou de remarketing do Google Ads). A mesma página sugere escrever o número no formato internacional (com +, código do país e DDD) no código do site, para facilitar a verificação. O artigo [Anúncio reprovado por causa do site](/anuncio-reprovado-pagina-de-destino-google-ads) trata das outras exigências da página de destino.

## Como deixar cada contato clicável

Não é preciso entender de programação para pedir isso a quem cuida do site, mas ajuda saber o que pedir.

**Telefone.** O número fica escrito como texto normal, do jeito que as pessoas leem, no formato (DDD) número, e recebe um link do tipo `tel:` com o número no formato internacional: `tel:+55` seguido do DDD e do número, sem espaços nem símbolos. Segundo a [documentação do elemento de link na MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a), mantida pela Mozilla, o comportamento desse link varia com o aparelho: no celular, ele leva à discagem do número; em outros aparelhos, pode abrir um programa de chamadas, salvar o número nos contatos ou enviá-lo para outro aparelho. Por isso, no computador, o número precisa continuar visível e legível, não só escondido atrás de um botão "Ligar".

**WhatsApp.** O botão ou o texto "Fale pelo WhatsApp" leva a um link de conversa. Segundo a [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/5913398998672934/?locale=pt_BR), o formato é `https://wa.me/` seguido do número em formato internacional completo, e não é preciso colocar zeros, parênteses nem traços. No Brasil, fica `https://wa.me/55` + DDD + número. A mesma página explica como incluir uma mensagem pronta no link, o que ajuda a saber de onde a pessoa veio; o artigo [De onde veio cada cliente?](/de-onde-veio-cada-cliente-origem-dos-contatos) mostra como usar isso para registrar a origem dos contatos.

**E-mail e endereço.** Pela mesma lógica: e-mail em texto, com link `mailto:`; endereço em texto, de preferência com um link para o mapa. Endereço só dentro de um mapa incorporado ou de uma foto da fachada tem o mesmo problema do telefone em imagem.

Uma recomendação prática: mostre o mesmo número em todos os lugares (site, Perfil da Empresa no Google, Instagram, assinatura de e-mail). Número diferente em cada canal confunde o cliente e quem atende.

## Teste de cinco minutos no seu celular

Faça como cliente, fora da rede da empresa se puder:

1. Abra o site no celular e procure o telefone sem rolar muito. Ele aparece no topo, no rodapé ou na página de contato?
2. Toque no número. Abriu a discagem com o número certo?
3. Toque no botão do WhatsApp. Abriu a conversa com o número da empresa (e não um número antigo ou pessoal)?
4. Segure o dedo sobre o número. Dá para selecionar e copiar? Se não dá, provavelmente é imagem.
5. Aumente o zoom da página com dois dedos. O número continua nítido, como o resto do texto, ou fica borrado como uma foto?
6. Repita no computador: o número aparece escrito e dá para copiar?

Se algum passo falhar, a correção costuma ser pequena e vale fazer antes de investir em anúncio ou em mudança de visual. Imagine, como ilustração, uma clínica cujo rodapé foi feito como uma única imagem com logotipo, endereço, telefone e WhatsApp: o visual fica bonito, mas nenhum desses contatos responde ao toque. Separar o logotipo (que pode continuar como imagem) do texto de contato resolve.

## Quando vale olhar o site inteiro

Se o teste mostrou o telefone em imagem, é comum aparecerem outros pontos parecidos: menus ou preços dentro de banners, botões que não respondem, formulários difíceis de preencher no celular. O [diagnóstico de site da Spolaor](https://www.spolaortecnologia.com.br/diagnostico-site) analisa como o site funciona e o que dificulta o contato, e indica o que merece prioridade. O diagnóstico é gratuito; as melhorias são contratadas à parte. Se for o caso de refazer o site, veja como trabalhamos com [sites e landing pages](https://www.spolaortecnologia.com.br/sites).

Para outros pontos que dá para conferir sem ser técnico, veja também [Meu site está lento?](/site-lento-como-conferir-sem-ser-tecnico).
