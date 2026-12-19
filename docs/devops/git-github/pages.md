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

## Contenido

- [Introducción](#introduccion)
  - [Tipos de sitios web](#tipos-de-sitios-web)
  - [Alojamiento en su propio dominio personalizado](#alojamiento-en-su-propio-dominio-personalizado)
  - [Recopilación de datos](#recopilacion-de-datos)
- [Referencias](#referencias)

## Introducción

Puede alojar sitios web estáticos (con HTML, JS y CSS), en [GitHub](../../otro/conceptos-tecnicos.md#github) mediante su servicio [GitHub](../../otro/conceptos-tecnicos.md#github) Pages directamente desde un repositorio. Este servicio está disponible para los repositorios publicos en planes de precios Free y en repositorios publicos y privados para los planes de pago [GitHub](../../otro/conceptos-tecnicos.md#github) Pro, [GitHub](../../otro/conceptos-tecnicos.md#github) Team y [GitHub](../../otro/conceptos-tecnicos.md#github) Enteprise (Server y [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube)). Opcionalmente ejecuta los archivos a través de un proceso de compilación y publica un sitio web.

### Tipos de sitios web

| Propiedad | Sitios de usuario y organización | Sitios del proyecto |
| --- | --- | --- |
| Archivos fuente | Debe almacenarse en un repositorio llamado `<owner>.github.io`, donde `<owner>` es el nombre de la cuenta personal u organización | Almacenado en una carpeta dentro del repositorio que contiene el código del proyecto |
| Límites | Máximo de un sitio de páginas por cuenta | Máximo de un sitio de páginas por repositorio |
| Ubicación predeterminada del sitio | `http(s)://<owner>.github.io` | `http(s)://<owner>.github.io/<repositoryname>` |

### Alojamiento en su propio dominio personalizado

Puede alojar su sitio en [GitHub](../../otro/conceptos-tecnicos.md#github)’s [github](../../otro/conceptos-tecnicos.md#github).io dominio o su propio dominio personalizado.

### Recopilación de datos

Cuando se visita un sitio de [GitHub](../../otro/conceptos-tecnicos.md#github) Pages, la dirección IP del visitante se registra y almacena por motivos de seguridad, independientemente de si el visitante ha iniciado sesión en [GitHub](../../otro/conceptos-tecnicos.md#github) o no. [Más información](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement)

## Referencias

- [GitHub docs - Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages)
- [GitHub docs - Pages dominio personalizado](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site)
- - [GitHub docs - Verificar dominio](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- - [Configurar dominio](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)



