---
title: "Instalación WinGet"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "winget"
tags:
  - "WinGet"
  - "Windows"
description: "Definición Instala la herramienta especificada. Tiene el alias add. Alias add Uso winget install [[-q] \\<query>] [\\<options>] Argumentos u opciones -q, –query: consulta para buscar aplicaciones. -m, –manifest: se puede usar un fichero manifiesto (YAML) para ejecutar la instalación. –id: filtra por el id de la aplicación. –name: filtra por el nombre de la aplicación. –moniker: filtra por el apodo de la aplicación. -v, –version: filtra por versión."
---
## Definition

Installs the specified tool. It has the alias **add**.

## Alias

- add

## Usage

```
        winget install [[-q] \<query>] [\<options>]
```

## Arguments or Options

-q, –[query](../../otro/conceptos-tecnicos.md#query-consulta): [query](../../otro/conceptos-tecnicos.md#query-consulta) to search for applications.

-m, –manifest: can be used with a manifest file ([YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language)) to run the installation.

–id: filters by the application's ID.

–name: filters by the application's name.

–moniker: filters by the application's nickname.

-v, –version: filters by version.

-s, –source: specifies the installation source.

–scope: allows specifying the scope (user or machine) of the installation.

-a, –architecture: architecture to install.

-e, –exact: indicates that the [query](../../otro/conceptos-tecnicos.md#query-consulta) filter must be exact, including case-sensitive.

-i, –interactive: the installation will be performed in interactive mode, so the user will see the progress of the installation.

-h, –silent: installs in silent mode, so the progress of the installation will not be displayed.

–locale: regional settings.

-o, –log: path where the installation log will be written.

–custom: additional arguments to send to the installer.

–override: a string that will be passed directly to the installer.

-l, –location: installation location (if supported).

–ignore-security-hash: ignore the hash check (not recommended).

–ignore-local-archive-mailware-scan: ignore the malware scan as part of the installation.

–dependency-source: searches for dependencies using the specified source.

–accept-package-agreements: accepts the license.

–accept-source-agreements: accepts the source license.

–no-upgrade: skips the upgrade if an installed version already exists.

–header: [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) header from the REST source of Windows-Package-Manager (optional)

-r, –rename: renames the executable file.

–uninstall-previous: uninstalls the previous version during an upgrade.

–force: runs the command and continues with issues unrelated to security.

-?, –help: gets additional information about the command.

–wait: requests the user to press any key before finishing.

–logs, –open-logs: opens the default location of the logs.

–verbose, –verbose-logs: disables log settings and creates a detailed log.

–disable-interactivity: disables interactive prompts.

## Examples

```
        winget install powertoys --version 0.15.2
        winget install --id Microsoft.PowerToys
        winget install --id Git.Git -e
```

## References

[Microsoft Learn](https://learn.microsoft.com/en-us/windows/package-manager/winget/install)