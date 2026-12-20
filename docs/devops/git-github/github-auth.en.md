---
title: "Autenticación"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "Autenticacion"
description: "gh auth login Definición La autenticación por defecto es mediante la web. Después de autenticarte un token será almacenado internamente. Argumentos -p, –git-protocol : ssh o https. -h, –hostname : nombre del host de GitHub –insecure-storage: guarda las credenciales en texto plano -s, –scopes:: ambitos de la consulta de autenticación -w, –web: abre el navegador para autenticarte –with-token: lee el token de la entrada estandar."
---
## gh auth login

#### Definition

The default authentication is via the web. After authenticating, a [token](../../otro/conceptos-tecnicos.md#token) will be stored internally.

#### Arguments

-p, –[git](../../otro/conceptos-tecnicos.md#git)-protocol : [ssh](../../otro/conceptos-tecnicos.md#ssh-secure-shell) or https.

-h, –hostname : hostname of [GitHub](../../otro/conceptos-tecnicos.md#github)

–insecure-storage: stores credentials in plain text

-s, –scopes:: scopes of the [query](../../otro/conceptos-tecnicos.md#query-consulta) of [authentication](../../otro/conceptos-tecnicos.md#autenticacion)

-w, –web: opens the browser to authenticate

–with-[token](../../otro/conceptos-tecnicos.md#token): reads the [token](../../otro/conceptos-tecnicos.md#token) from standard input.

#### Examples

```
        gh auth login
        gh auth login --with-token < mytoken.txt
        gh auth login --hostname enterprise.interval
```

## gh auth logout

#### Definition

Closes the session of [authentication](../../otro/conceptos-tecnicos.md#autenticacion).

#### Arguments

-h, –hostname : hostname of [GitHub](../../otro/conceptos-tecnicos.md#github)

#### Examples

```
        gh auth logout
        gh auth logout --hostname enterprise.internal
```

## gh auth refresh

#### Definition

Extend or correct the scopes of the permissions for the stored credentials.

#### Arguments

-h, –hostname : hostname of [GitHub](../../otro/conceptos-tecnicos.md#github)

–insecure-storage: stores credentials in plain text

-r, –remove-scopes : removes the scopes of [authentication](../../otro/conceptos-tecnicos.md#autenticacion)

–reset-scopes: resets the scopes of [authentication](../../otro/conceptos-tecnicos.md#autenticacion) to the minimum

-s, –scopes:: scopes of the [query](../../otro/conceptos-tecnicos.md#query-consulta) of [authentication](../../otro/conceptos-tecnicos.md#autenticacion)

#### Examples

```
        gh auth refresh
        gh auth refresh --scopes write:org,read:public_key
        gh auth refresh --remove-scopes delete_repo
        gh auth refresh --reset-scopes
```

## gh auth setup-git

#### Definition

This command configures [git](../../otro/conceptos-tecnicos.md#git) to use the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of [GitHub](../../otro/conceptos-tecnicos.md#github) as a credential helper. By default, the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of [GitHub](../../otro/conceptos-tecnicos.md#github) will be configured as a credential helper for all authenticated hosts. [More information](https://git-scm.com/docs/gitcredentials)

#### Arguments

-h, –hostname : hostname of [GitHub](../../otro/conceptos-tecnicos.md#github)

#### Examples

```
        gh auth setup-git
        gh auth setup-git --hostname enterprise.internal
```

## gh auth status

#### Definition

Checks and displays information about the status of [authentication](../../otro/conceptos-tecnicos.md#autenticacion).

#### Arguments

-h, –hostname : checks the specific hostname

-t, –show-[token](../../otro/conceptos-tecnicos.md#token): shows the [token](../../otro/conceptos-tecnicos.md#token) of [authentication](../../otro/conceptos-tecnicos.md#autenticacion)

#### Examples

```
        gh auth status
        gh auth status --show-token
```

## gh auth token

#### Definition

Shows the [token](../../otro/conceptos-tecnicos.md#token) of [authentication](../../otro/conceptos-tecnicos.md#autenticacion).

#### Arguments

-h, –hostname : hostname in [GitHub](../../otro/conceptos-tecnicos.md#github)

#### Examples

```
        gh auth token
```

# References

[GitHub Documentation](https://github.com/cli/cli#installation)