---
title: "GitHub Actions"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Actions"
  - "CI/CD"
description: "Contenido Introducción Eventos Ejemplo Referencias Introducción Los GitHub Actions son flujos de trabajo de desarrollo de software que se guardan en tus repositorios como ficheros con extensión .yml. Puedes crear una gran variedad de flujos de trabajo, incluido CI/CD, totalmente personalizado. Estos flujos de trabajo pueden ser ejecutados en tu máquina local o en GitHub. Plantillas Las plantillas de flujo de trabajo son plantillas que le ayudan a crear flujos de trabajo de GitHub Actions propios para un repositorio. Según la tecnologia que uses en el repositorio, GitHub te ofrece una lista de plantillas para dicha tecnologia."
---
## Content

- [Introduction](#introduccion)
- [Events](#eventos)
- [Example](#ejemplo)
- [References](#referencias)

## Introduction

[GitHub](../../otro/conceptos-tecnicos.md#github) Actions are software development workflows stored in your repositories as files with the .yml extension. You can create a wide variety of workflows, including fully customizable CI/CD workflows.

These workflows can be run on your local machine or on [GitHub](../../otro/conceptos-tecnicos.md#github).

### Templates

Workflow templates are templates that help you create [GitHub](../../otro/conceptos-tecnicos.md#github) Actions workflows tailored for a repository. Depending on the technology you use in the repository, [GitHub](../../otro/conceptos-tecnicos.md#github) offers a list of templates for that technology.

- Deployment (CD)
- Continuous Integration (CI)
- Automation: Automation workflow templates offer solutions for automating workflows, such as evaluating pull requests and applying a label based on the paths modified in the pull request, or greeting users who are collaborating for the first time in the repository.
- Code scanning
- Pages

## Events

Workflow triggers are events that cause a workflow to run. Some events have multiple activity types.

> Note
>
> Not all [webhook](../../otro/conceptos-tecnicos.md#webhook) events trigger workflows.

- Events that occur in the repository of your workflow
- Events that occur outside of [GitHub](../../otro/conceptos-tecnicos.md#github) and trigger a repository_dispatch event in [GitHub](../../otro/conceptos-tecnicos.md#github)
- Scheduled times
- Manual

The process of executing an event would be as follows:

1. An event occurs in your repository. The event has an associated commit SHA and [Git](../../otro/conceptos-tecnicos.md#git) ref.
2. [GitHub](../../otro/conceptos-tecnicos.md#github) looks in the directory `.github/workflows` at the root of your repository that are present in the associated SHA or [Git](../../otro/conceptos-tecnicos.md#git) ref of the event.
3. A workflow run is triggered for any workflow that has `on:` values matching the triggering event. Some events also require that the workflow file be present in the default branch of the repository to run.

When a workflow runs, [GitHub](../../otro/conceptos-tecnicos.md#github) sets the [GITHUB](../../otro/conceptos-tecnicos.md#github)\_SHA (commit SHA) and [GITHUB](../../otro/conceptos-tecnicos.md#github)\_REF ([Git](../../otro/conceptos-tecnicos.md#git) ref) environment variables in the runner environment.

When you use the repository `GITHUB_TOKEN` to perform tasks, events triggered by the `GITHUB_TOKEN`, except for `workflow_dispatch` and repository\_dispatch, will not create a new workflow run. This prevents you from accidentally creating recursive workflow runs.

## Event Classification

- Repository-related events

  - `push`: when pushing to a branch or tag.
  - `pull_request`: when a pull request is opened, closed, edited, or synchronized.
  - `create`: when a branch or tag is created.
  - `delete`: when a branch or tag is deleted.
  - `fork`: when someone forks the repository.
  - `watch`: when someone stars the repository.
- User and collaboration-related events

  - `issues`: when an issue is opened, edited, closed, or commented on.
  - `issue_comment`: when a comment is made on an issue or pull request.
  - `discussion`: when a discussion is created, edited, or deleted.
  - `discussion_comment`: when a comment is made on a discussion.
  - `pull_request_review`: when a pull request is reviewed.
  - `pull_request_review_comment`: when a comment is made on a PR review.
- Security and configuration-related events

  - `workflow_dispatch`: allows running the workflow manually from the [GitHub](../../otro/conceptos-tecnicos.md#github) interface.
  - `repository_dispatch`: allows running the workflow from an external [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) request.
  - `schedule`: allows running workflows on a schedule (cron).
  - `workflow_call`: allows a workflow to be called from another workflow.
  - `workflow_run`: runs after another workflow completes.
  - `check_run / check_suite`: runs when a check is executed or completes (used with external CI).
  - `deployment / deployment_status`: related to deployments.
- CI/CD and Releases events

  - `release`: when a new version (release) is created, edited, or published.
  - `package`: when a package is published, updated, or deleted.
  - `pages_build`: when [GitHub](../../otro/conceptos-tecnicos.md#github) Pages are built.
  - `pages_deployment`: when a [GitHub](../../otro/conceptos-tecnicos.md#github) Pages page is deployed.

## Elements

- name: name of the workflow.
- on: information about the trigger (this tag does not specify it)

  - {event}: here the event is specified (push, pull\_request, …)
    - {branches}: specifies the branch or branches on which the event will trigger this workflow.
  - schedule: information about the schedule for running this workflow (this tag does not specify it)
    - cron: specifies the cron at which you want the workflow to run.
  - workflow\_call: information about the workflow that calls this one (this tag does not specify it)
- jobs: information about the tasks to perform (this tag does not specify it)

  - {job\_name}: name of the workflow
    - runs-on: on which OS the workflow will run (ubuntu-latest, windows-latest, …)
    - steps: information about the steps to execute (this tag does not specify it)
      - name: name of the step.
        needs: name of the workflow that is required.
        run: command to execute.
        uses: path or name of the workflow you want to run at this point.

## Example

```
    name: .NET Build and Deploy on PR to Azure Windows App Service

    on:
    pull_request:
        branches:
        - main  # Se activa en PRs que vayan a main

    jobs:
    build-and-deploy:
        runs-on: windows-latest  # Azure App Service de Windows, simulamos entorno similar

        steps:
        - name: Checkout repository
        uses: actions/checkout@v4

        - name: Setup .NET SDK
        uses: actions/setup-dotnet@v4
        with:
            dotnet-version: '8.0.x' # O la versión de .NET que uses, ej: 7.0.x, 6.0.x, etc.

        - name: Restore NuGet packages
        run: dotnet restore

        - name: Build the project
        run: dotnet build --configuration Release --no-restore

        - name: Publish the project
        run: dotnet publish --configuration Release --output ./publish --no-build

        - name: Deploy to Azure Web App (Windows)
        uses: azure/webapps-deploy@v3
        with:
            app-name: 'NOMBRE-DE-TU-APP'   # <-- Cambia aquí al nombre real del App Service
            slot-name: 'staging'            # <-- O 'production' si quieres desplegar directamente
            publish-profile: ${{ secrets.AZURE_PUBLISH_PROFILE }}
            package: './publish'
```

## References

[GitHub docs - Actions events](https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#about-events-that-trigger-workflows)

[GitHub docs - Actions](https://docs.github.com/en/actions/about-github-actions/about-continuous-integration-with-github-actions)

[GitHub docs - Built-in automations](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations)

[GitHub docs - Configurar actions](https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository)

[GitHub docs - Workflows](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)