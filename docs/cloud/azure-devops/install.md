---
title: "Azure DevOps CLI - Instalación"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure-devops-cli"
tags:
  - "Azure"
  - "DevOps"
  - "CLI"
  - "Instalacion"
description: "Indice Introducción Prerequisitos Instalación en Windows Instalación en macOS Instalación en Linux Configuración inicial Comandos básicos Referencias Introducción La CLI de Azure DevOps es una extensión de la CLI de Azure que permite interactuar con Azure DevOps directamente desde la línea de comandos. Con ella puedes gestionar proyectos, repositorios, pipelines, work items y mucho más sin necesidad de acceder a la interfaz web."
---

## Indice

1. [Introducción](#introduccion)
2. [Prerequisitos](#prerequisitos)
3. [Instalación en Windows](#instalacion-en-windows)
4. [Instalación en macOS](#instalacion-en-macos)
5. [Instalación en Linux](#instalacion-en-linux)
6. [Configuración inicial](#configuracion-inicial)
7. [Comandos básicos](#comandos-basicos)
8. [Referencias](#referencias)

### Introducción

La **[CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de Azure [DevOps](../../otro/conceptos-tecnicos.md#devops)** es una extensión de la [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de Azure que permite interactuar con Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) directamente desde la línea de comandos. Con ella puedes gestionar proyectos, repositorios, pipelines, work items y mucho más sin necesidad de acceder a la interfaz web.

La extensión `azure-devops` se integra completamente con la [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de Azure (`az`), por lo que una vez instalada puedes usar comandos del tipo:

```
    az devops project list
    az repos list
    az pipelines run
```

### Prerequisitos

Antes de instalar la [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) debes tener instalada la **[CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de Azure** (versión 2.0.69 o superior).

Puedes comprobar la versión instalada ejecutando:

```
    az --version
```

Si no la tienes instalada, visita la [documentación oficial de la CLI de Azure](https://learn.microsoft.com/es-es/cli/azure/install-azure-cli)
.

### Instalación en Windows

#### Mediante winget

```
    winget install Microsoft.AzureCLI
```

#### Mediante MSI

Descarga el instalador MSI desde la [página oficial de la CLI de Azure](https://learn.microsoft.com/es-es/cli/azure/install-azure-cli-windows)
.

#### Instalación de la extensión azure-devops

Una vez instalada la [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) de Azure, añade la extensión de Azure [DevOps](../../otro/conceptos-tecnicos.md#devops):

```
    az extension add --name azure-devops
```

Para actualizar la extensión a la última versión:

```
    az extension update --name azure-devops
```

### Instalación en macOS

#### Mediante Homebrew

```
    brew update && brew install azure-cli
```

#### Instalación de la extensión

```
    az extension add --name azure-devops
```

### Instalación en Linux

#### En distribuciones basadas en Debian/Ubuntu

```
    curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

#### En distribuciones basadas en RHEL/Fedora/CentOS

```
    sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
    sudo dnf install azure-cli
```

#### Instalación de la extensión

```
    az extension add --name azure-devops
```

### Configuración inicial

#### Iniciar sesión

Una vez instalada la [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos), inicia sesión en tu cuenta de Azure:

```
    az login
```

Si trabajas con una cuenta corporativa o necesitas especificar un tenant:

```
    az login --tenant <tenant-id>
```

#### Configurar la organización por defecto

Para evitar especificar la organización en cada comando, puedes configurarla como valor por defecto:

```
    az devops configure --defaults organization=https://dev.azure.com/<tu-organizacion>
```

#### Configurar el proyecto por defecto

De forma similar, puedes establecer el proyecto por defecto:

```
    az devops configure --defaults project=<nombre-del-proyecto>
```

#### Ver la configuración actual

```
    az devops configure --list
```

### Comandos básicos

#### Proyectos

```
    # Listar proyectos
    az devops project list

    # Mostrar detalles de un proyecto
    az devops project show --project <nombre-proyecto>

    # Crear un nuevo proyecto
    az devops project create --name <nombre-proyecto>
```

#### Repositorios

```
    # Listar repositorios
    az repos list

    # Crear un repositorio
    az repos create --name <nombre-repo>

    # Clonar un repositorio
    az repos clone --repository <nombre-repo>
```

#### Pipelines

```
    # Listar pipelines
    az pipelines list

    # Ejecutar un pipeline
    az pipelines run --name <nombre-pipeline>

    # Ver el estado de ejecuciones
    az pipelines runs list
```

#### Work Items

```
    # Listar work items
    az boards work-item list --project <nombre-proyecto>

    # Crear un work item
    az boards work-item create --title "Mi tarea" --type Task

    # Mostrar un work item
    az boards work-item show --id <id>
```

### Referencias

- [Documentación oficial de la extensión Azure DevOps para la CLI de Azure](https://learn.microsoft.com/es-es/azure/devops/cli/index?view=azure-devops)
- [Referencia de comandos az devops](https://learn.microsoft.com/es-es/cli/azure/devops)
- [Instalar la CLI de Azure](https://learn.microsoft.com/es-es/cli/azure/install-azure-cli)
