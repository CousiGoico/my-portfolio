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

#### Definición

La [autenticación](../../otro/conceptos-tecnicos.md#autenticacion) por defecto es mediante la web. Después de autenticarte un [token](../../otro/conceptos-tecnicos.md#token) será almacenado internamente.

#### Argumentos

-p, –[git](../../otro/conceptos-tecnicos.md#git)-protocol : [ssh](../../otro/conceptos-tecnicos.md#ssh-secure-shell) o https.

-h, –hostname : nombre del host de [GitHub](../../otro/conceptos-tecnicos.md#github)

–insecure-storage: guarda las credenciales en texto plano

-s, –scopes:: ambitos de la [consulta](../../otro/conceptos-tecnicos.md#query-consulta) de [autenticación](../../otro/conceptos-tecnicos.md#autenticacion)

-w, –web: abre el navegador para autenticarte

–with-[token](../../otro/conceptos-tecnicos.md#token): lee el [token](../../otro/conceptos-tecnicos.md#token) de la entrada estandar.

#### Ejemplos

```
        gh auth login
        gh auth login --with-token < mytoken.txt
        gh auth login --hostname enterprise.interval
```

## gh auth logout

#### Definición

Cierra la sesión de [autenticación](../../otro/conceptos-tecnicos.md#autenticacion).

#### Argumentos

-h, –hostname : nombre del host de [GitHub](../../otro/conceptos-tecnicos.md#github)

#### Ejemplos

```
        gh auth logout
        gh auth logout --hostname enterprise.internal
```

## gh auth refresh

#### Definición

Ampliar o corregir los alcances de los permisos para las credenciales almacenadas.

#### Argumentos

-h, –hostname : nombre del host de [GitHub](../../otro/conceptos-tecnicos.md#github)

–insecure-storage: guarda las credenciales en texto plano

-r, –remove-scopes : elimina los ambitos de [autenticación](../../otro/conceptos-tecnicos.md#autenticacion)

–reset-scopes: resetea ls ambitos de [autenticación](../../otro/conceptos-tecnicos.md#autenticacion) al mínimo

-s, –scopes:: ambitos de la [consulta](../../otro/conceptos-tecnicos.md#query-consulta) de [autenticación](../../otro/conceptos-tecnicos.md#autenticacion)

#### Ejemplos

```
        gh auth refresh
        gh auth refresh --scopes write:org,read:public_key
        gh auth refresh --remove-scopes delete_repo
        gh auth refresh --reset-scopes
```

## gh auth setup-git

#### Definición

Este comando configura [git](../../otro/conceptos-tecnicos.md#git) para usar la [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de [GitHub](../../otro/conceptos-tecnicos.md#github) como asistente de credenciales. De forma predeterminada, la [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de [GitHub](../../otro/conceptos-tecnicos.md#github) se configurará como asistente de credenciales para todos los hosts autenticados. [Más información](https://git-scm.com/docs/gitcredentials)

#### Argumentos

-h, –hostname : nombre del host de [GitHub](../../otro/conceptos-tecnicos.md#github)

#### Ejemplos

```
        gh auth setup-git
        gh auth setup-git --hostname enterprise.internal
```

## gh auth status

#### Definición

Verifica y muestra información sobre el estado de la [autenticación](../../otro/conceptos-tecnicos.md#autenticacion).

#### Argumentos

-h, –hostname : comprueba el hostname especifico

-t, –show-[token](../../otro/conceptos-tecnicos.md#token): muestra el [token](../../otro/conceptos-tecnicos.md#token) de [autenticación](../../otro/conceptos-tecnicos.md#autenticacion)

#### Ejemplos

```
        gh auth status
        gh auth status --show-token
```

## gh auth token

#### Definición

Muestra el [token](../../otro/conceptos-tecnicos.md#token) de [autenticación](../../otro/conceptos-tecnicos.md#autenticacion).

#### Argumentos

-h, –hostname : nombre del host en [GitHub](../../otro/conceptos-tecnicos.md#github)

#### Ejemplos

```
        gh auth token
```

# Referencias

[GitHub Documentation](https://github.com/cli/cli#installation)
