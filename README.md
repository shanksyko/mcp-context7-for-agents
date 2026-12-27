Tudo isso foi gerado automaticamente pelo agente do openbot + cursor groq 4.7.
Foi utilizada 14 requests do coontext7-mcp e utilizado o Playwright MCP para realizar os testes da pagina web

Segue abaixo oque o site em si faz,

# Demo: Next.js + Better Auth + GitHub + SQLite

Demo simples de login com GitHub. A home mostra se você está logado.

## 1. Criar o app no GitHub

1. Abra [GitHub Developer Settings](https://github.com/settings/developers).
2. Clique em **New OAuth App**.
3. Preencha:
   - **Homepage URL:** `http://localhost:3000`
   - **Authorization callback URL:** `http://localhost:3000/api/auth/callback/github`
4. Copie o **Client ID** e gere um **Client Secret**.

## 2. Variáveis de ambiente

Crie o arquivo `.env.local` na raiz do projeto:

```env
BETTER_AUTH_SECRET=cole-um-segredo-com-pelo-menos-32-caracteres
BETTER_AUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=seu-client-id
GITHUB_CLIENT_SECRET=seu-client-secret
```

Gere o segredo com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 3. Instalar, migrar e rodar

```bash
npm install
npx @better-auth/cli migrate
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

- Sem sessão: a home mostra **Você não está logado**.
- Em `/login`, o botão **Entrar com GitHub** inicia o OAuth.
- Depois do login, a home mostra **Logado como** e-mail ou nome.
- **Sair** encerra a sessão.

O banco local fica no arquivo `better-auth.sqlite`.
