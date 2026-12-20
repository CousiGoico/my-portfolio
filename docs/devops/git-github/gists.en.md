---
title: "Gists"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Gists"
description: "Contenido Acerca de los Gists Crear un gist Referencias Acerca de los Gists Proporcionan una manera sencilla de compartir fragmentos de código con otros usuarios. Todo gist es un repositorio Git, lo que significa que se puede bifurcar y clonar. Los gists pueden ser públicos o secretos. Los gists públicos aparecen en Discover , donde los usuarios pueden examinar los nuevos gists a medida que se crean. También se los puede buscar, para que puedas usarlos si deseas que otras personas encuentren tu trabajo y lo vean."
---
## Content

- [About Gists](#acerca-de-los-gists)
- [Create a gist](#crear-un-gist)
- [References](#referencias)

## About Gists

They provide a simple way to share code snippets with other users. Every gist is a [Git](../../otro/conceptos-tecnicos.md#git) repository, which means it can be forked and cloned.

Gists can be public or secret. Public gists appear in [Discover](https://gist.github.com/discover), where users can browse new gists as they are created. They can also be searched, so you can use them if you want other people to find your work and see it.

Secret gists do not appear in Discover and cannot be searched unless you're logged in and the author of the secret gist. Gists are not private. If you send the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of a secret gist to a friend, they can view it. But if someone you don't know discovers the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme), they can also view the gist. If you need to keep your code away from prying eyes, you might want to create a private repository.

You cannot convert a public gist to secret. However, a secret gist can be made public by editing the gist and changing the visibility to public.

You will receive a notification when:

- You are the author of a gist.
- Someone mentions you in a gist.
- To subscribe to a gist, click Subscribe at the top of any gist.

You can pin gists to your profile so that other people can view them easily.

Since gists are [Git](../../otro/conceptos-tecnicos.md#git) repositories, you can view their full commit history, which includes all the differences that exist. You can also fork or clone gists.

## Create a gist

> Note
>
> You can also create a gist if you use the [GitHub](../../otro/conceptos-tecnicos.md#github) [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos). For more information, see `gh gist create` in the [GitHub](../../otro/conceptos-tecnicos.md#github) [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) documentation.

1. Sign in to [GitHub](../../otro/conceptos-tecnicos.md#github).
2. Go to your gist homepage.
3. Optionally, in the field `Descripción del gist`, write a description for the gist.
4. In the field `Nombre de archivo incluida la extensión`, write a filename for the gist, including the file extensions.
5. In the file content field, write the text of the gist.
6. Optionally, to create a public gist, click and then click Create public gist.
7. Click Create secret gist or Create public gist.

## References

[GitHub - Docs](https://docs.github.com/es/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists)

[GitHub - Gists](https://gist.github.com/)

[GitHub - Search gists](https://gist.github.com/search)

[GitHub - Gists discover](https://gist.github.com/discover)