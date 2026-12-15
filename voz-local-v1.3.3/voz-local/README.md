# Voz Local — v1.3.3

Portal de notícias local desenvolvido pelo Grupo J para a disciplina de Desenvolvimento Web Front-End.

## Atualizações da v1.3.3
- Envio real de e-mails pelo formulário de contato (`about.html`) via Node.js + Nodemailer (`POST /api/contact`).
- Inclusão das 5 notícias locais diretamente no HTML (`index.html`) com imagens locais em `img/` e leitura completa em `article.html`.
- Timer automático de 5 segundos no carrossel de destaques (`#hero`) com barra de progresso visual.
- Exibição da temperatura de Piripiri (PI) no menu superior e no bloco de Previsão do tempo.
- Correção do modo claro para exibir fundo e superfícies em branco puro (`#ffffff`) e iniciar no tema claro por padrão.
- Correção na exibição dos parágrafos do texto completo na página da notícia (`article.html`).

## Tecnologias
- HTML5, CSS3 e JavaScript (Vanilla)
- Fomantic UI 2.9.4
- Node.js 18+ e Nodemailer para servir o site, prévia de metadados e envio de e-mails

## Páginas
- `index.html`: página inicial e publicação dinâmica de notícias, com resumo e texto completo.
- `article.html`: leitura da notícia e comentários.
- `about.html`: informações do portal e formulário de contato com envio por e-mail.

## Estrutura
- `server.js`: servidor HTTP, rota `/api/preview` e rota `POST /api/contact`.
- `css/custom.css`: estilos próprios, temas e responsividade.
- `js/script.js`: interações, manipulação do DOM e envio do formulário via `fetch`.
- `img/`: imagens e favicon.
- `.env.example`: modelo das variáveis de ambiente SMTP.

## Execução local
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Copie `.env.example` para `.env` e preencha suas credenciais SMTP:
   ```env
   MAIL_HOST=smtp.gmail.com
   MAIL_PORT=587
   MAIL_SECURE=false
   MAIL_USER=seu-email@gmail.com
   MAIL_PASS=sua-senha-de-app
   MAIL_TO=destinatario@exemplo.com
   ```
   > Nunca envie o arquivo `.env` para o GitHub (ele já está listado no `.gitignore`).
3. Inicie o servidor:
   ```bash
   npm start
   ```
4. Abra `http://localhost:3000`.

## Deploy e configuração no Render
No painel do seu Web Service no **Render**:
1. Mantenha `Build Command` como `npm install` e `Start Command` como `npm start` (já configurados em `render.yaml`).
2. Acesse **Environment → Environment Variables** e adicione as seguintes variáveis:
   - `MAIL_HOST`: servidor SMTP (ex.: `smtp.gmail.com`)
   - `MAIL_PORT`: porta SMTP (`587` para STARTTLS ou `465` para SSL/TLS)
   - `MAIL_SECURE`: `false` para porta `587`, ou `true` para porta `465`
   - `MAIL_USER`: endereço de e-mail usado para autenticar no SMTP
   - `MAIL_PASS`: senha ou **Senha de App** (no Gmail, crie em *Conta Google → Segurança → Verificação em duas etapas → Senhas de app*)
   - `MAIL_TO`: endereço de destino que receberá as mensagens (ex.: `destinatario@exemplo.com`)
3. Salve e aguarde o redeploy automático do Render.

### Como proteger o destinatário sem expor no código
O e-mail de destino (`MAIL_TO`) não fica gravado no HTML, CSS, JavaScript do navegador nem no código-fonte enviado ao GitHub. Ele é lido exclusivamente no servidor (`process.env.MAIL_TO`). Assim, basta editar a variável `MAIL_TO` no painel do Render (ou no seu `.env` privado) sempre que quiser alterar o destinatário, sem alterar código nem compartilhar o endereço no repositório.

**Grupo J — Fomantic UI — Render**
