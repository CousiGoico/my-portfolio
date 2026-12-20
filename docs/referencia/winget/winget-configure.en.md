---
title: "Configure command"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "winget"
tags:
  - "WinGet"
  - "Windows"
description: "Definición Configura un fichero WinGet para configurar la máquina en un entorno de desarrollo. NOTE: PREVIEW Alias configuration Uso winget configure -f <C:/Users/<username>/winget-configs/config-file-name.dsc.yaml> Argumentos u opciones -f, –file: ruta del fichero de configuración -?, –help: obtiene información adicional del comando. –wait: espera a que el usuario pulse una tecla. –verbose, –verbose-logs: habilita el logado detallado. –disable-interactivity: desabilita las indicaciones interactivas. Ejemplos winget configure show //muestra el detalle del fichero de configuración winget configure test // chequea el sistema winget configure validate // valida el fichero de configuración Referencias Microsoft Learn"
---
## Definition

Configures a WinGet file to set up the machine in a development environment.

> ***NOTE:*** PREVIEW

## Alias

- configuration

## Usage

```
        winget configure -f <C:/Users/<username>/winget-configs/config-file-name.dsc.yaml>
```

## Arguments or Options

-f, –file: path to the configuration file

-?, –help: gets additional information about the command.

–wait: waits for the user to press a key.

–verbose, –verbose-logs: enables detailed logging.

–disable-interactivity: disables interactive prompts.

## Examples

```
        winget configure show //muestra el detalle del fichero de configuración

        winget configure test // chequea el sistema

        winget configure validate // valida el fichero de configuración
```

## References

[Microsoft Learn](https://learn.microsoft.com/en-us/windows/package-manager/winget/install)