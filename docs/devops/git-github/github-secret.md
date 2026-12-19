---
title: "Secret"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "Seguridad"
  - "Secretos"
description: "Los secretos pueden estar establecidos a nivel de repositorio u organización para posteriormente usarlos en GitHub Actions. Los secretos de usuario, organización y repositorios pueden ser establecidos para usarlos en Codespaces. Los secretos de entorno pueden ser usados también en GitHub actions. gh secret delete Definición Elimina un secreto en uno de los siguientes niveles: repositorio (por defecto): disponible para Actions o Dependabot en un repositorio. entorno: disponible para Actions en un entorno de despliegue en un repositorio."
---

Los secretos pueden estar establecidos a nivel de repositorio u organización para posteriormente usarlos en [GitHub](../../otro/conceptos-tecnicos.md#github) Actions. Los secretos de usuario, organización y repositorios pueden ser establecidos para usarlos en Codespaces. Los secretos de entorno pueden ser usados también en [GitHub](../../otro/conceptos-tecnicos.md#github) actions.

## gh secret delete

#### Definición

Elimina un secreto en uno de los siguientes niveles:

- repositorio (por defecto): disponible para Actions o Dependabot en un repositorio.
- entorno: disponible para Actions en un entorno de despliegue en un repositorio.
- organización: disponible para Actions o Dependabot or Codespaces con una organización.
- usuario: disponbile para Codespaces para tu usuario.

#### Argumentos

-a, –app : elimina el secreto de una aplicación especifica {actions|codespaces|dependabot}.

-e, –env : elimina el secreto de un entorno.

-o, –org : elimina el secreto de una organización

-u, –user: elimina un secreto para tu usuario.

-R, –repo <[HOST/]OWNER/REPO>: selecciona otro repositorio usando el formato [HOST/]OWNER/REPO.

#### Ejemplos

```
        gh delete secret xxx
```

## gh secret list

#### Definición

Lista los secretos de uno de los siguientes niveles:

- repositorio (por defecto): disponible para Actions o Dependabot en un repositorio.
- entorno: disponible para Actions en un entorno de despliegue en un repositorio.
- organización: disponible para Actions o Dependabot or Codespaces con una organización.
- usuario: disponbile para Codespaces para tu usuario.

#### Argumentos

-a, –app : lista los secretos de una aplicación específica {actions|codespaces|dependabot}.

-e, –env : lista los secretos de un entorno.

-o, –org : lista los secretos de una organziación.

-u, –user: lista los secretos de tu usuario.

-R, –repo <[HOST/]OWNER/REPO>: selecciona otro repositorio usando el formato [HOST/]OWNER/REPO.

#### Ejemplos

```
    gh secret list
```

## gh secret set

#### Definición

Establece un valor para un secreto en uno de los siguientes niveles:

- repositorio (por defecto): disponible para Actions o Dependabot en un repositorio.
- entorno: disponible para Actions en un entorno de despliegue en un repositorio.
- organización: disponible para Actions o Dependabot or Codespaces con una organización.
- usuario: disponbile para Codespaces para tu usuario.

> ***NOTE:*** Los secretos de organziación y usuario pueden ser opcionalmente restrictivos a un único repositorio.

> ***NOTE:*** Los valores secretos locales son encriptados antes de ser enviados a [GitHub](../../otro/conceptos-tecnicos.md#github).

#### Argumentos

-a, –app : establece la aplicación para un secreto {actions|codespaces|dependabot}.

-b, –body : el valor del secreto.

-e, –env : establece secreto de entorno de despliegue.

-f, –env-file : carga nombres y valores secretos desde un fichero dotenv-formatted.

–no-store: impirme la enciprtación (base64) almacenada en [GitHub](../../otro/conceptos-tecnicos.md#github).

-o, –org : establece el secreto de una organización.

-r, –repos : listado de repositorios que pueden acceder a los secretos de usuario u organización.

-u, –user: establece secreto para un usuario.

-v, –visibility : establece la visibilidad de un secreto de organziación {all|private|selected}.

-R, –repo <[HOST/]OWNER/REPO>: selecciona otro repositorio usando el formato [HOST/]OWNER/REPO.

#### Ejemplos

```
        gh secret set MYSECRET

        gh secret set MYSECRET --body "$ENV_VALUE"

        gh secret set MYSECRET < myfile.txt
```
