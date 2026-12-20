---
title: "Wikis"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Wikis"
description: "Contenido Introduccción Agregar o eliminar páginas wiki Editar páginas Wiki Wiki localmente Acerca de los nombres de archivo wiki Crear un pie de página o barra lateral para tu wiki Crear una carpeta Crear una barra lateral Crear un pie de página o barra lateral de manera local Buscar wikis Referencias Introducción Cada repositorio de GitHub viene equipado con una sección para hospedar documentación, denominada wiki. Puedes usar la wiki de tu repositorio para compartir contenido en forma completa acerca de tu proyecto, como por ejemplo cómo usarlo, cómo lo diseñaste o sus principios básicos. Un archivo README rápidamente dice lo que puede hacer tu proyecto, mientras que puedes usar una wiki para proporcionar documentación adicional."
---
## Content

- [Introduction](#introduccion)
  - [Add or remove wiki pages](#agregar-o-eliminar-paginas-wiki)
  - [Edit Wiki Pages](#editar-paginas-wiki)
  - [Wiki Locally](#wiki-localmente)
  - [About Wiki File Names](#acerca-de-los-nombres-de-archivo-wiki)
  - [Create a footer or sidebar for your wiki](#crear-un-pie-de-pagina-o-barra-lateral-para-tu-wiki)
    - [Create a folder](#crear-una-carpeta)
    - [Create a sidebar](#crear-una-barra-lateral)
    - [Create a footer or sidebar locally](#crear-un-pie-de-pagina-o-barra-lateral-de-manera-local)
  - [Search wikis](#buscar-wikis)
- [References](#referencias)

## Introduction

Every [GitHub](../../otro/conceptos-tecnicos.md#github) repository comes equipped with a section for hosting documentation, called a wiki. You can use your repository's wiki to share complete content about your project, such as how to use it, how you designed it, or its basic principles. A README quickly tells what your project can do, while you can use a wiki to provide additional documentation.

If you create a wiki in a public repository, it will be available to the public. If you create a wiki in a private repository, only users who have access to the repository can access the wiki.

> Note
>
> Search engines only index wikis with 500 or more stars that you configure to avoid public editing. If you need search engines to index your content, you can use [GitHub](../../otro/conceptos-tecnicos.md#github) Pages in a public repository.
> [!NOTE]
> For performance reasons, wikis have a temporary limit of 5000 total files, regardless of file type. If you exceed this limit, some pages may not be accessible to users. If you need a larger wiki, it is recommended to use [GitHub](../../otro/conceptos-tecnicos.md#github) Pages.
> [!IMPORTANT]
> This feature is not available in free account private repositories.

### Add or Remove Wiki Pages

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the main page of the repository.
2. In the repository name, click `Wiki`.
3. In the top right corner of the page, click New page.
4. Optionally, to write in a format other than Markdown, use the dropdown menu `Modo de edición` to choose a different format.
5. Use the text editor to add the content of your page.
6. In the field `Editar mensaje`, write a confirmation message that describes the new file you are adding.
7. To confirm the changes to the wiki, click Save page.

### Edit Wiki Pages

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the main page of the repository.
2. In the repository name, click `Wiki`.
3. Scroll to the page you want to change using the wiki sidebar on the right. In the top right corner of the page, click `Editar`.
4. Use the text editor to modify the content of the page.
5. In the field `Editar mensaje`, write a confirmation message that describes the new file you are adding.
6. To confirm the changes to the wiki, click `Guardar página`.

### Wiki Locally

Wikis are part of Git repositories, so you can make changes locally and push them to your repository through a [Git](../../otro/conceptos-tecnicos.md#git) workflow.

Each wiki provides an easy way to clone its contents to your computer. Once you have created an initial page on [GitHub](../../otro/conceptos-tecnicos.md#github), you can clone the repository on your machine using the provided [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) address:

```
    $ git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.wiki.git
    # Clones the wiki locally
```

### About Wiki File Names

The file name determines the title of your wiki page, and the file extension determines how the wiki content is presented.

Wikis use [our open source markup library](https://github.com/github/markup)
to convert the markup and determines which converter to use based on the file extension.

Do not use the following characters in wiki page titles: `\ / : * ? " < > |`.

### Create a Footer or Sidebar for Your Wiki

You can add a custom sidebar or footer to your wiki to provide readers with more contextual information.

#### Create a Folder

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the main page of the repository.
2. In the repository name, click `Wiki`.
3. At the bottom of the page, click `Add a custom footer` (Add a custom footer).
4. Use the text editor to write the content you want your footer to have.
5. In the field `Editar mensaje`, write a confirmation message that describes the footer you are adding.
6. To confirm the changes to the wiki, click `Save Page` (Save page).

#### Create a Sidebar

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the main page of the repository.
2. In the repository name, click `Wiki`.
3. Click `Agregar una barra lateral personalizada` on the right side of the page.
4. Use the text editor to add the content of your page.
5. In the field `Editar mensaje`, write a confirmation message that describes the footer you are adding.
6. To confirm the changes to the wiki, click `Save Page` (Save page).

#### Create a Footer or Sidebar Locally

If you create a file named `_Footer.<extension>` or `_Sidebar.<extension>`, we will use them to populate the wiki's footer and sidebar, respectively. Just like any other wiki page, the extension you choose for these files determines how they are represented.

## Search Wikis

You can search wikis globally across all [GitHub](../../otro/conceptos-tecnicos.md#github), or search wikis within a specific repository or organization.

| Query | Example |
| --- | --- |
| `user:USERNAME` | `user:defunkt` searches wiki pages of repositories owned by @defunkt. |
| `org:ORGNAME` | `org:github` searches wikis in repositories owned by the [GitHub](../../otro/conceptos-tecnicos.md#github) organization. |
| `repo:USERNAME/REPOSITORY` | `repo:defunkt/gibberish` searches wiki pages of the "gibberish" repository owned by @defunkt. |
| `in:title` | `usage in:title` searches wiki page titles containing the word "usage". |
| `in:body` | `installation in:body` searches wiki pages containing the word "installation" in the main body text. |
| `updated:YYYY-MM-DD` | `usage updated:>2016-01-01` searches wiki pages containing the word "usage" that were last updated after 01-01-2016. |

## References

[GitHub - docs](https://docs.github.com/es/communities/documenting-your-project-with-wikis/about-wikis)

[GitHub - docs](https://docs.github.com/es/search-github/searching-on-github/searching-wikis)

[GitHub - docs](https://docs.github.com/es/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax)