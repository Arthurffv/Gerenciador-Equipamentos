# Triagem Solidária — Gestão de Doações

Plataforma web de **pré-triagem de doações** (UFOP · CS1991 Projeto Integrador II).
O doador cadastra os itens antes de entregá-los; o operador da campanha aprova, recusa ou encaminha tudo online, e o sistema gera o inventário previsto.

- **Repositório:** https://github.com/Arthurffv/Gestao-de-Doacoes-Projeto-Integrador-II
- **Entrega:** Desenvolvimento e Testes (peso 40%) — 04/12/2026
- **Tipo de protótipo:** aplicação web (SPA + API REST), responsiva para celular

**Stack:** React 19 + TypeScript (Vite) · Node.js 20 + Express + TypeScript · PostgreSQL 16 · Docker Compose (2 containers: `app` e `db`).

---

## Sumário

1. [Protótipo funcional e requisitos atendidos](#1-protótipo-funcional-e-requisitos-atendidos)
2. [Instruções de build e instalação](#2-instruções-de-build-e-instalação)
3. [Estrutura do repositório](#3-estrutura-do-repositório)
4. [API](#4-api)
5. [Regras de negócio e segurança](#5-regras-de-negócio-e-segurança)
6. [Qualidade de código e testes](#6-qualidade-de-código-e-testes)
7. [Usabilidade para o público-alvo](#7-usabilidade-para-o-público-alvo)
8. [Fluxo de trabalho no Git](#8-fluxo-de-trabalho-no-git)
9. [Problemas comuns](#9-problemas-comuns)

---

## 1. Protótipo funcional e requisitos atendidos

Perfis: **Doador** (cria conta sozinho) e **Operador** (criado pelo script de seed).

| Req. | Funcionalidade | Perfil | Onde |
|---|---|---|---|
| RF01 | Cadastro e login (bcrypt, JWT de 8 h, aceite dos termos, limite de tentativas) | Doador/Operador | `backend/src/routes/auth.ts` · telas `Login` e `Cadastro` |
| RF02 | Cadastrar item de doação (só em campanha ativa e dentro do período; alimentos exigem validade) | Doador | `POST /itens` · tela *Cadastrar item* |
| RF03 | Foto opcional do item (JPEG/PNG, até 5 MB, nome UUID, entrega só por rota autenticada) | Doador | `POST/GET /itens/:id/foto` |
| RF04 | Listagem e filtros (campanha, status, categoria, estado) com paginação | Operador | `GET /itens` · tela *Painel* |
| RF05 | Triagem virtual: aprovar, recusar (com motivo), encaminhar a parceiro, marcar recebido | Operador | `PATCH /itens/:id/status` |
| RF06 | Acompanhar as próprias doações e ver local/horário/instruções de entrega | Doador | `GET /itens` · tela *Minhas doações* |
| RF07 | Relatório de inventário previsto (JSON) e exportação CSV sem dados do doador | Operador | `GET /relatorios/inventario` |
| RF08 | Gestão de campanhas e parceiros | Operador | `/campanhas`, `/parceiros` · telas *Campanhas* e *Parceiros* |
| LGPD | Exclusão da conta (anonimiza nome/e-mail e apaga fotos) | Doador | `DELETE /usuarios/me` |

**Ciclo do item:** `PENDENTE → APROVADO | RECUSADO | ENCAMINHADO → RECEBIDO`. Qualquer outra transição responde **409**.

> A numeração RF/US acima segue o Levantamento de Requisitos da dupla; ajuste se o documento usar outros códigos.

## 2. Instruções de build e instalação

### Pré-requisitos

Git, Docker Desktop (com `docker compose`) e, para desenvolvimento, Node.js 20 LTS.

### Opção A — tudo no Docker (recomendada para avaliar)

```bash
git clone https://github.com/Arthurffv/Gestao-de-Doacoes-Projeto-Integrador-II.git
cd Gestao-de-Doacoes-Projeto-Integrador-II

cp .env.example .env            # edite as senhas e o JWT_SECRET
docker compose up --build       # sobe banco + aplicação
docker compose exec app node dist/seed.js   # cria o operador inicial (1 vez)
```

Abra **http://localhost:3000**.

- Operador: o e-mail e a senha definidos em `OPERADOR_EMAIL` / `OPERADOR_SENHA` no `.env`.
- Doador: use *Criar conta* na tela de login.
- Verificação rápida da API: http://localhost:3000/api/v1/health → `{"status":"ok"}`.

### Opção B — desenvolvimento (recarrega ao salvar)

```bash
cp .env.example .env
docker compose up -d db                      # só o banco (porta 127.0.0.1:15432 pelo override)
cd backend  && npm install && npm run dev    # API em http://localhost:3000
npm run seed                                 # em outro terminal, dentro de backend/
cd frontend && npm install && npm run dev    # site em http://localhost:5173
```

> Ajuste a porta em `DATABASE_URL` no `.env` conforme o mapeamento do banco no seu ambiente
> (o `docker-compose.override.yml` expõe o PostgreSQL em `127.0.0.1:15432`).
> O Vite repassa `/api` para a porta 3000, então o front funciona sem configuração extra.

### Variáveis de ambiente (`.env`)

| Variável | Uso |
|---|---|
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | credenciais do PostgreSQL |
| `PORT` | porta da aplicação (padrão 3000) |
| `JWT_SECRET` | segredo de assinatura do token — use uma frase longa e aleatória |
| `CORS_ORIGIN` | origem permitida (em dev: `http://localhost:5173`) |
| `DATABASE_URL` | só para rodar o back-end fora do Docker |
| `OPERADOR_NOME`, `OPERADOR_EMAIL`, `OPERADOR_SENHA` | operador criado pelo seed (senha com 8+ caracteres) |

O `.env` **não** vai para o Git (está no `.gitignore`).

### Recriar o banco do zero

O `db/init.sql` só roda quando o volume está vazio:

```bash
docker compose down -v && docker compose up --build
```

## 3. Estrutura do repositório

```
backend/     API REST (Express + TypeScript). src/routes/ = uma rota por arquivo
frontend/    SPA React (Vite). Em produção é servida pelo próprio back-end
db/init.sql  Schema (4 tabelas, enums e constraints) + dados de exemplo
Dockerfile   Build em 3 etapas: compila front, compila back e gera a imagem "app"
docker-compose.yml           app + db (produção)
docker-compose.override.yml  só em desenvolvimento: abre a porta do banco em 127.0.0.1
TAREFAS.md   Quadro de tarefas da dupla
```

Modelo de dados: `usuario`, `campanha`, `parceiro`, `item_doacao`. Regras também garantidas no banco (`CHECK`): quantidade entre 1 e 9999, alimento com validade, item `ENCAMINHADO` com parceiro.

## 4. API

Base: `/api/v1`. Erros sempre no formato `{ "erro": { "codigo": "...", "mensagem": "..." } }`.

| Método e rota | Acesso | Descrição |
|---|---|---|
| `GET /health` | público | verifica API e banco |
| `POST /auth/register` · `POST /auth/login` | público | cria doador · devolve JWT |
| `GET /usuarios/me` · `DELETE /usuarios/me` | autenticado · doador | dados da sessão · anonimizar conta |
| `GET /campanhas` | autenticado | doador vê só ativas; operador vê todas |
| `POST /campanhas` · `PATCH /campanhas/:id` | operador | cria · edita |
| `GET /parceiros` · `POST /parceiros` | operador | lista · cadastra |
| `POST /itens` | doador | cadastra item |
| `GET /itens` | doador / operador | doador: só os seus; operador: todos com filtros `campanhaId`, `status`, `categoria`, `estado`, `page`, `pageSize` |
| `GET /itens/:id` · `DELETE /itens/:id` | dono ou operador · dono | detalhe · exclui (só `PENDENTE`) |
| `POST /itens/:id/foto` · `GET /itens/:id/foto` | dono · dono ou operador | envia · baixa a foto |
| `PATCH /itens/:id/status` | operador | triagem com transições validadas |
| `GET /relatorios/inventario?formato=csv\|json` | operador | inventário previsto / exportação |

## 5. Regras de negócio e segurança

- Transição de status com `UPDATE ... WHERE id = $1 AND status = 'PENDENTE'`; sem linhas alteradas → **409** (impede dois operadores decidirem o mesmo item).
- Item só entra em campanha ativa e dentro do período; alimento exige validade e não aceita data vencida.
- Doador só acessa os próprios itens: item de outro doador responde **404** (não 403).
- Rotas de operador usam `autenticar` + `exigirPerfil('OPERADOR')`.
- O CSV **não contém dados do doador** (UTF-8 com BOM, separador `;`) e neutraliza injeção de fórmula.
- Foto validada por tipo, tamanho e assinatura do arquivo; nome gerado (UUID).
- SQL sempre parametrizado (`$1`, `$2`...); validação de entrada com Zod.
- Senhas com bcrypt, limite de tentativas em login e cadastro, cabeçalhos de segurança HTTP.
- Segredos apenas no `.env`.

## 6. Qualidade de código e testes

- **TypeScript** no front e no back, com `strict`; lint do front com `oxlint` (`cd frontend && npm run lint`).
- Uma rota por arquivo, tratamento de erros centralizado (`errors.ts`) e regras de acesso em middlewares reutilizáveis.
- Schema com enums e `CHECK` constraints: o banco recusa estados inválidos mesmo se a API falhar.
- **Testes automatizados:** _(preencher após implementar — ver abaixo)_

```bash
cd backend
npm test        # Vitest + Supertest: transições de status, permissões e validações
```

Casos que os testes devem cobrir (tarefa B12): `PENDENTE → APROVADO/RECUSADO/ENCAMINHADO`, `→ RECEBIDO`, transição inválida = 409, `ENCAMINHADO` sem parceiro = 400, doador acessando item alheio = 404, doador em rota de operador = 403, alimento sem validade = 400.

## 7. Usabilidade para o público-alvo

- Fluxo curto para o doador: criar conta → escolher campanha → cadastrar item → ver status e instruções de entrega, com a mensagem "Item enviado para pré-triagem".
- Painel do operador com filtros, ações em um clique (aprovar / recusar com motivo / encaminhar / marcar recebido) e botão de exportar CSV.
- Layout responsivo (mobile-first), estados de carregando, erro e vazio, e atributos ARIA nos controles principais.
- Teste de usabilidade com 3 a 5 pessoas e PoC com organizador de campanha: _(preencher com data, nº de participantes e principais achados)_.

## 8. Fluxo de trabalho no Git

- Branch `main` protegida; uma branch por tarefa (`feat/...`, `fix/...`).
- Commits curtos no imperativo: `feat: cadastra item de doação`.
- Todo Pull Request é revisado pela outra pessoa da dupla antes do merge.

## 9. Problemas comuns

| Sintoma | Solução |
|---|---|
| `Variável de ambiente ausente` | copie `.env.example` para `.env` |
| `ECONNREFUSED` no banco | suba o banco: `docker compose up -d db` e confira a porta em `DATABASE_URL` |
| Porta 3000 ou 5432 ocupada | feche o programa que a usa ou troque a porta no `.env`/compose |
| Mudei o `init.sql` e nada mudou | recrie o banco (`docker compose down -v`) |

---

**Autores:** Arthur e Ronald · UFOP — CS1991 Projeto Integrador II
