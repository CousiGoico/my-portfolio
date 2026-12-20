---
title: "Configuration"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "CLI"
  - "Configuracion"
description: "gh config Muestra o cambia los ajustes de configuración de gh. Configuraciones actuales: git_protocol: el protocolo a utilizar para las operaciones de inserción y clonación de git (predeterminado: “https”). editor: el programa de edición de texto que se utilizará para crear texto. prompt: alternar mensajes interactivos en la terminal (predeterminado: “habilitado”). pager: el programa de terminal pager para enviar salida estándar. http_unix_socket: la ruta a un socket Unix a través del cual realizar una conexión HTTP."
---
## gh config

Shows or changes the configuration settings of gh.

Current settings:

- [git](../../otro/conceptos-tecnicos.md#git)\_protocol: the [protocol](../../otro/conceptos-tecnicos.md#protocolo) to use for git [git](../../otro/conceptos-tecnicos.md#git) operations (default: "https").
- editor: the text editor to use for creating text.
- prompt: toggle interactive messages in the terminal (default: "enabled").
- pager: the terminal pager to use for sending standard output.
- [http](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto)\_unix\_socket: the path to a Unix socket through which to make an [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) connection.
- browser: the web browser to use for opening [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme).

## gh config clear-cache

#### Definition

Clears the [cli](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) cache.

#### Syntax

```
        gh config clear-cache
```

#### Arguments

#### Examples

```
        gh config clear-cache
```

## gh config get

#### Definition

Prints the value of a configuration key.

#### Syntax

```
        gh config get <key> [flags]
```

#### Arguments

-h, –host : gets the host setting.

#### Examples

```
        gh config get git_protocol
```

## gh config list

#### Definition

Prints a list of configuration key-value pairs.

#### Syntax

```
        gh config list [flags]
```

#### Arguments

-h, –host : lists the settings for a host.

#### Examples

```
        gh config list
```

## gh config set

#### Definition

Updates the configuration with the value of a key.

#### Syntax

```
        gh config set <key> <value> [flags]
```

#### Arguments

-h, –host : sets the host setting.

#### Examples

```
        gh config set editor vim
        gh config set editor "code --wait"
        gh config set git_protocol ssh --host github.com
        gh config set prompt disabled
```