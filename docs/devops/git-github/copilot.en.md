---
title: "Planes para Copilot"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Copilot"
  - "AI"
description: "Contenido ¿Qué es? Planes Carácteristicas Funiones de GitHub Copilot Finalización de código Copilot Chat Copilot en el CLI Revisión de código de GitHub Copilot Compatbilidad con lenguajes Copilot en pull requests Copilot workspace (versión preliminar) Completar texto del copiloto (versión preliminar) GitHub Copilot Extensions (versión preliminar) Modelos de GitHub (versión preliminar) Copilot Edits Instrucciones personalizadas de Copilot Copilot in GitHub Desktop (versión preliminar) Bases de conocimiento Copilot (solo Copilot Enterprise) Características de GitHub Copilot para administradores Administración de directivas Administración de acceso Datos de uso Archivos de exclusión Referencias ¿Qué es? GitHub Copilot es un asistente de codificación de IA que te ayuda a escribir código más rápido y con menos esfuerzo."
---
## Content

- [What is?](#que-es)
- [Plans](#planes)
- [Features](#caracteristicas)
  - [GitHub Copilot Features](#funiones-de-github-copilot)
    - [Code Completion](#finalizacion-de-codigo)
    - [Copilot Chat](#copilot-chat)
    - [Copilot in the CLI](#copilot-en-el-cli)
    - [GitHub Copilot Code Review](#revision-de-codigo-de-github-copilot)
    - [Language Compatibility](#compatbilidad-con-lenguajes)
    - [Copilot in pull requests](#copilot-en-pull-requests)
    - [Copilot workspace (preview)](#copilot-workspace-version-preliminar)
    - [Copilot text completion (preview)](#completar-texto-del-copiloto-version-preliminar)
    - [GitHub Copilot Extensions (preview)](#github-copilot-extensions-version-preliminar)
    - [GitHub Models (preview)](#modelos-de-github-version-preliminar)
    - [Copilot Edits](#copilot-edits)
    - [Custom instructions for Copilot](#instrucciones-personalizadas-de-copilot)
    - [Copilot in GitHub Desktop (preview)](#copilot-in-github-desktop-version-preliminar)
    - [Copilot knowledge bases (only Copilot Enterprise)](#bases-de-conocimiento-copilot-solo-copilot-enterprise)
  - [GitHub Copilot Features for Admins](#caracteristicas-de-github-copilot-para-administradores)
    - [Policy Management](#administracion-de-directivas)
    - [Access Management](#administracion-de-acceso)
    - [Usage Data](#datos-de-uso)
    - [Exclusion Files](#archivos-de-exclusion)
- [References](#referencias)

## What is?

[GitHub](../../otro/conceptos-tecnicos.md#github) Copilot is an AI coding assistant that helps you write code faster and with less effort.

## Plans

- **[GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Free** is available for individual developers who don't have access to Copilot from an organization or company.
- **[GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Pro** includes unlimited completions, access to Premium models in Copilot Chat, and a monthly allocation of Premium requests.
- **[GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Pro+** includes a larger allocation of Premium requests and full access to all models available in Copilot Chat.
- **[GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Business** is for organizations with a [GitHub](../../otro/conceptos-tecnicos.md#github) Free or [GitHub](../../otro/conceptos-tecnicos.md#github) Team plan, or companies on [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube). This plan allows centralized management and control of Copilot policies for organization members.
- **[GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Enterprise** is for companies that use [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube). It includes all the features of Copilot Business, plus additional enterprise-level functionalities. Enterprise owners can assign Copilot Enterprise or Copilot Business to individual organizations.

## Features

### GitHub Copilot Features

#### Code Completion

Style suggestions auto-complete from Copilot in compatible IDEs (Visual Studio Code, Visual Studio, JetBrains IDEs, Azure Data Studio, Xcode, Vim/Neovim, and Eclipse).

If you use VS Code, you can also use the following editing suggestions, which predict the location of the next edit you're likely to make and suggest a completion for it.

#### Copilot Chat

A chat interface that allows you to ask coding-related questions. [GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Chat is available on the [GitHub](../../otro/conceptos-tecnicos.md#github) website, on [GitHub](../../otro/conceptos-tecnicos.md#github) Mobile, in compatible IDEs (Visual Studio Code, Visual Studio, JetBrains IDEs, Eclipse IDE, and Xcode), and in Windows Terminal. Users can also use Copilot Chat capabilities.

#### Copilot in the CLI

A chat-like interface in the terminal where you can ask questions about the command line. You can ask Copilot to provide command suggestions or explanations about commands. Users can also integrate Copilot into Windows Terminal Canary.

#### GitHub Copilot Code Review

AI-generated code review suggestions to help you write better code. Copilot code review on the [GitHub](../../otro/conceptos-tecnicos.md#github) website is a premium feature, available with Copilot Pro, Copilot Pro+, Copilot Business, and Copilot Enterprise plans. There are two types of Copilot code reviews:

- **Selection Review**: highlight the part of the code you want and request an initial review (only available in VS Code)
- **Change Review**: request a more detailed review of all changes (available in VS Code and the [GitHub](../../otro/conceptos-tecnicos.md#github) website)

> Warning
>
> Copilot is not guaranteed to detect all issues or problems in a pull request, and it may occasionally make mistakes. Always carefully validate Copilot's comments and supplement them with a human review.

##### Language Compatibility

- C
- [C#](../../otro/conceptos-tecnicos.md#c)
- C++
- Go
- Java
- [JavaScript](../../otro/conceptos-tecnicos.md#javascript)
- Kotlin
- Markdown
- [Python](../../otro/conceptos-tecnicos.md#python)
- Ruby
- Swift
- [TypeScript](../../otro/conceptos-tecnicos.md#typescript)

#### Copilot in pull requests

AI-generated summaries of the changes made in a pull request, which files are affected, and what a reviewer should focus on during their review.

#### Copilot workspace (preview)

An environment enabled for Copilot to refine pull requests, validate changes, and integrate reviewer suggestions.

#### Copilot text completion (preview)

AI-generated text completion to help you write pull request descriptions quickly and accurately.

#### GitHub Copilot Extensions (preview)

[GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Extensions are a type of [GitHub](../../otro/conceptos-tecnicos.md#github) App that integrates the effectiveness of external tools into [GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Chat. Any user can develop Copilot Extensions for private or public use and can share them with other users through the [GitHub](../../otro/conceptos-tecnicos.md#github) Marketplace.

#### GitHub Models (preview)

Bring the power of leading large and small language models directly to users on [GitHub](../../otro/conceptos-tecnicos.md#github).

#### Copilot Edits

Copilot Edits is available in Visual Studio Code and JetBrains IDEs. Use Copilot Edits to make changes in multiple files directly from a single Copilot Chat request.

- **Edit Mode:** more detailed control over the edits Copilot proposes. You can choose the files in which Copilot can make changes, provide context to Copilot with each iteration, and decide whether to accept or reject the suggested modifications in each case.
- **Agent Mode:** when you have a specific task in mind and want to enable Copilot to edit code autonomously. Determine which files to make changes in, provide code changes and terminal commands to complete the task, and iterate to solve problems until the original task is complete. Agent mode is only available in Visual Studio Code.

#### Custom instructions for Copilot

Improve Copilot Chat responses by providing contextual details about your preferences, tools, and requirements.

#### Copilot in GitHub Desktop (preview)

Automatically generate confirmation messages and descriptions with Copilot in [GitHub](../../otro/conceptos-tecnicos.md#github) Desktop based on the changes you make in your project.

#### Copilot knowledge bases (only Copilot Enterprise)

Create and manage collections of documentation that will be used as context for conversing with Copilot. When you ask a question in Copilot Chat in [GitHub](../../otro/conceptos-tecnicos.md#github) or in VS Code, you can specify a knowledge base as context for the question.

### GitHub Copilot Features for Admins

#### Policy Management

Manage [GitHub](../../otro/conceptos-tecnicos.md#github) Copilot policies in your organization or company.

#### Access Management

Enterprise owners can specify which company organizations can use Copilot, and organization owners can specify which members of the organization can use Copilot.

#### Usage Data

Review the Copilot audit logs for your organization to understand what actions have been taken and by which users.

#### Exclusion Files

Configure Copilot to ignore certain files. This can be useful if you have files you don't want to be available to Copilot.

## References

[GitHub docs - Copilot business](https://docs.github.com/en/copilot/about-github-copilot/subscription-plans-for-github-copilot)