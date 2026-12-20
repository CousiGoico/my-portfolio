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
## Table of Contents

1. [Introduction](#introduccion)
2. [Prerequisites](#prerequisitos)
3. [Installation on Windows](#instalacion-en-windows)
4. [Installation on macOS](#instalacion-en-macos)
5. [Installation on Linux](#instalacion-en-linux)
6. [Initial Configuration](#configuracion-inicial)
7. [Basic Commands](#comandos-basicos)
8. [References](#referencias)

### Introduction

The **[Azure CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) for Azure [DevOps](../../otro/conceptos-tecnicos.md#devops)** is an extension of the [Azure CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) that allows you to interact with Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) directly from the command line. With it, you can manage projects, repositories, pipelines, work items, and much more without needing to access the web interface.

The extension `azure-devops` is fully integrated with the [Azure CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) (`az`), so once installed, you can use commands of the type:

```
    az devops project list
    az repos list
    az pipelines run
```

### Prerequisites

Before installing the [Azure DevOps CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos), you must have the **[Azure CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos)** (version 2.0.69 or higher) installed.

You can check the installed version by running:

```
    az --version
```

If you don't have it installed, visit the [official Azure CLI documentation](https://learn.microsoft.com/es-es/cli/azure/install-azure-cli)
.

### Installation on Windows

#### Using winget

```
    winget install Microsoft.AzureCLI
```

#### Using MSI

Download the MSI installer from the [official Azure CLI page](https://learn.microsoft.com/es-es/cli/azure/install-azure-cli-windows)
.

#### Installing the azure-devops extension

Once the [Azure CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) is installed, add the Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) extension:

```
    az extension add --name azure-devops
```

To update the extension to the latest version:

```
    az extension update --name azure-devops
```

### Installation on macOS

#### Using Homebrew

```
    brew update && brew install azure-cli
```

#### Installing the extension

```
    az extension add --name azure-devops
```

### Installation on Linux

#### On Debian/Ubuntu-based distributions

```
    curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

#### On RHEL/Fedora/CentOS-based distributions

```
    sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
    sudo dnf install azure-cli
```

#### Installing the extension

```
    az extension add --name azure-devops
```

### Initial Configuration

#### Sign in

Once the [Azure CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) is installed, sign in to your Azure account:

```
    az login
```

If you work with a corporate account or need to specify a tenant:

```
    az login --tenant <tenant-id>
```

#### Set the default organization

To avoid specifying the organization in each command, you can set it as the default value:

```
    az devops configure --defaults organization=https://dev.azure.com/<tu-organizacion>
```

#### Set the default project

Similarly, you can set the default project:

```
    az devops configure --defaults project=<nombre-del-proyecto>
```

#### View current configuration

```
    az devops configure --list
```

### Basic Commands

#### Projects

```
    # Listar proyectos
    az devops project list

    # Mostrar detalles de un proyecto
    az devops project show --project <nombre-proyecto>

    # Crear un nuevo proyecto
    az devops project create --name <nombre-proyecto>
```

#### Repositories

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

### References

- [Official documentation for the Azure DevOps extension for Azure CLI](https://learn.microsoft.com/es-es/azure/devops/cli/index?view=azure-devops)
- [az devops command reference](https://learn.microsoft.com/es-es/cli/azure/devops)
- [Install Azure CLI](https://learn.microsoft.com/es-es/cli/azure/install-azure-cli)