---
{
  "titulo": "Trocar de site sem perder os links antigos: redirecionamentos e o que conferir no Search Console",
  "descricao": "Ao refazer o site ou mudar de domínio, cada endereço antigo precisa levar à página nova certa. O que pedir ao fornecedor e o que conferir depois da troca.",
  "status": "publicado",
  "publicadoEm": "2026-12-15T18:45:00-03:00",
  "atualizadoEm": "2026-12-15T18:45:00-03:00",
  "turno": "2026-12-15-tarde",
  "servicos": ["diagnostico-site", "sites"],
  "fontes": [
    {
      "titulo": "Como mover um site (Google Search Central, documentação oficial)",
      "url": "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=pt-br",
      "consultadoEm": "2026-12-15",
      "trecho": "Não redirecione muitos URLs antigos para um destino irrelevante, como a página inicial do novo site. Isso pode confundir os usuários e ser tratado como um erro soft 404 ."
    },
    {
      "titulo": "Redirecionamentos e Pesquisa Google (Google Search Central, documentação oficial)",
      "url": "https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=pt-br",
      "consultadoEm": "2026-12-15",
      "trecho": "Redirecionamentos permanentes : mostram o novo destino de redirecionamento nos resultados da pesquisa. Redirecionamentos temporários : mostram a página de origem nos resultados da pesquisa."
    },
    {
      "titulo": "Ferramenta Alteração de Endereço (Ajuda do Search Console, Google)",
      "url": "https://support.google.com/webmasters/answer/9370220?hl=pt-BR",
      "consultadoEm": "2026-12-15",
      "trecho": "Mantenha os redirecionamentos por pelo menos 180 dias (ou mais, se você ainda receber tráfego da Pesquisa Google). Remova as páginas antigas. No entanto, recomendamos continuar pagando pelo domínio antigo por pelo menos um ano para impedir que outras pessoas o comprem e usem para fins maliciosos."
    },
    {
      "titulo": "Como os códigos de status HTTP afetam os rastreadores do Google (Google for Developers, documentação oficial)",
      "url": "https://developers.google.com/crawling/docs/troubleshooting/http-status-codes?hl=pt-br",
      "consultadoEm": "2026-12-15",
      "trecho": "os rastreadores do Google informam ao próximo sistema de processamento que o conteúdo não existe. No caso da Pesquisa Google, o pipeline de indexação remove o URL do índice se ele tiver sido indexado antes."
    }
  ],
  "historico": [
    { "em": "2026-12-15T18:45:00-03:00", "turno": "2026-12-15-tarde", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---

Quando uma empresa troca de site, os endereços das páginas quase sempre mudam: `/servicos.html` vira `/servicos`, `/contato.php` vira `/fale-conosco`, ou o domínio inteiro muda. Quem tinha o endereço antigo (num resultado do Google, num link salvo, num post antigo do Instagram, num cartão de visita com QR Code) cai numa página de erro, a menos que cada endereço antigo seja **redirecionado** para a página nova equivalente. Esse cuidado tem nome técnico (redirecionamento 301) e deve estar combinado com o fornecedor antes da troca, não descoberto depois.

A seguir, o que a documentação oficial do Google recomenda, traduzido em perguntas para o fornecedor e numa conferência que o próprio dono do negócio consegue fazer.

## O que acontece com o link antigo se ninguém cuidar dele

Se o endereço antigo deixar de existir e devolver o erro "página não encontrada" (código 404), o Google entende que aquele conteúdo não existe mais. Segundo a [documentação do Google sobre códigos de status HTTP](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes?hl=pt-br), nesse caso "o pipeline de indexação remove o URL do índice se ele tiver sido indexado antes". Na prática, a página antiga, que podia aparecer nas buscas, sai do Google, e a página nova começa do zero até ser encontrada.

Para o visitante, o efeito é mais direto: ele clica num link que funcionava, vê uma página de erro e precisa procurar de novo por conta própria o que queria.

## O que é o redirecionamento permanente (301)

Redirecionar é fazer o endereço antigo levar automaticamente ao novo. A [página do Google sobre redirecionamentos](https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=pt-br) separa dois tipos:

- **Permanente** (códigos 301 e 308): o Google passa a mostrar o endereço novo nos resultados de busca. É o que se usa numa troca de site.
- **Temporário** (302, 307): o Google continua mostrando o endereço antigo. Serve para desvio passageiro, por exemplo uma página de serviço suspensa por um tempo.

O Google recomenda fazer o redirecionamento permanente "do lado do servidor", isto é, na configuração da hospedagem ou do sistema do site, e deixar os redirecionamentos feitos no navegador (por JavaScript, por exemplo) como último recurso. O Google lembra ainda que plataformas como Shopify e Blogger podem já ter ferramenta própria de redirecionamento.

Uma preocupação comum é "vou perder a força que o site antigo tinha no Google". Sobre isso, a página [Como mover um site](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=pt-br) diz que redirecionamentos 301 e outros permanentes "não causam perdas no PageRank". Isso não significa que nada oscile: a mesma página avisa que "pode haver uma flutuação temporária na classificação do site durante a mudança" e que, para sites de médio porte, pode levar algumas semanas ou mais para o Google mostrar os novos endereços no lugar dos antigos.

## O erro mais comum: mandar tudo para a página inicial

É tentador resolver com uma regra só: qualquer endereço antigo vai para a página inicial nova. O Google desaconselha. Na página [Como mover um site](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=pt-br): "Não redirecione muitos URLs antigos para um destino irrelevante, como a página inicial do novo site. Isso pode confundir os usuários e ser tratado como um erro soft 404". Quem procurava "conserto de geladeira" e cai na página inicial precisa procurar tudo de novo.

O certo é cada página antiga apontar para a nova equivalente. Se várias páginas antigas viraram uma só (três páginas de serviço reunidas numa), elas podem apontar todas para a nova página consolidada, o que o Google também aceita. E o que foi removido de propósito, sem substituta, deve responder com erro 404 ou 410, em vez de ser empurrado para um destino que não tem relação.

## O que pedir ao fornecedor antes da troca

Recomendamos que isso esteja por escrito na proposta ou no plano de lançamento (no [artigo sobre orçamento de site](/orcamento-de-site-o-que-pedir-e-comparar) essa é uma das perguntas da lista final):

- **Uma tabela de endereços antigos e novos.** O Google chama de "mapeamento de URL": a lista das páginas atuais e, ao lado, para onde cada uma vai. Para montar a lista, a documentação sugere começar pelas páginas importantes: as que estão no sitemap, as que recebem mais visitas e as que têm links de outros sites (o Search Console mostra isso).
- **Imagens e PDFs também.** O Google lembra que imagens e PDFs (um catálogo, uma tabela de preços) podem estar recebendo visitas pela busca ou por links, e também precisam ir para o endereço novo.
- **Redirecionamento permanente, feito no servidor.** Pergunte qual tipo será usado e onde será configurado.
- **Sem cadeias de redirecionamento.** Se o site já passou por outras trocas, o endereço mais antigo deve ir direto ao destino final, e não pular de página em página. O Google segue até 10 saltos, mas recomenda redirecionar direto ao destino e, se não der, manter a cadeia em no máximo três, nunca mais de cinco.
- **Bloqueios de teste removidos no lançamento.** Durante o desenvolvimento, alguns sites ficam escondidos do Google (por `noindex` ou pelo arquivo `robots.txt`). O Google lista esquecer esses bloqueios como um dos erros comuns de migração.
- **Quem cuida do Search Console.** Se a empresa não tem acesso ao Search Console do site, este é o momento de pedir. Na troca, o fornecedor envia o novo sitemap por lá e confere os relatórios.

## Se o domínio também mudar

Trocar de `minhaempresa.com` para `minhaempresa.com.br`, por exemplo, pede um passo a mais. A [Ajuda do Search Console](https://support.google.com/webmasters/answer/9370220?hl=pt-BR) descreve a ferramenta **Alteração de endereço**, usada depois de mover e redirecionar o site, para avisar o Google da mudança de um domínio ou subdomínio para outro. Ela não é usada para trocar só os caminhos dentro do mesmo domínio nem para tirar ou pôr o `www`; nesses casos bastam os redirecionamentos.

Um alerta da mesma página: se a mudança de domínio vier junto com uma reformulação do conteúdo e da estrutura de endereços, "provavelmente haverá perda de tráfego", porque o Google talvez precise avaliar as páginas de novo. Por isso, a página *Como mover um site* recomenda mudar uma parte por vez (primeiro o domínio, depois o layout, por exemplo), quando isso for possível.

A mesma página traz dois prazos que vale anotar:

- manter os redirecionamentos **pelo maior tempo possível**: a página *Como mover um site* fala em, em geral, pelo menos um ano (e, pensando no visitante, por tempo indeterminado); a Ajuda da ferramenta pede no mínimo 180 dias, ou mais se o endereço antigo ainda recebe visitas pela busca;
- continuar pagando o **domínio antigo por pelo menos um ano**, "para impedir que outras pessoas o comprem e usem para fins maliciosos".

O segundo ponto merece atenção: se o domínio antigo vencer e for registrado por outra pessoa, todos os links e QR Codes antigos passam a levar ao site dela. Se você não tem certeza de quem é o titular do domínio, veja [como conferir no Registro.br](/dono-do-dominio-do-site-registro-br).

## O que conferir depois da troca, sem ser técnico

Nos primeiros dias depois do lançamento, vale fazer esta conferência simples:

1. **Teste os endereços antigos mais importantes.** Pegue a lista (ou, se não houver lista, busque no Google o nome da empresa e os principais serviços e anote os links antigos que aparecem). Abra cada um: ele deve chegar à página nova equivalente, não à página inicial nem a uma página de erro.
2. **Teste links que estão fora do site.** O link da bio do Instagram, o do [Perfil da Empresa no Google](/whatsapp-no-perfil-da-empresa-no-google), o de anúncios ativos, o do QR Code impresso. O Google recomenda atualizar esses links de perfil e de campanhas para o endereço novo, em vez de depender só do redirecionamento.
3. **Acompanhe o Search Console nas semanas seguintes.** Segundo o Google, o esperado é o número de páginas indexadas do endereço antigo cair e o do novo subir. Um volume alto de erros "Não encontrado" é sinal de redirecionamento faltando ou apontando para o lugar errado.
4. **Não se assuste com oscilação nas primeiras semanas**, mas também não deixe uma queda forte sem explicação: se depois de algumas semanas as visitas pela busca continuarem bem abaixo do que eram, peça ao fornecedor a lista de redirecionamentos e os relatórios do Search Console.

## Um exemplo para ilustrar

Imagine uma clínica de fisioterapia que refaz o site. No antigo, cada tratamento tinha uma página (`/rpg.html`, `/pilates.html`, `/acupuntura.html`), e a de pilates aparecia bem nas buscas do bairro. No site novo, pilates e RPG ficam numa página só, `/tratamentos/postura`, e acupuntura deixa de ser oferecida.

Um plano coerente com a documentação do Google seria: `/rpg.html` e `/pilates.html` redirecionam (301) para `/tratamentos/postura`; `/acupuntura.html` responde como página inexistente (404 ou 410), em vez de ir para a página inicial; e os links da bio do Instagram e do Perfil da Empresa são trocados no mesmo dia. A situação e os endereços são só ilustração.

## Resumo

A troca de site não precisa apagar o que o site antigo construiu, desde que cada endereço antigo leve à página nova certa, por tempo suficiente, e alguém confira o resultado. Se você vai refazer o site, inclua o plano de redirecionamentos no que pede ao fornecedor. A Spolaor faz [sites e landing pages](https://www.spolaortecnologia.com.br/sites) e pode incluir o plano de redirecionamentos na proposta. E, se o site já foi trocado e você desconfia que algo se perdeu, o [diagnóstico de site](https://www.spolaortecnologia.com.br/diagnostico-site) é gratuito e aponta o que vale corrigir primeiro; as correções são contratadas à parte.
