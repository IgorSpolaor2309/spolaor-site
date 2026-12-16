---
{
  "titulo": "Chrome agora avisa antes de abrir site sem HTTPS: o que conferir no site da sua empresa",
  "descricao": "Desde o Chrome 154, o navegador pede permissão antes de abrir site público sem HTTPS. Como saber se o seu site é afetado e o que pedir ao fornecedor.",
  "status": "publicado",
  "publicadoEm": "2026-12-16T18:40:00-03:00",
  "atualizadoEm": "2026-12-16T18:40:00-03:00",
  "turno": "2026-12-16-tarde",
  "servicos": ["diagnostico-site", "sites"],
  "fontes": [
    {
      "titulo": "Chrome Now Warns Before Insecure HTTP Connections (Chrome Security, Google, 21/10/2026)",
      "url": "https://blog.google/security/chrome-now-warns-before-insecure-http-connections/",
      "consultadoEm": "2026-12-16",
      "trecho": "As promised last year, we have now rolled out a change where Chrome explicitly asks users for permission before making an insecure HTTP connection. Earlier this year we enabled this feature for users enrolled in Chrome's Enhanced Protection mode of Safe Browsing, and now we extended this protection to all users by default."
    },
    {
      "titulo": "HTTPS by default (Chrome Security, Google, 28/10/2025)",
      "url": "https://blog.google/security/https-by-defau/",
      "consultadoEm": "2026-12-16",
      "trecho": "One year from now, with the release of Chrome 154 in October 2026, we will change the default settings of Chrome to enable “Always Use Secure Connections”. This means Chrome will ask for the user's permission before the first access to any public site without HTTPS."
    },
    {
      "titulo": "Adapting your website for Chrome’s “Ask-before-HTTP” warning (documentação do Chromium)",
      "url": "https://chromium.googlesource.com/chromium/src/+/main/docs/security/ask-before-http/ask-before-http-adoption-guide.md",
      "consultadoEm": "2026-12-16",
      "trecho": "If in the process of navigating to an HTTPS site there were any redirect steps that do not support HTTPS, Chrome will show an Ask-before-HTTP warning."
    },
    {
      "titulo": "Conferir se a conexão de um site é segura (Ajuda do Google Chrome)",
      "url": "https://support.google.com/chrome/answer/95617?hl=pt-BR",
      "consultadoEm": "2026-12-16",
      "trecho": "O site não usa uma conexão particular. Alguém pode conseguir acessar e mudar as informações que você envia ao site ou recebe dele. Para resolver esse problema, o proprietário do site precisa proteger o endereço e seus dados com HTTPS."
    },
    {
      "titulo": "Baseline Requirements for TLS Server Certificates, seção 6.3.2 (CA/Browser Forum)",
      "url": "https://github.com/cabforum/servercert/blob/main/docs/BR.md",
      "consultadoEm": "2026-12-16",
      "trecho": "Subscriber Certificates issued on or after 2026-03-15 and before 2027-03-15 SHOULD NOT have a Validity Period greater than 199 days and MUST NOT have a Validity Period greater than 200 days."
    },
    {
      "titulo": "Decreasing Certificate Lifetimes to 45 Days (Let's Encrypt, 02/12/2025)",
      "url": "https://letsencrypt.org/2025/12/02/from-90-to-45",
      "consultadoEm": "2026-12-16",
      "trecho": "Manually renewing certificates is not recommended, as it will need to be done more frequently with shorter certificate lifetimes."
    }
  ],
  "historico": [
    { "em": "2026-12-16T18:40:00-03:00", "turno": "2026-12-16-tarde", "tipo": "publicacao", "resumo": "Publicação." }
  ]
}
---
Se o site da sua empresa ainda abre por `http://` (sem o "s"), quem usa o Google Chrome agora pode ver um aviso **antes** de chegar à página. Em outubro de 2026, com a versão 154, o Chrome passou a ligar por padrão a opção "Sempre usar conexões seguras": quando um site público não responde por HTTPS, o navegador pergunta ao visitante se ele quer continuar mesmo assim. O mesmo vale quando o seu site está em HTTPS, mas algum endereço no caminho até ele não está. A solução é técnica e conhecida: HTTPS em todos os endereços do site e um certificado que se renova sozinho.

## O que mudou no Chrome

Por anos, o Chrome marcava páginas sem HTTPS com "Não seguro" na barra de endereço. Segundo a [Ajuda do Google Chrome](https://support.google.com/chrome/answer/95617?hl=pt-BR), esse aviso quer dizer que o site não usa uma conexão particular e que alguém pode acessar ou mudar o que o visitante envia ou recebe; para resolver, o dono do site precisa proteger o endereço com HTTPS.

O problema, segundo a equipe de segurança do Chrome, é que esse selo só aparece depois que a conexão já foi feita. Por isso o Google anunciou, em [outubro de 2025](https://blog.google/security/https-by-defau/), que com o Chrome 154, em outubro de 2026, o navegador pediria permissão antes do primeiro acesso a qualquer site público sem HTTPS. Em [21 de outubro de 2026](https://blog.google/security/chrome-now-warns-before-insecure-http-connections/), o Google informou que a mudança foi ativada para todos os usuários por padrão (antes disso, ainda em 2026, ela valia só para quem usava a proteção reforçada da Navegação segura).

Alguns detalhes do funcionamento, conforme o blog do Chrome e o [guia técnico do Chromium](https://chromium.googlesource.com/chromium/src/+/main/docs/security/ask-before-http/ask-before-http-adoption-guide.md):

- o aviso aparece para **sites públicos**; endereços de rede local, como o painel do roteador, ficam de fora por padrão;
- depois que a pessoa aceita abrir um site sem HTTPS, o Chrome não pergunta de novo por cerca de duas semanas, e esse prazo se renova a cada visita;
- o visitante pode desligar a opção nas configurações de segurança do Chrome, e quem já tinha mexido nessa configuração antes continua com a escolha que fez;
- erro de certificado (por exemplo, certificado vencido) é outra coisa: continua mostrando a tela de erro que já existia, e essa parte não mudou.

Na prática, para um visitante que não é técnico, um aviso antes de abrir a página pode ser motivo suficiente para fechar a aba e ir ao concorrente. Não há como medir isso de antemão para o seu caso, mas é um risco fácil de evitar.

## O caso que pega quem acha que já tem HTTPS

O guia do Chromium destaca uma situação comum: o site final está em HTTPS, mas um redirecionamento no meio do caminho não está. O exemplo do próprio guia é um site em `https://www.exemplo.com.br` em que `http://exemplo.com.br` (sem o www) redireciona para a versão com www, mas o endereço sem www não aceita HTTPS. Quem digita o endereço curto vê o aviso, mesmo que a página final seja segura.

O mesmo vale para outros caminhos de entrada:

- **domínio sem www e com www**: os dois precisam responder por HTTPS;
- **domínios extras** que só redirecionam para o principal (o nome antigo da empresa, a versão `.com` do `.com.br`);
- **serviços de redirecionamento de domínio** oferecidos por quem registrou ou hospeda o domínio; o guia recomenda perguntar ao fornecedor se eles aceitam HTTPS;
- **links com rastreamento** que passam por um endereço intermediário antes de chegar ao site.

Se você trocou de site recentemente, vale conferir junto com os redirecionamentos de endereços antigos, assunto do artigo [trocar de site sem perder os links antigos](/trocar-de-site-sem-perder-links-antigos).

## Como conferir o seu site em poucos minutos

Você não precisa ser técnico para fazer o primeiro teste. Como o Chrome lembra por algumas semanas os sites que você já aceitou abrir sem HTTPS, recomendamos fazer o teste numa janela anônima. O guia do Chromium recomenda ligar a opção "Sempre usar conexões seguras" no seu próprio Chrome (digite `chrome://settings/security` na barra de endereço) e navegar pelo site. Com ela ligada:

1. Digite na barra de endereço o seu domínio **sem www e sem https**, só `exemplo.com.br`. Veja se a página abre direto ou se aparece aviso.
2. Repita com `www.exemplo.com.br`.
3. Repita com cada domínio extra que a empresa tenha.
4. Abra o site pelos links que você divulga: o da bio do Instagram, o do Perfil da Empresa no Google, o da assinatura de e-mail, o do QR Code impresso. Recomendamos olhar se algum deles foi escrito com `http://`; se foi, troque pelo endereço com `https://`.
5. Clique no ícone ao lado do endereço e veja se o Chrome diz que a conexão é segura.

Se aparecer aviso em qualquer um desses passos, anote o endereço exato que estava na barra no momento. É essa informação que o fornecedor do site ou da hospedagem vai precisar.

## O certificado agora vence mais rápido

HTTPS depende de um certificado digital, que tem data de validade. As regras que as autoridades certificadoras seguem, definidas pelo [CA/Browser Forum](https://github.com/cabforum/servercert/blob/main/docs/BR.md), estão encurtando essa validade em etapas:

| Certificado emitido | Validade máxima |
|---|---|
| antes de 15/03/2026 | 398 dias |
| de 15/03/2026 até 14/03/2027 | 200 dias |
| de 15/03/2027 até 14/03/2029 | 100 dias |
| a partir de 15/03/2029 | 47 dias |

O Let's Encrypt, autoridade que emite certificados gratuitos, também [anunciou](https://letsencrypt.org/2025/12/02/from-90-to-45) que vai reduzir os seus certificados de 90 para 64 dias a partir de 10 de fevereiro de 2027 e para 45 dias a partir de 16 de fevereiro de 2028, e diz que não recomenda renovar à mão, porque isso precisará ser feito com cada vez mais frequência.

O efeito para a pequena empresa é simples: se alguém renovava o certificado manualmente uma vez por ano, esse esquema já não funciona, porque desde março de 2026 o certificado novo vale no máximo 200 dias, e o prazo vai cair de novo. Quando o certificado vence, o visitante vê uma tela de erro de conexão em vez da página.

## O que perguntar ao fornecedor do site ou da hospedagem

O guia do Chromium lembra que quem não administra o próprio servidor pode precisar pedir ao provedor de hospedagem que ative o HTTPS, e que hospedagens atuais oferecem esse recurso. Antes de pedir, tenha em mãos a lista de endereços que deram aviso. As perguntas que recomendamos:

- **Todos os endereços do domínio respondem por HTTPS?** Com e sem www, e os domínios extras.
- **Quem renova o certificado, e a renovação é automática?** Peça para ver a data de vencimento do certificado atual.
- **Quem é avisado se a renovação falhar?** O ideal é que alguém seja alertado antes do vencimento, não depois que o cliente reclamar.
- **O redirecionamento de `http://` para `https://` está ativo em todas as páginas?** Assim, quem chegar por um link antigo é levado direto à versão segura.

Se o fornecedor sumiu ou você não sabe quem tem acesso ao domínio, comece por aí: o artigo [quem é o dono do domínio do seu site](/dono-do-dominio-do-site-registro-br) mostra como conferir no Registro.br.

Se preferir uma análise de fora, o [diagnóstico de site](https://www.spolaortecnologia.com.br/diagnostico-site) da Spolaor avalia como o site funciona, o que dificulta o contato e quais melhorias merecem prioridade. O diagnóstico é gratuito; as correções são contratadas à parte. Se o site for antigo demais para valer a correção, dá para conversar sobre um [site novo](https://www.spolaortecnologia.com.br/sites).

## Resumo

- Desde o Chrome 154 (outubro de 2026), o navegador pede permissão antes de abrir site público sem HTTPS.
- O aviso aparece também quando só um redirecionamento no caminho está sem HTTPS, como o endereço sem www.
- Teste o seu domínio com e sem www, os domínios extras e os links que você divulga.
- Certificados emitidos agora valem no máximo 200 dias, e o prazo vai cair para 100 dias em março de 2027: a renovação precisa ser automática e alguém precisa ser avisado se falhar.
