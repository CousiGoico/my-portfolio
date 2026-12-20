---
title: "Busqueda en GitHub"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Busqueda"
description: "Contenido Introducción Calificadores Is Búsquedas Búsquedas básicas Búsqueda de repositorios Búsqueda de código Búsqueda de incidencias Búsqueda de usuarios Referencias Introducción Dentro de la plataforma de GitHub existe un buscador. Existen algunos trucos para encontrar de manera mas sencilla lo que buscamos dentro de GitHub. Calificadores Repositorio: repo: Organización: org: Usuario: user: Lenguaje: language: Ruta (puede usarse expresiones regulares): path: Contenido: content: Símbolos: symbol: Is Para filtrar por las propiedades de un repositorio, puedes usar el calificador is::"
---
## Content

- [Introduction](#introduccion)
- [Qualifiers](#calificadores)
  - [Is](#is)
- [Searches](#busquedas)
  - [Basic Searches](#busquedas-basicas)
  - [Repository Search](#busqueda-de-repositorios)
  - [Code Search](#busqueda-de-codigo)
  - [Issue Search](#busqueda-de-incidencias)
  - [User Search](#busqueda-de-usuarios)
- [References](#referencias)

## Introduction

Within the [GitHub](../../otro/conceptos-tecnicos.md#github) platform, there is a search feature. There are some tricks to make it easier to find what you're looking for within [GitHub](../../otro/conceptos-tecnicos.md#github).

## Qualifiers

- Repository: `repo:`
- Organization: `org:`
- User: `user:`
- Language: `language:`
- Path (regular expressions can be used): `path:`
- Content: `content:`
- Symbols: `symbol:`

### Is

To filter by repository properties, you can use the qualifier `is:`:

- `archived`: archived repositories.
- `fork`: forked repositories.
- `vendored`: content detected as delegated to providers.
- `generated`: content detected as generated.

  ```
    path:/^MIT.txt$/ is:archived

    log4j NOT is:fork
  ```

## Searches

### Basic Searches

If you search for a specific text, it will filter those files that contain that {text}:

```
    {texto}
```

If the text in question has spaces, you can enclose it in double quotes:

```
    "{texto}"
```

The escape character is the forward slash (`\`):

```
    "\"{texto}\""
```

You can perform boolean operations for your search:

```
    jquery OR javascript
```

Find repositories with more than n stars:

```
    cat stars:>{n}
```

Get all repositories of a user:

```
    user:{usuario}
```

Search by {location}:

```
    location:{localización}
```

Find all instances of union in code with the extension {extension}:

```
    join extension:{extensión}
```

Exclude results that contain {text}

```
    NOT {text}
```

### Repository Search

Filtering by the date a commit was made in the remote repository:

```
    pushed:>2015-31-01
```

Get repositories by the number of forks:

```
    forks:<200
```

Find repositories based on their size (between 1024 and 2048 kb):

```
    size:1024.2048
```

Getting repositories that have forks of gitx:

```
    gitx fork:true
```

Getting repositories that have only forks of gitx:

```
    gitx fork:only
```

### Code Search

Find all instances of {text} in the code of the repository {user}/{repo}.

```
    {texto} repo:{usuario}/{repositorio}
```

Get references for {text} in all public repositories of the user {user}:

```
    {texto} user:{usuario}
```

Search for {text} in files that match the size filter {size} (kb):

```
    {texto} size:>{tamaño}
```

Find instances of {text} in a specified folder {path}:

```
    {texto} path:{ruta}
```

Search and replace in the source code of forks:

```
    replace fork:true
```

### Issue Search

Search for issues that are open:

```
    is:open
```

Issues that have a {number} of comments:

```
    comments:>{numero}
```

Find issues with a {label}:

```
    label:{etiqueta}
```

Search for issues written by {user}:

```
    author:{usuario}
```

Issues where {user} is mentioned:

```
    mentions:{usuario}
```

Search for issues assigned to {user}:

```
    assignee: {usuario}
```

By {creation date} (yyyy-mm-dd):

```
    created:>{fecha de creación}
```

By {modification date} (yyyy-mm-dd):

```
    updated:<{fecha de modificación}
```

### User Search

Search by {full name}:

```
    fullname:{nombre completo}
```

Find users from a {location}:

```
    location:{localización}
```

With a {number} of followers:

```
    followers:>{número}
```

Find users with a range {number1}..{number2} of followers:

```
    followers:{número1}..{número2}
```

Users with a {number} of repositories:

```
    repos:>{número}
```

## References

- [FreeCodeCamp](https://www.freecodecamp.org/espanol/news/consejos-de-busqueda-en-github-como-buscar-problemas-repositorios-y-mas-de-manera-efectiva-en-github/)
- [GitHub](https://github.com/search?q=&type=Repositories&ref=advsearch&l=&l=)
- [GitHub docs](https://docs.github.com/es/search-github/github-code-search/understanding-github-code-search-syntax)