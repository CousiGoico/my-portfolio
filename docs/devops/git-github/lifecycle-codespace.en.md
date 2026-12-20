---
title: "GitHub codespaces"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Codespaces"
description: "Contenido Sobre el ciclo de vida de un codespace Crear un codespace Facturación cuentas gratuitas o pro Precios por el uso de pago Administrar límite de gasto cuenta personal Administrar límite de gasto organización Timeout Recompilar un codespace Parar un codespace Eliminar un codespace Perdida de conexión con un codespace Publicar codespace a través de una plantilla Codespace a través de una plantilla de GitHub Codespace a través de una plantilla Configuraciones del codespace Configuración del período de tiempo de espera predeterminado Visualización del uso de GitHub Codespaces DevContainer.json Sobre el ciclo de vida de un codespace El ciclo de vida de un codespace comienza cuando crea un codespace y termina cuando lo elimina. Puede desconectarse y volver a conectarse a un codespace activo sin afectar sus procesos en ejecución. Puede detener y reiniciar un codespace sin perder los cambios que ha realizado en su proyecto."
---
## Content

- [About the lifecycle of a codespace](#sobre-el-ciclo-de-vida-de-un-codespace)
  - [Creating a codespace](#crear-un-codespace)
    - [Billing for free or pro accounts](#facturacion-cuentas-gratuitas-o-pro)
    - [Pricing for paid usage](#precios-por-el-uso-de-pago)
    - [Managing personal account spending limit](#administrar-limite-de-gasto-cuenta-personal)
    - [Managing organization spending limit](#administrar-limite-de-gasto-organizacion)
  - [Timeout](#timeout)
  - [Rebuilding a codespace](#recompilar-un-codespace)
  - [Stopping a codespace](#parar-un-codespace)
  - [Deleting a codespace](#eliminar-un-codespace)
  - [Lost connection to a codespace](#perdida-de-conexion-con-un-codespace)
  - [Publishing a codespace through a template](#publicar-codespace-a-traves-de-una-plantilla)
    - [Codespace through a GitHub template](#codespace-a-traves-de-una-plantilla-de-github)
    - [Codespace through a template](#codespace-a-traves-de-una-plantilla)
  - [Codespace settings](#configuraciones-del-codespace)
    - [Default timeout period configuration](#configuracion-del-periodo-de-tiempo-de-espera-predeterminado)
    - [Viewing GitHub Codespaces usage](#visualizacion-del-uso-de-github-codespaces)
    - [DevContainer.json](#devcontainerjson)

## About the lifecycle of a codespace

The lifecycle of a codespace begins when you create one and ends when you delete it. You can disconnect and reconnect to an active codespace without affecting any running processes. You can stop and restart a codespace without losing the changes you've made to your project.

### Creating a codespace

There are limits on the number of codespaces you can create and the number of codespaces you can run at the same time. If you reach the maximum number of codespaces and try to create another, you'll see a message indicating that you must delete an existing codespace before you can create a new one. If your codespace is deleted, your work will also be deleted.

#### Billing for free or pro accounts

| Account Plan | Monthly Storage | Monthly Core Hours |
| --- | --- | --- |
| [GitHub](../../otro/conceptos-tecnicos.md#github) Free for personal accounts | 15 GB per month | 120 |
| [GitHub](../../otro/conceptos-tecnicos.md#github) Pro | 20 GB per month | 180 |

You'll receive an email or IDE notification when you've used 75%, 90%, and 100% of your included quotas. When you reach 100% and no spending limit is configured, usage will be blocked.

#### Pricing for paid usage

| Component | Machine Type | Unit of Measure | Included Usage Multiplier | Price |
| --- | --- | --- | --- | --- |
| Codespace processes | 2 cores | 1 hour | 2 | $0.18 |
| Codespace processes | 4 cores | 1 hour | 4 | $0.36 |
| Codespace processes | 8 cores | 1 hour | 8 | $0.72 |
| Codespace processes | 16 cores | 1 hour | 16 | $1.44 |
| Codespace processes | 32 cores | 1 hour | 32 | $2.88 |
| Codespaces storage | Storage | 1 GB-month | N/A | $0.07 |

You'll be charged for the processing time while the codespace is active, and for the disk space it occupies.

[GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces are billed in US dollars (USD) monthly.

#### Managing personal account spending limit

1. In the top-right corner of any page on [GitHub](../../otro/conceptos-tecnicos.md#github), click on your profile photo and then on `Configuración`.
2. In the `Acceso` section of the sidebar, click on `Facturación y planes` and then on Spending Limits.
3. At the top of the page, in `Información de pago`, click on `Administrar límite de gasto`.
4. In `Codespaces`, select `Limitar gasto` and enter a spending limit or select `Gasto ilimitado`.
5. Depending on the option you've chosen, click on `Actualizar límite` or `Actualizar a ilimitado`.

#### Managing organization spending limit

1. In the top-right corner of any page on [GitHub](../../otro/conceptos-tecnicos.md#github), click on your profile photo and then on `Configuración`.
2. In the `Acceso` section of the sidebar, click on `Organizaciones`.
3. Next to the organization, click on `Settings`.
4. If you're an organization owner, in the `Acceso` section of the sidebar, click on `Facturación y planes`.
5. At the top of the page, in `Información de pago`, click on `Administrar límite de gasto`.
6. In `Codespaces`, select Limit Spending and enter a spending limit or select Unlimited Spending.
7. Depending on the option you've chosen, click on `Actualizar límite` or `Actualizar a ilimitado`.

### Timeout

If you close the codespace without interaction or without stopping it, the codespace will trigger a timeout after 30 minutes of inactivity (this is customizable).

### Rebuilding a codespace

You can rebuild a codespace to implement changes in your codespace configuration. When you rebuild, you'll reuse cached images to speed up the build, although you can also clean the cache before building.

> Note
>
> Changes made outside the /workspaces directory will be lost during a rebuild.

### Stopping a codespace

When you stop a codespace, the running processes are stopped, saved changes remain available, and the terminal history is preserved, but the content of the terminal window is not preserved.

> Important
>
> If you don't stop the codespace, the cost will continue to increase.

### Deleting a codespace

If you try to delete a codespace when you have pending changes to push, the editor will notify you that you must push before deleting the codespace.

Codespaces that are stopped for 30 days of inactivity will be deleted (although this can be customized).

Deleting a codespace does not reduce the current invoice, which accumulates during each monthly billing cycle.

If a user is removed from an organization or repository, their codespace will also be deleted.

### Lost connection to a codespace

Uncommitted changes will be saved. You can use the file `decontainer.json` with the extension [`DevContainers`](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
to compile and attach a local container to your repository.

## Publishing a codespace through a template

### Codespace through a GitHub template

1. In the top-left corner of [GitHub](../../otro/conceptos-tecnicos.md#github), select the menu and click on **Codespaces** to access the page of `Sus codespaces` on [github](../../otro/conceptos-tecnicos.md#github).com/codespaces.
2. To view the complete list of templates, in `Explorar plantillas de inicio rápido`, click on View all.
3. Optionally, to view the template repository that contains the files of a template, click on the template name.
4. In the name of the template you want to start, click on Use this template.

### Codespace through a template

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the repository's main page.
2. Click on `Usar esta plantilla` and then on `Abrir en un codespace`.

## Codespace settings

### Default timeout period configuration

1. In the top-right corner of any page on [GitHub](../../otro/conceptos-tecnicos.md#github), click on your profile photo and then on `Configuración`.
2. In the `Código, planificación y automatización` section of the sidebar, click on `Codespaces`.
3. In `Período de retención predeterminado`, enter the number of days you want codespaces to be retained, by default, once stopped.
4. Click on `Save(Guardar)`.

### Viewing GitHub Codespaces usage

1. In the top-right corner of any page on [GitHub](../../otro/conceptos-tecnicos.md#github), click on your profile photo and then on `Configuración`.
2. In the `Acceso` section of the sidebar, click on Billing and plans and then on Plans and usage.
3. In `Codespaces`, you can see how many hours of core usage from [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces and the GB-months of storage you've used so far in the current billing month.
4. Optionally, click on `Horas de uso y Almacenamiento` to see more details.
5. Optionally, next to `Uso este mes`, click on `Obtener informe de uso` to receive an email containing a link to download a CSV usage report for [GitHub](../../otro/conceptos-tecnicos.md#github) Actions, [GitHub](../../otro/conceptos-tecnicos.md#github) Packages and [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces. The email is sent to the main email address of the account. You can choose whether the report should cover the last 7, 30, 90, or 180 days.

<!-- Imagen pendiente: CodespaceBilling.png -->

### DevContainer.json

```
    {
        "name": "My Dev Container",
        "image": "mcr.microsoft.com/vscode/devcontainers/javascript-node:18", // or use "build"
        "build": {
            "dockerfile": "Dockerfile",
            "context": ".",
            "args": {
            "VAR_NAME": "value"
            }
        },
        "settings": {
            "terminal.integrated.shell.linux": "/bin/bash"
        },
        "extensions": [
            "dbaeumer.vscode-eslint",
            "esbenp.prettier-vscode"
        ],
        "postCreateCommand": "npm install",
        "remoteUser": "node",
        "forwardPorts": [3000, 9229],
        "mounts": [
            "source=${localWorkspaceFolder}/data,target=/workspace/data,type=bind"
        ],
        "features": {
            "ghcr.io/devcontainers/features/docker-in-docker:1": {}
        },
        "runArgs": ["--cap-add=SYS_PTRACE", "--security-opt", "seccomp=unconfined"]
    }
```

<!-- Imagen pendiente: codespace-lifecycle.png -->