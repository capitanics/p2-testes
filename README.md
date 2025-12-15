# P2 - Automação de Testes com Cucumber e Selenium

Este projeto contém a automação de testes BDD para o site **SauceDemo**, desenvolvida como parte da Atividade Avaliativa 2 (P2).

**Integrantes:**
*   Matheus Capitani Silveira
*   Caio Almeida Carvalho Lima

## Pré-requisitos

*   Node.js (versão 14 ou superior)
*   Google Chrome instalado

## Instalação

No diretório raiz do projeto, execute:

```bash
npm install
```

Isso instalará as dependências necessárias:
*   `@cucumber/cucumber`
*   `selenium-webdriver`
*   `chai`

## Execução dos Testes

Para rodar os testes automatizados, utilize o comando:

```bash
npm test
```
Ou diretamente via npx:
```bash
npx cucumber-js
```

## Estrutura do Projeto

*   `features/saucedemo.feature`: Especificação dos cenários em Gherkin.
*   `features/step_definitions/steps.js`: Implementação dos passos de teste.
*   `features/support/world.js`: Configuração do Selenium WebDriver (modo Headless).
*   `template_latex/`: Código fonte e PDF do relatório final.
