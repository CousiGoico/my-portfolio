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

Muestra o cambia los ajustes de configuración de gh.

Configuraciones actuales:

- [git](../../otro/conceptos-tecnicos.md#git)\_protocol: el [protocolo](../../otro/conceptos-tecnicos.md#protocolo) a utilizar para las operaciones de inserción y clonación de [git](../../otro/conceptos-tecnicos.md#git) (predeterminado: “https”).
- editor: el programa de edición de texto que se utilizará para crear texto.
- prompt: alternar mensajes interactivos en la terminal (predeterminado: “habilitado”).
- pager: el programa de terminal pager para enviar salida estándar.
- [http](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto)\_unix\_socket: la ruta a un socket Unix a través del cual realizar una conexión [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto).
- browser: el navegador web que se utilizará para abrir [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme).

## gh config clear-cache

#### Definición

Limpia la cache [cli](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos).

#### Sintaxis

```
        gh config clear-cache
```

#### Argumentos

#### Ejemplos

```
        gh config clear-cache
```

## gh config get

#### Definición

Imprime el valor de una clave de configuración.

#### Sintaxis

```
        gh config get <key> [flags]
```

#### Argumentos

-h, –host : obtiene el ajuste por hosting.

#### Ejemplos

```
        gh config get git_protocol
```

## gh config list

#### Definición

Imprime una lista de claves-valor de configuración.

#### Sintaxis

```
        gh config list [flags]
```

#### Argumentos

-h, –host : lista los ajustes de un hosting.

#### Ejemplos

```
        gh config list
```

## gh config set

#### Definición

Actualiza la configuración con el valor de una clave.

#### Sintaxis

```
        gh config set <key> <value> [flags]
```

#### Argumentos

-h, –host : establece el ajuste por hosting.

#### Ejemplos

```
        gh config set editor vim
        gh config set editor "code --wait"
        gh config set git_protocol ssh --host github.com
        gh config set prompt disabled
```
