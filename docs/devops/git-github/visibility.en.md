---
title: "Visibility"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Visibilidad"
description: "Contenido Introducción Convertir repositorio en privado Convertir un repositorio en interno Convertir un repositorio en público Consecuencias de cambiar la visibilidad de un repositorio de público a privado o de interno a privado Consecuencias de cambiar la visibilidad de un repositorio de privado a público o de interno a público Consecuencias de cambiar la visibilidad de un repositorio de privado a interno o de público a interno Cambiar la visibilidad de un repositorio Referencias Introducción Los miembros de una empresa con usuarios administrados solo pueden configurar la visibilidad de los repositorios que pertenezcan a su cuenta personal como privados, y los repositorios de las organizaciones de su empresa solo pueden ser privados o internos."
---
## Content

- [Introduction](#introduccion)
  - [Convert repository to private](#convertir-repositorio-en-privado)
  - [Convert a repository to internal](#convertir-un-repositorio-en-interno)
  - [Convert a repository to public](#convertir-un-repositorio-en-publico)
    - [Consequences of changing the visibility of a repository from public to private or from internal to private](#consecuencias-de-cambiar-la-visibilidad-de-un-repositorio-de-publico-a-privado-o-de-interno-a-privado)
    - [Consequences of changing the visibility of a repository from private to public or from internal to public](#consecuencias-de-cambiar-la-visibilidad-de-un-repositorio-de-privado-a-publico-o-de-interno-a-publico)
    - [Consequences of changing the visibility of a repository from private to internal or from public to internal](#consecuencias-de-cambiar-la-visibilidad-de-un-repositorio-de-privado-a-interno-o-de-publico-a-interno)
  - [Change the visibility of a repository](#cambiar-la-visibilidad-de-un-repositorio)
- [References](#referencias)

## Introduction

Members of a company with managed users can only set the visibility of repositories that belong to their personal account as private, and repositories of their company's organizations can only be private or internal.

> Note
>
> If you cannot change the visibility of a repository, it is possible that the organization owner has restricted the ability to change the visibility of the repository to only organization owners.

### Convert repository to private

- [GitHub](../../otro/conceptos-tecnicos.md#github) will dissociate public forks from the public repository and place them in a new network. Public forks will not be made private.
- If you change the visibility of a repository from internal to private, [GitHub](../../otro/conceptos-tecnicos.md#github) will remove forks that belong to any user without access to the repository that has recently been made private. The visibility of the forks will also change to private.
- [GitHub](../../otro/conceptos-tecnicos.md#github) will no longer include the repository in the [GitHub](../../otro/conceptos-tecnicos.md#github) Archive Program.
- Features of [GitHub](../../otro/conceptos-tecnicos.md#github) Advanced Security, such as code scanning, will stop working unless the repository is owned by an organization that has access to the feature in private repositories with a [GitHub](../../otro/conceptos-tecnicos.md#github) Advanced Security, [GitHub](../../otro/conceptos-tecnicos.md#github) Code Security, or [GitHub](../../otro/conceptos-tecnicos.md#github) Secret Protection license and sufficient reserved seats.

### Convert a repository to internal

- Any forks of the repository will remain on the same network and [GitHub](../../otro/conceptos-tecnicos.md#github) will maintain the relationship between the root repository and the fork.

### Convert a repository to public

- [GitHub](../../otro/conceptos-tecnicos.md#github) will dissociate private forks and convert them into independent private repositories.
- If you are converting your private repository to public as part of a move toward creating an open source project, [consult](../../otro/conceptos-tecnicos.md#query-consulta) the [Open Source Guides](http://opensource.guide/) for helpful suggestions and guidelines. You can also take a free course on managing an open source project with [GitHub Skills](https://skills.github.com/). Once your repository is public, you can also view your repository's community profile to see if your project meets the practical improvements for support collaborators.
- The repository will automatically gain access to features of [GitHub](../../otro/conceptos-tecnicos.md#github) Advanced Security.
- The history and action logs will be visible to all users. If the repository had reusable or necessary shared workflows from another repository in the organization, the path to the workflow file, including the repository name, will be visible in the logs.

#### Consequences of changing the visibility of a repository from public to private or from internal to private

- Stars and watchers of this repository will be permanently deleted, which will affect the repository's rankings.
- Custom Dependabot alert rules will be disabled unless [GitHub](../../otro/conceptos-tecnicos.md#github) Code Security is enabled for this repository. The dependency graph and Dependabot alerts will remain enabled with permission for read-only analysis on this repository.
- Code scanning will no longer be available unless Code Security is enabled for this repository.
- Current forks will remain public and be dissociated from this repository.

#### Consequences of changing the visibility of a repository from private to public or from internal to public

- The code will be visible to all users who can visit [GitHub](../../otro/conceptos-tecnicos.md#github).com.
- Anyone can fork the repository.
- All insertion rule sets will be disabled.
- Changes will be published as activity.
- The history and action logs will be visible to all users.
- Stars and watchers of this repository will be permanently deleted.

#### Consequences of changing the visibility of a repository from private to internal or from public to internal

- All company members will be granted read access.
- External collaborators can no longer be added to forks unless they are added to the root.
- Stars and watchers of this repository will be permanently deleted.

### Change the visibility of a repository

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the repository's main page.
2. Click on the repository name to go to the repository's main page. If you cannot see the `Configuración` tab, select the dropdown menu and then click on `Configuración`.
3. In the `Zona de peligro` section, to the right of `Cambiar la visibilidad del repositorio`, click on `Cambiar visibilidad`.
4. Select a visibility.
5. To verify that you are changing the visibility of the correct repository, type the name of the repository for which you want to change the visibility.
6. Click on `Lo entiendo, cambia la visibilidad del repositorio`.

## References

[GitHub docs](https://docs.github.com/en/enterprise-cloud@latest/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)