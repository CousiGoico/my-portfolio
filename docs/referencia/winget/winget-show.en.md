---
title: "Show command"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "winget"
tags:
  - "WinGet"
  - "Windows"
description: "Definición Muestra detalles de una especifica aplicación, incluyendo detalles de su fuente. Muestra los metadatos que fueron enviados con la aplicación. Alias view Uso winget show [[-q] \\<query>] [\\<options>] Argumentos u opciones -q, –query: consulta usada para buscar una aplicación. -m, –manifest: ruta del manifiesto de la aplicación para instalar. –id: filtra los resultados por id. –name: filtra los resultados por nombre. –moniker: filtra los resultados por el apodo de la aplicación."
---
## Definition

Shows details of a specific application, including details of its source. Displays the metadata that was sent with the application.

## Alias

- view

## Usage

```
        winget show [[-q] \<query>] [\<options>]
```

## Arguments or Options

-q, –[query](../../otro/conceptos-tecnicos.md#query-consulta): [query](../../otro/conceptos-tecnicos.md#query-consulta) used to search for an application.

-m, –manifest: path to the application manifest for installation.

–id: filters results by ID.

–name: filters results by name.

–moniker: filters results by the application's nickname.

-v, –version: uses the specified version. By default, it is the latest version.

-s, –source: searches for the application in a specific source.

-e, –exact: searches for an application using exact matching.

–scope: selects the installation scope (user or machine).

-a, –architecture: selects the installation architecture.

–locale: locale to use.

–versions: shows the available versions of the application.

–header: [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) header from the REST source of Windows-Package-Manager.

–accept-source-agreements: used to accept the license agreements.

-?, –help: shows the command help.

–wait: prompts the user to press a key to exit.

–logs, –open-logs: opens the default log location.

–verbose, –verbose-logs: used to override login settings and create detailed logs.

–disable-interactivity: disables interactive prompts.

## Metadata

| Value | Description |
| --- | --- |
| Version | Application version |
| Publisher | Application publisher |
| Moniker | Application alias |
| Description | Application description |
| Homepage | Application homepage |
| Licence | Application license |
| LicenceUrl | [Url](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the application's license file |

## Installer Details

| Value | Description |
| --- | --- |
| Type | Installer type |
| Download [Url](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) | [Url](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the installer |
| Locale | Installer language |
| SHA256 | SHA256 code of the application |

## Examples

```
        winget show --name Microsoft

        winget show --id Postman.Postman
```

## References

[Microsoft Learn](https://learn.microsoft.com/en-us/windows/package-manager/winget/show)