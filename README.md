# Sistema de Gestão de Equipamentos
 
Aplicação web com banco de dados para centralizar o cadastro de equipamentos de uma empresa da área ambiental, o controle de calibrações e manutenções, o armazenamento dos certificados e o acompanhamento automático dos prazos.
 
Trabalho de **Sistemas Web**, desenvolvido em dupla:
 
- Arthur Fernando Fernandes Vasconcelos — 23.1.8072
- Vinícius Silva de Oliveira — 23.2.8132
 
**Stack:** React 19 + TypeScript (Vite, Tailwind CSS) · Node.js + Express 5 + TypeScript · PostgreSQL 16 + Prisma ORM · MinIO (S3) · Docker Compose.
 
---
 
## Sumário
 
1. [Visão geral](#1-visão-geral)
2. [Etapas do projeto](#2-etapas-do-projeto)
   - [Etapa 1 – Empresa e problema](#etapa-1--escolha-da-empresa-e-identificação-do-problema)
   - [Etapa 2 – Pitch da proposta](#etapa-2--pitch-da-proposta)
   - [Etapa 3 – Levantamento de requisitos](#etapa-3--levantamento-de-requisitos)
   - [Etapa 4 – Planejamento da solução](#etapa-4--planejamento-da-solução)
   - [Etapa 5 – Implementação](#etapa-5--implementação)
   - [Etapa 6 – Avaliação de UX](#etapa-6--avaliação-da-experiência-do-usuário-ux)
   - [Etapa 7 – Apresentação dos resultados](#etapa-7--apresentação-dos-resultados)
3. [Como executar](#3-como-executar)
4. [Estrutura do repositório](#4-estrutura-do-repositório)
5. [Segurança](#5-segurança)
6. [Verificações realizadas](#6-verificações-realizadas)
7. [Problemas comuns](#7-problemas-comuns)
 
---
 
## 1. Visão geral
 
Uma empresa da área ambiental usa diversos equipamentos (anemômetros, termômetros, manômetros, balanças, vidrarias etc.) que passam por calibrações e manutenções periódicas. Os dados ficavam em planilhas (formulário **FOR 0042**) e em pastas de documentos separadas.
 
O sistema substitui essas planilhas por um ambiente único:
 
- cadastro de equipamentos organizado em três setores (**Campo**, **Laboratório** e **Vidrarias**);
- histórico de calibrações, manutenções e análises críticas de cada equipamento;
- certificados e documentos anexados diretamente ao registro;
- situação de prazo calculada automaticamente (vencido, à vencer, não vencido, sem registro);
- painel com indicadores, alertas e busca global;
- três perfis de acesso: **Administrador**, **Editor** e **Leitor**.
 
Os documentos de cada etapa estão na pasta [`docs/`](docs/).
 
---
 
## 2. Etapas do projeto
 
| Etapa | Entrega | Documento |
|---|---|---|
| 1 | Empresa e problema | [`docs/etapa1_problema.pdf`](docs/etapa1_problema.pdf) |
| 2 | Pitch da proposta | [`docs/etapa2_pitch.pdf`](docs/etapa2_pitch.pdf) |
| 3 | Levantamento de requisitos | [`docs/etapa3_requisitos.pdf`](docs/etapa3_requisitos.pdf) |
| 4 | Planejamento da solução | [`docs/etapa4_planejamento.pdf`](docs/etapa4_planejamento.pdf) |
| 5 | Implementação | [`docs/etapa5_implementacao.pdf`](docs/etapa5_implementacao.pdf) |
| 6 | Avaliação de UX | _(a incluir)_ |
| 7 | Apresentação dos resultados | _(a incluir)_ |
 
### Etapa 1 – Escolha da empresa e identificação do problema
 
**Empresa.** Empresa da área ambiental que utiliza vários equipamentos no dia a dia. Para garantir a confiabilidade dos resultados, eles passam por calibração e manutenção periódicas. Cada equipamento tem dados cadastrais (descrição, fabricante, modelo, número de série, identificação) e registros de calibrações, certificados, análises críticas e manutenções.
 
**Problema.** Essas informações são mantidas em planilhas e documentos separados. Com o crescimento da quantidade de equipamentos, ficam mais trabalhosos atualizar os dados, localizar o histórico de uma máquina específica e conferir calibrações antigas.
 
**Relevância.** Centralizar os dados em uma aplicação web com banco de dados reduz a dependência de planilhas, facilita a consulta e permite relacionar equipamentos, calibrações, análises críticas e manutenções de forma estruturada.
 
### Etapa 2 – Pitch da proposta
 
Apresentação de 5 minutos ([`docs/etapa2_pitch.pdf`](docs/etapa2_pitch.pdf)):
 
- **Empresa:** área ambiental, com muitos equipamentos calibrados e mantidos com rigor.
- **Problema:** o gargalo é a organização dos dados (cadastro, certificados, análise crítica e histórico de manutenção), gerenciados manualmente em várias planilhas.
- **Impactos:** atualizar dados fica mais trabalhoso, achar o histórico de uma máquina é difícil e checar calibrações antigas é lento.
- **Solução:** aplicação web com banco de dados, um ambiente único e estruturado no lugar das planilhas.
- **Público-alvo:** uso interno; técnicos de laboratório, analistas ambientais e equipe de manutenção e qualidade.
- **Funcionalidades previstas:** cadastro e gestão de equipamentos, registro de manutenções, controle e anexo de certificados e análises críticas, consulta do histórico completo.
- **Tecnologias propostas:** React com TypeScript, Node.js ou Java com Spring Boot, PostgreSQL e Docker. _(Na implementação foi escolhido Node.js.)_
- **Benefícios:** informação centralizada, fim das planilhas espalhadas, histórico na hora, documentos à mão e facilidade para crescer.
 
### Etapa 3 – Levantamento de requisitos
 
Documento completo: [`docs/etapa3_requisitos.pdf`](docs/etapa3_requisitos.pdf).
 
**Objetivo geral.** Centralizar e organizar, em uma aplicação web com banco de dados, as informações cadastrais, as calibrações, os certificados, as análises críticas e as manutenções dos equipamentos, substituindo as planilhas e facilitando o acompanhamento de prazos.
 
**Perfis de usuário**
 
| Perfil | Permissões |
|---|---|
| Administrador | Tudo o que o Editor faz, mais o gerenciamento de usuários |
| Editor | Cadastrar, editar e excluir equipamentos, calibrações, manutenções e análises críticas; anexar arquivos |
| Leitor | Pesquisar, ver painel, listas e fichas e abrir certificados, sem alterar nada |
 
**Requisitos funcionais** (resumo; o detalhamento está no documento)
 
| Grupo | Requisitos | Situação |
|---|---|---|
| Acesso e usuários | RF01 login/logout · RF02 perfis · RF03 gestão de usuários · RF04 troca de senha | Implementados |
| | RF05 recuperação de senha por e-mail | Planejado |
| Equipamentos | RF06 cadastro · RF07 edição · RF08 exclusão · RF09 status · RF10 listas por setor · RF11 pesquisa · RF13 ficha com histórico | Implementados |
| | RF12 filtros, ordenação e paginação | Planejado |
| Calibrações e análises | RF14 a RF17 calibrações e certificados · RF18 certificados em lote · RF19 análises críticas | Implementados |
| Manutenções | RF20, RF21 | Implementados |
| Situação e alertas | RF22 a RF25 cálculo de situação, painel e sino de alertas | Implementados |
| | RF26 resumo diário por e-mail | Planejado |
| Importação e relatórios | RF27 importação das planilhas | Implementado |
| | RF28 relatórios em Excel/PDF · RF29 log de auditoria | Planejados |
 
**Requisitos não funcionais (principais):** navegação que segue a organização das planilhas (RNF01), mensagens em português e datas dd/mm/aaaa (RNF02), responsividade (RNF04, parcial), acessibilidade WCAG 2.1 AA como meta (RNF05, parcial), senhas com scrypt e sessão em cookie httpOnly (RNF08), permissões e validação no servidor (RNF09), bloqueio após 5 tentativas de login (RNF10), arquivos em armazenamento privado com links temporários (RNF11), banco com integridade e migrações versionadas (RNF14), ambiente reproduzível com Docker Compose (RNF17) e API de arquivos compatível com S3 (RNF19). Itens a validar na Etapa 6: RNF03 (ações em até três cliques) e RNF06 (listagem em até 2 s). Backup periódico (RNF15) ficou planejado.
 
**Regras de negócio (principais)**
 
- **RN02:** o código do equipamento é único dentro do setor.
- **RN03:** equipamento não crítico sem calibração = "não precisa de calibração"; crítico sem calibração = "sem registro".
- **RN06:** calibrações e manutenções formam histórico; o registro mais recente define a situação atual.
- **RN08/RN09:** a próxima data é informada ou calculada (data + intervalo em meses, de 1 a 600); a situação é sempre calculada: **vencido** (prazo passou), **à vencer** (faltam até 30 dias), **não vencido** (mais de 30 dias).
- **RN10/RN12:** arquivos (PDF ou imagem, até 20 MB) ficam no MinIO, e o banco guarda só a referência; excluir uma calibração apaga o certificado, e excluir um equipamento apaga todo o histórico.
- **RN13/RN14:** na importação, códigos repetidos mantêm a primeira ocorrência e as demais são relatadas; um setor que já tem dados não é sobrescrito sem pedido explícito.
- **RN16/RN17:** só usuários autenticados acessam; senha de 8 a 128 caracteres; usuários desativados não entram.
 
### Etapa 4 – Planejamento da solução
 
Documento completo: [`docs/etapa4_planejamento.pdf`](docs/etapa4_planejamento.pdf). Artefatos produzidos:
 
- **Personas:** Carla (técnica de campo, Editor), Roberto (analista de qualidade, Editor), Marcos (coordenador do laboratório, Administrador) e Juliana (auxiliar de laboratório, Leitor).
- **Cenários de uso:** conferir um equipamento antes de ir a campo, registrar uma nova calibração com certificado e planejar a semana pelo painel.
- **Histórias de usuário:** 26 histórias (HU01 a HU26) com critérios de aceitação, ligadas aos requisitos funcionais.
- **Diagramas:** mapa de navegação, casos de uso, arquitetura em camadas, fluxo de "registrar calibração com certificado" e máquina de estados da situação de prazo.
- **Modelo de banco de dados:** relacional, em PostgreSQL via Prisma.
 
```
equipamentos ──1:N── calibracoes
             ──1:N── manutencoes
             ──1:N── analises_criticas
usuarios  (independente: quem entra e com qual perfil)
```
 
  Decisões de modelagem: histórico em tabelas separadas, código único por setor `(setor, codigo)`, arquivos fora do banco (só a chave), situação calculada (não é coluna), exclusão em cascata e índices em setor, status e datas de vencimento.
- **Wireframes e protótipo de baixa fidelidade:** login, painel, lista por setor, ficha do equipamento, formulário em janela e gestão de usuários.
 
### Etapa 5 – Implementação
 
Documento completo: [`docs/etapa5_implementacao.pdf`](docs/etapa5_implementacao.pdf).
 
**Telas:** Login · Painel (indicadores de calibração e manutenção, quadro por setor, vencimentos urgentes e sino de alertas) · Lista por setor com abas Geral, Calibração e Manutenção · Ficha do equipamento · Busca global · Usuários (somente administrador).
 
**Como cada exigência foi atendida**
 
| Exigência | Implementação |
|---|---|
| Interface responsiva | Tailwind CSS; em telas estreitas o menu lateral vira gaveta e as tabelas rolam na horizontal dentro do quadro |
| Navegação funcional | React Router 7 com rotas `/login`, `/`, `/:setor/:aba`, `/equipamentos/:id` e `/usuarios`; rotas protegidas por sessão e perfil |
| Persistência de dados | PostgreSQL com três migrações Prisma; arquivos em bucket privado do MinIO |
| Validação de formulários | Zod no servidor, com mensagens em português exibidas sob cada campo |
| Operações CRUD | Equipamentos, calibrações, manutenções, análises críticas, certificados/documentos e usuários (usuários são desativados, não excluídos) |
| Integração front-back | API REST em JSON; sessão em cookie httpOnly; a interface volta ao login quando a sessão expira |
 
**Validações principais**
 
| Dado | Regras |
|---|---|
| E-mail | formato válido, minúsculas, único |
| Senha | 8 a 128 caracteres; a senha atual é exigida para trocá-la |
| Equipamento | código, nome e qualificação obrigatórios; código único no setor |
| Calibração | exige a data ou o nº do certificado; intervalo inteiro de 1 a 600 meses |
| Manutenção | tipo e data obrigatórios; periodicidade de 1 a 600 meses; custo não negativo |
| Análise crítica | data, analista, parecer e conformidade obrigatórios |
| Arquivos | PDF ou imagem até 20 MB; o conteúdo é conferido (arquivo renomeado ou corrompido é recusado) |
 
**Rotas da API** (todas sob `/api`; exceto login/logout, exigem sessão)
 
| Rotas | Função |
|---|---|
| `POST /auth/login`, `POST /auth/logout`, `GET /auth/eu`, `PUT /auth/senha` | Sessão e senha |
| `GET /dashboard` · `GET /busca` | Painel e busca global |
| `GET, POST /setores/:setor/equipamentos` | Lista e cadastro por setor |
| `GET, PUT, DELETE /equipamentos/:id` | Ficha, edição e exclusão |
| `POST /equipamentos/:id/calibracoes` · `PUT, DELETE /calibracoes/:id` | Calibrações |
| `POST, GET, DELETE /calibracoes/:id/certificado` | Certificado (envio, link temporário, remoção) |
| `POST /equipamentos/:id/manutencoes` · `PUT, DELETE /manutencoes/:id` | Manutenções |
| `POST /equipamentos/:id/analises-criticas` · `PUT, DELETE /analises-criticas/:id` | Análises críticas |
| `POST, GET, DELETE /analises-criticas/:id/arquivo` | Documento da análise |
| `GET, POST /usuarios` · `PUT /usuarios/:id` | Gestão de usuários |
| `GET /saude` | Verificação da API (pública) |
 
**Importação dos dados existentes**
 
- `importar-planilhas.ts`: lê as três planilhas FOR 0042 e carrega **928 equipamentos** (369 em Campo, 147 em Laboratório e 412 em Vidrarias) com seus históricos. Tem modo de ensaio (`--dry`) e relata inconsistências (foram encontrados 15 códigos repetidos).
- `importar-certificados.ts`: anexa em lote os certificados guardados em pastas à calibração mais recente de cada equipamento. É seguro repetir. Em ensaio com a pasta de Vidrarias, 342 certificados seriam anexados automaticamente.
 
**Limitações e trabalhos futuros**
 
- Filtros, ordenação e paginação nas tabelas (hoje todas as linhas do setor são carregadas).
- Recuperação de senha e resumo diário de vencimentos por e-mail.
- Trilha de auditoria (quem alterou o quê e quando).
- Exportação de relatórios em Excel e PDF.
- Em celulares, exibir cada equipamento como cartão em vez de tabela larga.
- Reforços para produção: HTTPS, rotina de backup, publicar banco e MinIO só na máquina local, trocar senhas padrão e exigir o segredo de sessão.
- Hoje cada instalação tem o seu próprio banco; para uso por várias pessoas é preciso hospedar o sistema em um servidor.
 
### Etapa 6 – Avaliação da Experiência do Usuário (UX)
 
> _A preencher com o relatório da etapa._
 
- **Perfil dos participantes:** _(3 a 5 usuários representativos do público-alvo)_
- **Tarefas realizadas:** _…_
- **Dificuldades encontradas:** _…_
- **Sugestões de melhoria:** _…_
- **Ajustes implementados após os testes:** _…_
 
Requisitos a validar nesta etapa: **RNF03** (ações frequentes em até três cliques) e **RNF06** (listagem de um setor em até 2 segundos).
 
### Etapa 7 – Apresentação dos resultados
 
| Tópico | Onde está |
|---|---|
| Empresa escolhida | [Etapa 1](#etapa-1--escolha-da-empresa-e-identificação-do-problema) |
| Problema identificado | [Etapa 1](#etapa-1--escolha-da-empresa-e-identificação-do-problema) |
| Solução desenvolvida | [Visão geral](#1-visão-geral) e [Etapa 5](#etapa-5--implementação) |
| Apresentação e utilização da aplicação | [Como executar](#3-como-executar) e telas da Etapa 5 |
| Requisitos implementados | [Etapa 3](#etapa-3--levantamento-de-requisitos) |
| Resultados da avaliação de UX | [Etapa 6](#etapa-6--avaliação-da-experiência-do-usuário-ux) |
| Principais desafios encontrados | _(a preencher)_ |
| Melhorias futuras | [Limitações e trabalhos futuros](#etapa-5--implementação) |
 
---
 
## 3. Como executar
 
### Pré-requisitos
 
Node.js 20.19 ou superior, Docker Desktop (com `docker compose`) e Git.
 
### Passo a passo
 
**1. Variáveis de ambiente e infraestrutura (PostgreSQL + MinIO)**
 
```bash
git clone https://github.com/Arthurffv/Gerenciador-Equipamentos.git
cd Gerenciador-Equipamentos
 
cp .env.example .env              # PowerShell: Copy-Item .env.example .env
docker compose up -d
```
 
**2. Backend**
 
```bash
cd backend
cp .env.example .env              # PowerShell: Copy-Item .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy         # aplica as 3 migrações
npm run admin -- "Seu Nome" voce@email.com "senha-com-8-ou-mais"
npm run dev                       # API em http://localhost:3001
```
 
Edite o `backend/.env`: a porta do `DATABASE_URL` deve ser igual a `POSTGRES_PORT` do `.env` da raiz, e o `JWT_SECRET` deve ser uma frase longa e aleatória.
 
**3. Frontend** (em outro terminal)
 
```bash
cd frontend
npm install
npm run dev                       # site em http://localhost:5173
```
 
Entre com o administrador criado no passo 2. Acesse sempre por `localhost` (sem alternar com `127.0.0.1`), senão o navegador descarta o cookie de sessão.
 
**4. Importar os dados existentes (opcional)**
 
Coloque as planilhas FOR 0042 em `backend/dados/` e, dentro de `backend`:
 
```bash
npm run importar -- --dry                 # só simula e mostra o relatório
npm run importar                          # mescla: adiciona só os equipamentos novos
npx tsx scripts/importar-certificados.ts  # anexa certificados em lote (opcional)
```
 
### Serviços e portas
 
| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:5173 |
| API | http://localhost:3001 (verificação: `/api/saude`) |
| PostgreSQL | `localhost:5432` (configurável por `POSTGRES_PORT`) |
| MinIO (API S3) | http://localhost:9000 |
| MinIO (console) | http://localhost:9001 |
 
### Variáveis de ambiente
 
**`.env` (raiz, usado pelo Docker Compose)**
 
| Variável | Uso |
|---|---|
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | credenciais do PostgreSQL |
| `POSTGRES_PORT` | porta do banco no seu computador |
| `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD`, `MINIO_BUCKET` | credenciais e bucket do MinIO |
 
**`backend/.env`**
 
| Variável | Uso |
|---|---|
| `DATABASE_URL` | conexão com o PostgreSQL (mesma porta de `POSTGRES_PORT`) |
| `PORT` | porta da API (padrão 3001) |
| `MINIO_ENDPOINT`, `MINIO_PORT`, `MINIO_USE_SSL`, `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD`, `MINIO_BUCKET` | mesmos valores do `.env` da raiz |
| `JWT_SECRET` | segredo de assinatura da sessão (obrigatório em produção) |
| `SESSAO_HORAS` | duração da sessão em horas (padrão 8) |
| `FRONTEND_URL` | origens permitidas pelo CORS (várias separadas por vírgula) |
| `FUSO_HORARIO` | fuso usado no cálculo de vencimentos (`America/Sao_Paulo`) |
 
Os arquivos `.env` não vão para o Git.
 
### Como conferir que está funcionando
 
- `http://localhost:3001/api/saude` responde `{"ok":true}`.
- O console do MinIO (http://localhost:9001) mostra o bucket `certificados`.
- `cd backend && npm run typecheck` compila o backend sem erros.
- `cd frontend && npm run build` e `npm run lint` passam sem erros.
- Roteiro manual: entrar, cadastrar um equipamento, registrar uma calibração com certificado em PDF, abrir o certificado e conferir o painel e a busca global.
 
---
 
## 4. Estrutura do repositório
 
```
docker-compose.yml        PostgreSQL e MinIO
docs/                     documentos das etapas (PDF)
backend/
  prisma/                 schema.prisma e migrações
  scripts/                criar-admin, criar-bucket, importar-planilhas, importar-certificados
  src/
    server.ts             configuração do Express e das rotas
    auth.ts, senha.ts     sessão, perfis e hash de senha (scrypt)
    validacao.ts          regras de validação (Zod)
    status.ts             cálculo das situações de prazo
    storage.ts            envio e leitura de arquivos no MinIO
    routes/               equipamentos, calibrações, manutenções, análises,
                          usuários, painel, busca, arquivos
frontend/
  src/
    pages/                Login, Painel, Setor, Equipamento, Usuários
    components/           layout, formulários, tabelas e avisos
    api/                  chamadas à API
    auth/                 sessão e rotas protegidas
```
 
---
 
## 5. Segurança
 
- **Senhas:** hash scrypt com sal aleatório; a senha nunca é armazenada.
- **Sessão:** JWT em cookie `httpOnly`, `SameSite=Lax`, validade de 8 horas.
- **Login:** após 5 tentativas seguidas com senha errada, o e-mail fica bloqueado por 15 minutos; o tempo de resposta não revela quais e-mails existem.
- **Perfis:** Leitor consulta, Editor altera dados e Administrador gerencia usuários, sempre conferido no servidor.
- **Origem das requisições:** alterações vindas de outros sites são recusadas.
- **Arquivos:** bucket privado e links temporários (5 minutos); tipo, tamanho e conteúdo são conferidos no envio.
- **Segredos:** chaves e senhas ficam em variáveis de ambiente, fora do repositório.
 
---
 
## 6. Verificações realizadas
 
Registradas no backlog da equipe: compilação e análise estática sem erros, aplicação das três migrações em banco limpo, roteiro de 22 passos no navegador (login, painel, busca, usuários e perfis), 14 verificações do CRUD com certificados, testes com entradas hostis e 20 verificações de segurança, todos concluídos com sucesso.
 
Limites dessas verificações: o Prisma foi executado por um adaptador, o MinIO foi substituído por um servidor S3 de teste e não houve teste no Windows. O projeto não tem testes automatizados.
 
---
 
## 7. Problemas comuns
 
| Sintoma | Solução |
|---|---|
| `ECONNREFUSED` ou `P1001` no Prisma | suba o banco (`docker compose up -d`) e confira a porta no `DATABASE_URL` |
| Porta 5432 ocupada | altere `POSTGRES_PORT` no `.env` da raiz e use a mesma porta no `DATABASE_URL` |
| Login funciona mas a sessão cai | acesse sempre por `localhost` ou sempre por `127.0.0.1`, sem misturar |
| Upload ou download de arquivo falha | o MinIO não está de pé; confira `docker compose ps` e as variáveis `MINIO_*` |
| `process.loadEnvFile is not a function` | atualize o Node.js para 20.19 ou superior |
| Aviso de `JWT_SECRET` não definido | defina o `JWT_SECRET` no `backend/.env` |
| Imagem do MinIO não baixa | o compose usa `cgr.dev/chainguard/minio`; confira o acesso a esse registry |
 
