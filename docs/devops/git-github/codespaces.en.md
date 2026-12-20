---
title: "Code with GitHub Codespaces"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Codespaces"
description: "The Codespace lifecycle Le permite crear un entorno de desarrollo personalizado para el proyecto. La configuración de un entorno de desarrollo puede ser repetible para todos los usuarios del proyecto. El ciclo de vida de un codespace comienza cuando se crea y termina cuando se elimina. Puede desconectarse y reconectarse a un codespace activo sin que esto afecte a sus procesos en ejecución. También puede detener y reiniciar un codespace sin perder los cambios que haya realizado en su proyecto."
---
## The Codespace Lifecycle

It allows you to create a custom development environment for your project. Setting up a development environment can be reproducible for all users of the project.

The lifecycle of a codespace begins when it is created and ends when it is deleted. You can disconnect and reconnect to an active codespace without affecting your running processes. You can also stop and restart a codespace without losing the changes you've made to your project.

### Creating a Codespace

You can create a codespace on [GitHub](../../otro/conceptos-tecnicos.md#github).com, in Visual Studio Code, or in the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of [GitHub](../../otro/conceptos-tecnicos.md#github).

- From a template of [GitHub](../../otro/conceptos-tecnicos.md#github) or from any template repository of [GitHub](../../otro/conceptos-tecnicos.md#github).com to start a new project.
- From a branch of the repository, for working on new features.
- From an open pull request, to explore the ongoing work.
- From a commit in the history of a repository to investigate an error at a specific point in time.

You can create more than one codespace per repository or even per branch. There are limits regarding the number of codespaces you can create and run at the same time. When you reach the maximum number of codespaces and attempt to create another, a message appears.

<!-- Imagen pendiente: codepace-lifecycle.png -->

When creating a codespace from [GitHub](../../otro/conceptos-tecnicos.md#github), four processes occur:

1. A virtual machine and storage are assigned to the codespace.
2. A [container](../../otro/conceptos-tecnicos.md#container-contenedor) is created.
3. A connection is established with the codespace.
4. Post-creation setup is performed.

### Saving Changes in a Codespace

When you connect to a codespace through the web, auto-save is enabled automatically to save changes after a specific amount of time has passed. When connecting to a codespace through Visual Studio Code running on your desktop, you must enable Auto-save.

If the codespace is deleted, you lose your work. To save your work, you must commit the changes and push them to the remote repository or publish the work in a new one if you created the codespace from a template.

### Opening an Existing Codespace

To resume an existing codespace, you can go to the repository where the codespace exists, select the key, and then select Resume this codespace. Alternatively, you can open [https://github.com/codespaces](https://github.com/codespaces) in your browser, select the repository, and then select the existing codespace.

### Timeout of a Codespace

If a codespace is inactive or if you leave it without explicitly stopping it, the application times out after a period of inactivity and stops running. The default timeout is after 30 minutes of inactivity. When a codespace times out, the data from the last time you saved your changes is preserved.

### Internet Connectivity When Using GitHub Codespaces

A codespace requires an internet connection. If your internet connection is lost while working in a codespace, you will not be able to access it. However, any pending changes are saved. When you restore your internet connection, you can access the codespace in the same state it was left when the connection was lost.

### Closing or Stopping a Codespace

If you leave the codespace without running the command to stop it or if you leave the codespace running without interaction, the codespace and its running processes will continue for the duration of the inactivity timeout period. You can define your personal timeout setting for the codespaces you create, but an organization's timeout policy may override your setting.

Only running codespaces incur CPU charges. A stopped codespace only incurs storage costs.

You can stop and restart a codespace to apply changes.

### Rebuilding a Codespace

You can rebuild the codespace to implement changes in the [container](../../otro/conceptos-tecnicos.md#container-contenedor) development configuration. When you rebuild your codespace, cached images speed up the rebuild process. You can also perform a full rebuild to clear the cache and rebuild the [container](../../otro/conceptos-tecnicos.md#container-contenedor) with new images.

When rebuilding the [container](../../otro/conceptos-tecnicos.md#container-contenedor) in a codespace, changes made outside the /workspaces directory are deleted. Changes made within the /workspaces directory, including the cloned repository or the template from which you created the codespace, are preserved during the rebuild.

### Deleting a Codespace

If you attempt to delete a codespace with uncommitted [GIT](../../otro/conceptos-tecnicos.md#git) changes, the editor notifies you that you have changes that have not yet been pushed to a remote branch.

Stopped codespaces that remain inactive for a specified period are automatically deleted. Inactive codespaces are deleted after 30 days, but you can customize the retention intervals for codespaces.

## Customize Your Codespace

### What You Can Customize

- **Configuration Synchronization**: You can synchronize the Visual Studio Code (VS Code) configuration between the desktop application and the web-based VS Code client.
- **Dotfiles**: You can use a dotfiles repository to specify scripts, shell preferences, and other configurations.
- **Renaming a Codespace**: When you create a codespace, an automatically generated display name is assigned. If you have multiple codespaces, the display name helps you differentiate between them. You can change the display name of the codespace.
- **Changing the Shell**: You can change the shell in a codespace to maintain your usual configuration. While working in a codespace, you can open a new terminal window with a shell of your choice, change the default shell for new terminal windows, or install a new shell. You can also use dotfiles to configure the shell.
- **Changing the Machine Type**: You can change the type of machine that runs the codespace to use the appropriate resources for your work.
- **Setting the Default Editor**: You can set the default editor for codespaces on your personal settings page. Set your preferred editor so that when you create a codespace or open an existing one, it opens in the default editor.
  - Visual Studio Code (desktop application)
  - Visual Studio Code (web client)
  - JetBrains Gateway: for opening codespaces in a JetBrains IDE
  - JupyterLab (web interface for Project Jupyter)
- **Setting the Default Region**: You can configure the default region on the [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces profile settings page to customize where your data is stored.
- **Setting the Timeout**: A codespace will stop running after a period of inactivity. By default, this period is 30 minutes, but you can specify a longer or shorter default timeout period in your personal settings on [GitHub](../../otro/conceptos-tecnicos.md#github). The updated setting applies to codespaces you create or existing ones the next time you start them.
- **Automatic Deletion Settings**: Inactive codespaces are automatically deleted. You can choose how long stopped codespaces are retained, up to a maximum of 30 days.

### Adding Extensions or Plugins to Your Codespace

#### VS Code Extensions

You can add any extension you need from the Visual Studio Code Marketplace. [Remote Development and GitHub Codespaces Compatibility](https://code.visualstudio.com/api/advanced-topics/remote-extensions).

If you already use VS Code, you can use Configuration Synchronization to automatically synchronize extensions, settings, themes, and keyboard shortcuts between your local instance and any codespace you create.

#### JetBrains Plugins

If you work with codespaces in a JetBrains IDE, you can add plugins from the JetBrains Marketplace.

## Codespaces versus GitHub.dev Editor

You can use [GitHub](../../otro/conceptos-tecnicos.md#github).dev to navigate through files and source repositories from [GitHub](../../otro/conceptos-tecnicos.md#github), as well as make and commit code changes. You can open any repository, fork, or pull request in the [GitHub](../../otro/conceptos-tecnicos.md#github).dev editor.

If you want to perform more complex tasks, such as testing code, use [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces. It is associated with a process, so you can compile the code, run it, and have terminal access. [GitHub](../../otro/conceptos-tecnicos.md#github).dev does not include any process.

### Comparison Between Codespaces and GitHub.dev

|  | [GitHub](../../otro/conceptos-tecnicos.md#github).dev | [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces |
| --- | --- | --- |
| Cost | Free | Free monthly usage quota for personal accounts |
| Availability | Available to all on [GitHub](../../otro/conceptos-tecnicos.md#github).com | Available to all on [GitHub](../../otro/conceptos-tecnicos.md#github).com |
| Startup | [GitHub](../../otro/conceptos-tecnicos.md#github).dev opens instantly when you press a key and you can start using it immediately without having to wait for its configuration or installation. | When you create or resume a codespace, a virtual machine is assigned to Codespace. Next, the [container](../../otro/conceptos-tecnicos.md#container-contenedor) is configured based on the content of a devcontainer.[json](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript). This configuration takes a few minutes to set up the development environment. |
| Process | No process resources are associated, so you cannot compile or run code or use the integrated terminal. | With [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces, you get the efficiency of a dedicated virtual machine to run and debug your application. |
| Terminal Access | None | [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces provides a common set of tools by default, which means you can use the terminal exactly as you would in your local environment. |
| Extensions | Only a subset of extensions that can run in the web and be installed appear in the extensions view. | With [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces, most Visual Studio Code Marketplace extensions can be used. |

### Continuing Work in Codespaces

You can start the workflow in [Github](../../otro/conceptos-tecnicos.md#github).dev and continue working in a codespace. If you attempt to access the Run and Debug or terminal view, you will see a notification that these are not available in [Github](../../otro/conceptos-tecnicos.md#github).dev.

To continue working in a codespace, select Continue working in…. Select Create a codespace to create a codespace on the current branch. Before you choose this option, you must commit any changes.