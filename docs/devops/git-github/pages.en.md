---
title: "GitHub Pages"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Pages"
description: "Contenido Introducción Tipos de sitios web Alojamiento en su propio dominio personalizado Recopilación de datos Referencias Introducción Puede alojar sitios web estáticos (con HTML, JS y CSS), en GitHub mediante su servicio GitHub Pages directamente desde un repositorio. Este servicio está disponible para los repositorios publicos en planes de precios Free y en repositorios publicos y privados para los planes de pago GitHub Pro, GitHub Team y GitHub Enteprise (Server y Cloud). Opcionalmente ejecuta los archivos a través de un proceso de compilación y publica un sitio web."
---
## Content

- [Introduction](#introduccion)
  - [Types of websites](#tipos-de-sitios-web)
  - [Hosting on your own custom domain](#alojamiento-en-su-propio-dominio-personalizado)
  - [Data collection](#recopilacion-de-datos)
- [References](#referencias)

## Introduction

You can host static websites (with HTML, JS, and CSS) on [GitHub](../../otro/conceptos-tecnicos.md#github) via its [GitHub](../../otro/conceptos-tecnicos.md#github) Pages service directly from a repository. This service is available for public repositories on the Free plan and for public and private repositories on the paid [GitHub](../../otro/conceptos-tecnicos.md#github) Pro, [GitHub](../../otro/conceptos-tecnicos.md#github) Team, and [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise (Server and [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube)) plans. Optionally, it can run the files through a build process and publish a website.

### Types of websites

| Property | User and Organization Websites | Project Websites |
| --- | --- | --- |
| Source files | Must be stored in a repository called `<owner>.github.io`, where `<owner>` is the name of the personal account or organization | Stored in a folder within the repository that contains the project's code |
| Limits | Maximum of one page site per account | Maximum of one page site per repository |
| Default site location | `http(s)://<owner>.github.io` | `http(s)://<owner>.github.io/<repositoryname>` |

### Hosting on your own custom domain

You can host your site on [GitHub](../../otro/conceptos-tecnicos.md#github)’s [github](../../otro/conceptos-tecnicos.md#github).io domain or your own custom domain.

### Data collection

When a visitor accesses a [GitHub](../../otro/conceptos-tecnicos.md#github) Pages site, the visitor's IP address is recorded and stored for security reasons, regardless of whether the visitor is logged into [GitHub](../../otro/conceptos-tecnicos.md#github) or not. [More information](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement)

## References

- [GitHub docs - Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages)
- [GitHub docs - Pages custom domain](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site)
- - [GitHub docs - Verify domain](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- - [Configure domain](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)