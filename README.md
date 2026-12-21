# clone-tabnews-ia

Aprendendo a fazer um projeto do zero com IA.

Site em Next.js 16.2.12 com App Router, React e JavaScript (ES Modules).
Requer Node.js 20.9 ou superior; prefira uma versão LTS suportada.

```sh
npm install
# Na primeira configuração, copie o exemplo e escolha uma senha local.
cp -n .env.example .env.development
docker compose -f infra/compose.yaml up -d --wait database
npm run dev
```

Abra http://localhost:3000.

Para executar em produção:

```sh
npm run build
npm start
```

Execute `npm test` para gerar o build e testar as respostas HTTP de produção
com o Vitest. O servidor local é encerrado ao final dos testes.

A rota `GET /api/v1/status` e os testes E2E precisam do PostgreSQL em execução.
Os testes carregam as variáveis `POSTGRES_*` de `.env.development`. Em produção,
defina essas variáveis no ambiente do servidor.
