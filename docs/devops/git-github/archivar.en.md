---
title: "Archivar"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
description: "Contenido Introducción Acerca del GitHub Archive Program Agregar una licencia de código abierto para aumentar la capacidad de archivado Eliminar un repositorio Cómo eliminar un repositorio Restaurar repositorio Referencias Introducción Puedes archivar el contenido y los datos de otras personas para su visualización y como referencia. Persistencias de repositorios públicos GitHub intenta mantener disponibles tus repositorios públicos, a menos que los elimines. En algunos casos, hacemos que el contenido público no esté disponible:"
---
## Content

- [Introduction](#introduccion)

  - [About the GitHub Archive Program](#acerca-del-github-archive-program)
  - [Add an open source license to increase archiving capacity](#agregar-una-licencia-de-codigo-abierto-para-aumentar-la-capacidad-de-archivado)
- [Delete a repository](#eliminar-un-repositorio)

  - [How to delete a repository](#como-eliminar-un-repositorio)
- [Restore repository](#restaurar-repositorio)
- [References](#referencias)

## Introduction

You can archive the content and data of others for viewing and as a reference.

### Public Repository Persistence

[GitHub](../../otro/conceptos-tecnicos.md#github) tries to keep your public repositories available unless you delete them. In some cases, we make public content unavailable:

- We receive a [DMCA takedown notice](https://docs.github.com/es/site-policy/content-removal-policies/dmca-takedown-policy) for the content of a repository.
- We determine that the content of a repository infringes on our [Community Guidelines](https://docs.github.com/es/site-policy/github-terms/github-community-guidelines) or the [Terms of Service](https://docs.github.com/es/site-policy/github-terms/github-terms-of-service).

### About the GitHub Archive Program

All public repositories are included in the [GitHub](../../otro/conceptos-tecnicos.md#github) Archive Program, a partnership between [GitHub](../../otro/conceptos-tecnicos.md#github) and organizations such as the Software Heritage Foundation and Internet Archive to ensure the long-term preservation of open source software in the world.

This program allows third-party partners to archive public repositories using the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) public. These partners archive different types of data at varying frequencies and make them available to the public. The [GitHub](../../otro/conceptos-tecnicos.md#github) Archive Program also protects data by storing multiple copies in various data formats and locations.

### Add an open source license to increase archiving capacity

Libraries and researchers may require legal protections to create publicly available content. If you want third parties to consider your work in [GitHub](../../otro/conceptos-tecnicos.md#github) for archiving, you can add an [open source license](https://docs.github.com/es/enterprise-cloud@latest/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) to your projects. An open source license grants collaborators explicit permissions to copy and distribute the material in your repository.

## Delete a repository

You can delete a repository from the fork if you are the owner of the organization and have administrative permissions for the forked repository. Delete a forked repository from your upstream repository.

Only members with owner privileges for an organization or administrator privileges for a repository can delete an organization repository, and an organization or enterprise policy may prevent these users from deleting a repository.

Deleting a public repository will not delete any forks of the repository.

> Caution
>
> - Deleting a repository will permanently delete release attachments and team permissions. This action cannot be undone.
> - Deleting a private repository will delete all forks of the repository.

Some deleted repositories can be restored within 90 days after deletion.

### How to delete a repository

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the repository's main page.
2. Click the name of your repository, then click `Configuración`. If you cannot see the `Configuración` tab, select the dropdown menu, then click `Configuración`.
3. On the `General` settings page (which is selected by default), scroll down to the `Zona de peligro` section and click `Eliminar este repositorio`.
4. Click `Quiero eliminar este repositorio`.
5. Read the warnings and click `He leído y entiendo estos efectos`.
6. To confirm you are deleting the correct repository, in the text box, type the name of the repository you want to delete.
7. Click `Eliminar este repositorio`.

## Restore repository

A deleted repository can be restored within 90 days, unless the repository was part of a fork network that is currently not empty. A fork network consists of a parent repository, the forks of the repository, and the forks of the forks of the repository. If your repository is part of a fork network, it cannot be restored unless another repository in the network is deleted or it is separated from the network.

### How to restore a repository

1. In the top-right corner of any page on [GitHub](../../otro/conceptos-tecnicos.md#github), click your profile photo, then click `Configuración`.
2. In the `Código, planificación y automatización` section of the sidebar, click `Repositorios`.
3. In `Repositorios`, click `Repositorios eliminados`.
4. Next to the repository you want to restore, click `Restore` (Restore).
5. Read the warning and click Understand, `restaurar este repositorio`.

### Restore a repository that belonged to an organization

1. In the top-right corner of [GitHub](../../otro/conceptos-tecnicos.md#github), select your profile photo and click `Tus organizaciones`.
2. Next to the organization, click `Settings`.
3. In the left sidebar, click `Deleted repositories`.
4. Next to the repository you want to restore, click `Restore` (Restore).
5. Read the warning and click `Entiendo, restaurar este repositorio`.

## References

[GitHub - Docs](https://docs.github.com/es/enterprise-cloud@latest/repositories/archiving-a-github-repository/about-archiving-content-and-data-on-github#about-the-github-archive-program)

[GitHub Archive Program](https://archiveprogram.github.com/)

[GitHub - Docs - Delete repository](https://docs.github.com/es/repositories/creating-and-managing-repositories/deleting-a-repository)

[GitHub - Docs - Restore repository](https://docs.github.com/es/repositories/creating-and-managing-repositories/restoring-a-deleted-repository)