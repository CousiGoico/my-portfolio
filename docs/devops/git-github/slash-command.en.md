---
title: "Slash commands"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Comandos"
description: "Contenido Introducción Acerca de los comandos de barra diagonal Uso de los comandos de barra diagonal Referencias Introducción Note Los comandos de barra diagonal se encuentran actualmente en versión preliminar pública y están sujetos a cambios. Acerca de los comandos de barra diagonal Los comandos de barra diagonal facilitan la escritura de código Markdown más complejo, como tablas, listas de tareas y bloques de código. Los comandos de barra diagonal se pueden usar en cualquier campo de descripción o comentario en problemas, solicitudes de incorporación de cambios o discusiones donde este tipo de comando se pueda usar."
---
## Content

- [Introduction](#introduccion)
  - [About diagonal bar commands](#acerca-de-los-comandos-de-barra-diagonal)
  - [Using diagonal bar commands](#uso-de-los-comandos-de-barra-diagonal)
- [References](#referencias)

## Introduction

> Note
>
> Diagonal bar commands are currently in public preview and are subject to change.

### About diagonal bar commands

Diagonal bar commands make it easier to write complex Markdown code, such as tables, task lists, and code blocks.

Diagonal bar commands can be used in any description field or comment in issues, pull request discussions, or discussions where this type of command can be used.

### Using diagonal bar commands

| Get-Help | Description |
| --- | --- |
| `/code` | Inserts a Markdown code block. You choose the language. |
| `/details` | Inserts a collapsible detail area. You choose the title and content. |
| `/saved-replies` | Inserts a saved response. You choose one of the saved responses for your user account. If you add `%cursor%` to the saved response, the diagonal bar command will place the cursor at that location. |
| `/table` | Inserts a Markdown table. You choose the number of columns and rows. |
| `/template` | Shows all repository templates. You choose the template to insert. This diagonal bar command will work with issue templates and pull request templates. |

## References

[GitHub docs](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/about-slash-commands)