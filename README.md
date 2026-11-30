# Automação de Testes E2E com Playwright

Projeto de automação de testes end-to-end (E2E) desenvolvido como desafio técnico, utilizando **Playwright** e **TypeScript** para validar funcionalidades de uma aplicação web.

## Objetivo

Automatizar os principais fluxos da aplicação, garantindo a qualidade das funcionalidades, a validação de formulários, o comportamento dos componentes e a experiência do usuário em diferentes navegadores e resoluções.

## Tecnologias utilizadas

- [Playwright](https://playwright.dev/) — automação de testes E2E.
- TypeScript — linguagem utilizada no desenvolvimento dos testes.
- Node.js — ambiente de execução.
- axe-core — validações automatizadas de acessibilidade.
- Git e GitHub — versionamento do código.
- GitHub Actions — execução automatizada dos testes em pipeline CI.

## Cenários de teste

| ID | Cenário | Tipo |
|---|---|---|
| CT01 | Cadastro com dados válidos | Positivo |
| CT02 | Cadastro com dados obrigatórios inválidos | Negativo |
| CT03 | Exibição e busca na tabela de usuários | Funcional |
| CT04 | Ordenação da tabela | Funcional |
| CT05 | Paginação da tabela | Funcional |
| CT06 | Validação de componente dinâmico/assíncrono | Funcional |
| CT07 | Validação de acessibilidade | Acessibilidade |
| CT08 | Execução em resolução mobile | Responsividade |

## Cobertura dos requisitos

- Jornada principal envolvendo a tabela de usuários.
- Validação de formulários.
- Testes positivos e negativos.
- Componente dinâmico ou assíncrono.
- Validação automatizada de acessibilidade.
- Execução em resolução mobile.
- Execução automatizada em pipeline CI.
- Geração de relatório e evidências.

## Pré-requisitos

- Node.js instalado.
- Git instalado.
- NPM disponível no terminal.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/misraelsantos/front-web.git
```

Entre na pasta:

```bash
cd front-web
```

Instale as dependências:

```bash
npm ci
```

Instale os navegadores do Playwright:

```bash
npx playwright install
```

## Executando os testes

Executar todos os testes:

```bash
npx playwright test
```

Executar somente no Chromium:

```bash
npx playwright test --project=chromium
```

Executar um cenário específico:

```bash
npx playwright test tests/CT01-cadastro.spec.ts
```

## Relatórios e evidências

O projeto utiliza o relatório HTML do Playwright.

Para abrir o relatório após a execução:

```bash
npx playwright show-report
```

A configuração também prevê:

- Screenshots em caso de falha.
- Vídeos de testes com falha.
- Traces na primeira nova tentativa de execução.

Os relatórios e resultados são gerados localmente nas pastas `playwright-report` e `test-results`.

## Integração contínua (CI)

O projeto possui pipeline configurado com **GitHub Actions**, permitindo executar os testes automaticamente a partir do repositório.

Acesse as execuções:

[GitHub Actions — Histórico do pipeline](https://github.com/misraelsantos/front-web/actions)

## Repositório

[GitHub — front-web](https://github.com/misraelsantos/front-web)

---

**Projeto desenvolvido para demonstrar conhecimentos em automação de testes, qualidade de software, Playwright, TypeScript e integração contínua.**