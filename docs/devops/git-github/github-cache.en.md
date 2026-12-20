---
title: "Cache"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "CLI"
  - "Cache"
description: "Trabaja con las caches de Github Actions. gh cache delete Definición Elimina las caches de Github Actions Sintaxis gh cache delete [| | –all] [flags] Argumentos -a, –all: elimina todas las caches. -R, –repo <[HOST/]OWNER/REPO>: selecciona otro repositorio usando el formato [HOST/]OWNER/REPO. Ejemplos gh cache delete 1234 // By id gh cache delete cache-key // By cache-key gh cache delete 1234 --repo cli/cli gh cache delete --all gh cache list Definición Lista las caches de Github Actions."
---
Work with the caches of [Github](../../otro/conceptos-tecnicos.md#github) Actions.

## gh cache delete

#### Definition

Deletes the caches of [Github](../../otro/conceptos-tecnicos.md#github) Actions.

#### Syntax

gh cache delete [|  | –all] [flags]

#### Arguments

-a, –all: deletes all caches.

-R, –repo <[HOST/]OWNER/REPO>: selects another repository using the format [HOST/]OWNER/REPO.

#### Examples

```
    gh cache delete 1234 // By id

    gh cache delete cache-key // By cache-key

    gh cache delete 1234 --repo cli/cli

    gh cache delete --all
```

## gh cache list

#### Definition

Lists the caches of [Github](../../otro/conceptos-tecnicos.md#github) Actions.

#### Syntax

```
    gh cache list [flags]
```

#### Arguments

-L, –limit : maximum number of caches to search for.

-O, –order : order of caches to return: {asc|desc}.

-S, –sort : sorts the search for caches: {created_at|last_accessed_at|size_in_bytes}.

-R, –repo <[HOST/]OWNER/REPO>: selects another repository using the format [HOST/]OWNER/REPO.

#### Examples

```
    gh cache list

    gh cache list --repo cli/cli

    gh cache list --sort last_accessed_at --order asc
```