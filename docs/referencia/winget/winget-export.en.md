---
title: "Winget export command"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "winget"
tags:
  - "WinGet"
  - "Windows"
description: "Definición Exporta a un fichero JSON un listado de las aplicaciones instaladas en la máquina. Uso winget export [-o] <output> [<options>] Argumentos u opciones -o, –output: ruta del fichero JSON a crear. -s, –source: [opcional] especifica la fuente del fichero a exportar. –include-versions: [opcional] incluye la versión de la aplicación instalada. –accept-source-agreements: usado para aceptar la licencia de acuerdos. -?, –help: muestra la información del comando. –wait: indicaciones para presionar una tecla antes de salir."
---
## Definition

Exports a list of installed applications to a [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) file.

## Usage

```
        winget export [-o] <output> [<options>]
```

## Arguments or Options

-o, –output: path to the [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) file to create.

-s, –source: [optional] specifies the source of the file to export.

–include-versions: [optional] includes the version of the installed application.

–accept-source-agreements: used to accept the license agreements.

-?, –help: displays command information.

–wait: instructions to press a key before exiting.

–logs, –open-logs: opens the default location of the logs.

–verbose, –verbose-logs: used to override settings and create detailed logs.

–disable-interactivity: disables interactive prompts.

## JSON Schema

| Entity | Description |
| --- | --- |
| Sources | Sources from which the application originates |
| Packages | Collection of packages to install |
| PackageIdentifier | The Windows Package Manager identifier used |
| Version | [Optional] Specific version of the package for installation |

## Installer Details

| Value | Description |
| --- | --- |
| Type | Installer type |
| Download [Url](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) | [Url](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the installer |
| Locale | Language of the installer |
| SHA256 | SHA256 code of the application |

## Examples

```
        winget export Test.json

        winget export -o Test.json --include-versions
```

## References

[Microsoft Learn](https://learn.microsoft.com/en-us/windows/package-manager/winget/export)