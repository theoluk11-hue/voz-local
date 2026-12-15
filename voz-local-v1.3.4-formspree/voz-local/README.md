# Voz Local — v1.3.4

Portal de notícias local desenvolvido pelo Grupo J para a disciplina de Desenvolvimento Web Front-End.

## Atualizações da v1.3.4
- Revisão de versão e pacote para a entrega v1.3.4.
- Formulário de contato integrado ao Formspree por `fetch()` (AJAX), sem abrir outra aba ou depender de SMTP.
- Inclusão das notícias locais diretamente no HTML (`index.html`) com imagens locais em `img/` e leitura completa em `article.html`.
- Timer automático de 5 segundos no carrossel de destaques (`#hero`) com barra de progresso visual.
- Exibição da temperatura de Piripiri (PI) no menu superior e no bloco de Previsão do tempo.
- Correções no modo claro e na exibição do texto completo das notícias.

## Tecnologias
- HTML5, CSS3 e JavaScript (Vanilla)
- Fomantic UI 2.9.4
- Node.js 20+ para servir o site e a funcionalidade de pré-visualização de links.
- Formspree para receber mensagens do formulário de contato.

## Páginas
- `index.html`: página inicial e publicação dinâmica de notícias.
- `article.html`: leitura da notícia e comentários.
- `about.html`: informações do portal e formulário de contato.

## Estrutura
- `server.js`: servidor HTTP e rota `/api/preview` para metadados Open Graph.
- `css/custom.css`: estilos próprios, temas e responsividade.
- `js/script.js`: interações, manipulação do DOM e envio AJAX do formulário.
- `img/`: imagens e favicon.
- `.env.example`: informa que não são necessárias credenciais de e-mail no servidor.

## Formulário de contato (Formspree)
O formulário da página `about.html` envia os dados para `https://formspree.io/f/xrpkknwa` usando `fetch()` e `FormData`, com o cabeçalho `Accept: application/json`. O envio acontece em segundo plano, sem redirecionar o visitante.

Os campos possuem os atributos `name` exigidos pelo Formspree. O campo `email` permite que a resposta seja direcionada ao remetente, conforme a configuração do formulário no painel Formspree. O assunto da mensagem é enviado pelo campo `_subject`.

Não é necessário configurar `RESEND_API_KEY`, `MAIL_TO`, `MAIL_FROM`, `MAIL_USER` ou `MAIL_PASS` no Render para o formulário. A confirmação inicial do endereço e eventuais configurações de recebimento são feitas na conta Formspree.

## Execução local
1. Instale Node.js 20 ou superior.
2. Execute `npm install`.
3. Inicie com `npm start`.
4. Abra `http://localhost:3000`.

## Deploy no Render
Mantenha o serviço como **Web Service**, com `Build Command` = `npm install` e `Start Command` = `npm start`. Não são necessárias variáveis de ambiente de e-mail. O envio do formulário é feito diretamente do navegador para o endpoint Formspree por HTTPS.

**Grupo J — Fomantic UI — Render**
