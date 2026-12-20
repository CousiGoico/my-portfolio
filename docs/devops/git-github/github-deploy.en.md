---
title: "GitHub Deploy con GitHub Actions"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-deploy"
tags:
  - "GitHub"
  - "Actions"
  - "CI/CD"
  - "Deploy"
  - "DevOps"
description: "Indice Introducción Estructura de un workflow Eventos de disparo Jobs y Steps Variables de entorno y Secrets Ejemplo: Despliegue en GitHub Pages Ejemplo: Despliegue en Azure Referencias Introducción GitHub Actions es una plataforma de integración y entrega continua (CI/CD) integrada directamente en GitHub. Permite automatizar el ciclo de vida del software: compilar, probar y desplegar aplicaciones directamente desde el repositorio. Los flujos de trabajo (workflows) se definen mediante archivos YAML ubicados en el directorio .github/workflows/ del repositorio. Estos archivos se activan ante determinados eventos del repositorio como un push, la apertura de un pull request, una publicación, o mediante un disparador manual."
---
## Table of Contents

1. [Introduction](#introduccion)
2. [Workflow Structure](#estructura-de-un-workflow)
3. [Trigger Events](#eventos-de-disparo)
4. [Jobs and Steps](#jobs-y-steps)
5. [Environment Variables and Secrets](#variables-de-entorno-y-secrets)
6. [Example: Deployment to GitHub Pages](#ejemplo-despliegue-en-github-pages)
7. [Example: Deployment to Azure](#ejemplo-despliegue-en-azure)
8. [References](#referencias)

### Introduction

**[GitHub](../../otro/conceptos-tecnicos.md#github) Actions** is a continuous integration and delivery (CI/CD) platform integrated directly into [GitHub](../../otro/conceptos-tecnicos.md#github). It allows you to automate the software development lifecycle: build, test, and deploy applications directly from the repository.

Workflows are defined through [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) files located in the `.github/workflows/` directory of the repository. These files are triggered by specific repository events such as a `push`, the opening of a *pull request*, a publication, or through a manual trigger.

> [GitHub](../../otro/conceptos-tecnicos.md#github) Actions is fully integrated into VS Code through the official [GitHub](../../otro/conceptos-tecnicos.md#github) Actions extension.

#### Advantages

- Native integration with [GitHub](../../otro/conceptos-tecnicos.md#github).
- Support for multiple operating systems (Linux, Windows, macOS).
- Large ecosystem of reusable *actions* in the Marketplace.
- Free for public repositories and free minutes for private repositories.

### Workflow Structure

A workflow file has the following basic structure:

```
    name: Mi Workflow

    on:
      push:
        branches:
          - main

    jobs:
      build:
        runs-on: ubuntu-latest
        steps:
          - name: Checkout del código
            uses: actions/checkout@v4

          - name: Instalar dependencias
            run: npm install

          - name: Ejecutar tests
            run: npm test

          - name: Compilar
            run: npm run build
```

The main properties are:

- **`name`**: descriptive name of the workflow.
- **`on`**: defines the events that trigger the workflow.
- **`jobs`**: list of jobs to execute.
  - **`runs-on`**: type of runner (machine) on which the job runs.
  - **`steps`**: sequence of steps within the job.
    - **`name`**: name of the step.
    - **`uses`**: reusable action from the Marketplace.
    - **`run`**: shell command to execute.

### Trigger Events

Workflows can be triggered by a variety of events:

#### Repository Events

```
    on:
      push:                          # Al hacer push
        branches: [main, develop]
      pull_request:                  # Al abrir/actualizar un PR
        branches: [main]
      release:                       # Al publicar una release
        types: [published]
```

#### Manual Trigger

```
    on:
      workflow_dispatch:             # Permite ejecutarlo manualmente
        inputs:
          environment:
            description: 'Entorno de despliegue'
            required: true
            default: 'staging'
```

#### Scheduled Trigger (cron)

```
    on:
      schedule:
        - cron: '0 8 * * 1-5'       # De lunes a viernes a las 8:00 UTC
```

### Jobs and Steps

#### Jobs in Parallel

By default, all jobs in a workflow run in parallel:

```
    jobs:
      test:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
          - run: npm test

      lint:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
          - run: npm run lint
```

#### Sequential Jobs (Dependencies)

To run jobs in order, use `needs`:

```
    jobs:
      test:
        runs-on: ubuntu-latest
        steps:
          - run: npm test

      deploy:
        needs: test              # Solo se ejecuta si 'test' tiene éxito
        runs-on: ubuntu-latest
        steps:
          - run: npm run deploy
```

#### Job Matrix

You can run the same job with different configurations using a matrix:

```
    jobs:
      test:
        strategy:
          matrix:
            node-version: [18, 20, 22]
            os: [ubuntu-latest, windows-latest]
        runs-on: ${{ matrix.os }}
        steps:
          - uses: actions/setup-node@v4
            with:
              node-version: ${{ matrix.node-version }}
          - run: npm test
```

### Environment Variables and Secrets

#### Environment Variables

```
    env:
      NODE_ENV: production
      API_URL: https://api.example.com

    jobs:
      build:
        runs-on: ubuntu-latest
        env:
          VARIABLE_LOCAL: valor
        steps:
          - name: Usar variable
            run: echo $NODE_ENV
```

#### Secrets

*Secrets* are configured in **Settings > Secrets and variables > Actions** of the repository and are referenced as follows:

```
    steps:
      - name: Desplegar
        env:
          TOKEN: ${{ secrets.MI_TOKEN }}
          DB_PASSWORD: ${{ secrets.DB_PASSWORD }}
        run: ./deploy.sh
```

### Example: Deployment to GitHub Pages

```
    name: Desplegar en GitHub Pages

    on:
      push:
        branches: [main]

    permissions:
      contents: read
      pages: write
      id-token: write

    jobs:
      build:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4

          - name: Instalar Hugo
            uses: peaceiris/actions-hugo@v3
            with:
              hugo-version: 'latest'

          - name: Compilar sitio
            run: hugo --minify

          - name: Subir artefacto
            uses: actions/upload-pages-artifact@v3
            with:
              path: './public'

      deploy:
        needs: build
        runs-on: ubuntu-latest
        environment:
          name: github-pages
          url: ${{ steps.deployment.outputs.page_url }}
        steps:
          - name: Desplegar en GitHub Pages
            id: deployment
            uses: actions/deploy-pages@v4
```

### Example: Deployment to Azure

```
    name: Desplegar en Azure App Service

    on:
      push:
        branches: [main]

    jobs:
      build-and-deploy:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4

          - name: Configurar .NET
            uses: actions/setup-dotnet@v4
            with:
              dotnet-version: '8.0.x'

          - name: Compilar proyecto
            run: dotnet publish -c Release -o ./publish

          - name: Desplegar en Azure Web App
            uses: azure/webapps-deploy@v3
            with:
              app-name: 'mi-aplicacion'
              publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
              package: ./publish
```

### References

- [Official GitHub Actions Documentation](https://docs.github.com/es/actions)
- [GitHub Actions Marketplace](https://github.com/marketplace?type=actions)
- [Workflow Syntax](https://docs.github.com/es/actions/writing-workflows/workflow-syntax-for-github-actions)
- [Action for Deployment to GitHub Pages](https://github.com/actions/deploy-pages)
- [Action for Deployment to Azure](https://github.com/azure/webapps-deploy)