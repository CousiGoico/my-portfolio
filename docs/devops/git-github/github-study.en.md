---
title: "GitHub"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "Estudio"
description: "Contenido Tipos de cuentas Cuenta de usuario Cuentas personales Cuentas de usuario administradas Cuenta de organización Roles de una organización Roles predefinidos de una organización Acerca de los roles en las organizaciones Propietarios Miembros Moderadores Gerentes de facturación Administradores de seguridad GitHub App Administradores Colaboradores externos Cuenta empresarial Fusión de múltiples cuentas personales Crear y administrar repositorios Creación desde una plantilla Acerca de las plantillas de repositorio Crear un repositorio desde una plantilla Crear plantilla desde repositorio Personalizar panel Tipos de cuentas Cuentas de usuario Cuentas de organización Cuentas empresariales Cuenta de usuario Cada persona que usa GitHub inicia sesión en una cuenta de usuario. Su cuenta de usuario es su identidad en GitHub y tiene un nombre de usuario y perfil."
---
**Content**

- [Account types](#tipos-de-cuentas)
  - [User account](#cuenta-de-usuario)
    - [Personal accounts](#cuentas-personales)
    - [Managed user accounts](#cuentas-de-usuario-administradas)
  - [Organization account](#cuenta-de-organizacion)
    - [Organization roles](#roles-de-una-organizacion)
    - [Predefined organization roles](#roles-predefinidos-de-una-organizacion)
    - [About roles in organizations](#acerca-de-los-roles-en-las-organizaciones)
      - [Owners](#propietarios)
      - [Members](#miembros)
      - [Moderators](#moderadores)
      - [Billing managers](#gerentes-de-facturacion)
      - [Security administrators](#administradores-de-seguridad)
      - [GitHub App administrators](#github-app-administradores)
      - [External collaborators](#colaboradores-externos)
  - [Enterprise account](#cuenta-empresarial)
- [Merging multiple personal accounts](#fusion-de-multiples-cuentas-personales)

## Account types

- User accounts
- Organization accounts
- Enterprise accounts

### User account

Every person who uses [GitHub](../../otro/conceptos-tecnicos.md#github) logs in with a user account. Your user account is your identity on [GitHub](../../otro/conceptos-tecnicos.md#github) and has a username and profile.

Your user account can own resources such as repositories, packages, and projects. Every time you perform an action on [GitHub](../../otro/conceptos-tecnicos.md#github), such as creating an issue or reviewing a pull request, the action is attributed to your user account.

You can create accounts (machine user accounts) to automate activity on [GitHub](../../otro/conceptos-tecnicos.md#github), such as automating continuous integration (CI) workflows.

User account types:

- Personal accounts
- Managed user accounts

#### Personal accounts

If you signed up for your own account on [GitHub](../../otro/conceptos-tecnicos.md#github).com, you're using a personal account. Each personal account uses one of the following payment plans:

- [GitHub](../../otro/conceptos-tecnicos.md#github) Free
- [GitHub](../../otro/conceptos-tecnicos.md#github) Pro.

All personal accounts can own an unlimited number of public and private repositories, with an unlimited number of collaborators in those repositories.

#### Managed user accounts

If your company created your account on [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) for you, you're using a managed user account.

- Some of the details and settings of your account are managed by your company.
- You must log in to your managed user account to access organizations and repositories owned by the company.
- You can create your own private repositories, but you cannot create public content or contribute to repositories outside the company.

### Organization account

Organizations are shared accounts where a large number of people can collaborate on many projects at the same time.

Like user accounts, organizations can own resources such as repositories, packages, and projects. However, you cannot log in to an organization. Instead, each person logs in with their user account, and any action that a person performs on the organization's resources is attributed to their user account. Each user can be a member of multiple organizations.

Users within an organization can have different roles in the organization, which grant different levels of access to the organization and its data. All members can collaborate with each other on repositories and projects, but only the organization owners and security managers can administer the organization's settings and control access to the organization's data with sophisticated administrative and security functions.

#### Organization roles

- **Repository**: Grant members of the organization, external collaborators, and teams different levels of access to repositories.
- **Team**: These are roles that grant permissions to manage a team. You can assign any individual member of a team the [role](../../otro/conceptos-tecnicos.md#rol) of team maintainer, which gives the member a series of administrative permissions over a team.
- **Organization**: These are sets of permissions that can be assigned to individuals or teams to manage an organization and the organization's repositories, teams, and settings.

#### Predefined organization roles

- **Read all repositories**: Subscriptions read access to all repositories in the organization.
- **Write all repositories**: Subscriptions write access to all repositories in the organization.
- **Triage all repositories**: Grants triage access to all repositories in the organization.
- **Maintain all repositories**: Grants maintenance access to all repositories in the organization.
- **Admin all repositories**: Grants admin access to all repositories in the organization.
- **CI/CD admin**: Grants admin access to manage policy actions, runners, runner groups, hosted compute network configurations, secrets, variables, and usage metrics for an organization.
- **Billing manager**: Grants the ability to manage security policies, security alerts, and security configurations for an organization and all its repositories.

#### About roles in organizations

You can assign people various organization-level roles to control access for members to this and its resources.

##### Owners

Organization owners have full administrative access to your organization. This [role](../../otro/conceptos-tecnicos.md#rol) should be limited to two people at most in your organization.

##### Members

The [role](../../otro/conceptos-tecnicos.md#rol) is the non-administrative default role for people in an organization. Organization members have several permissions, including the ability to create repositories and projects.

##### Moderators

In addition to members, they can block and unblock non-member collaborators, set interaction limits, and hide comments in public repositories that belong to the organization.

##### Billing managers

They are users who can manage the billing settings of your organization, such as payment information. This is a useful option if members of your organization typically do not have access to billing resources.

##### Security administrators

This is an [organization-level role](../../otro/conceptos-tecnicos.md#rol) that organization owners can assign to any member or team within the organization. When applied, it grants permission to view security alerts and manage the security configuration features across the entire organization, as well as read access to all repositories in the organization.

##### GitHub App administrators

This allows more users to administer the [GitHub](../../otro/conceptos-tecnicos.md#github) App records owned by an organization. An owner can grant them [GitHub](../../otro/conceptos-tecnicos.md#github) App administrator permissions. It does not grant users access to install and uninstall [GitHub](../../otro/conceptos-tecnicos.md#github) Apps in an organization.

##### External collaborators

This is a person who has access to one or more repositories in the organization but is not explicitly a member of the organization, such as a consultant or temporary employee.

### Enterprise account

An enterprise account allows centralized management of multiple organizations.

Enterprise account administrators can:

- View and manage enterprise membership
- Administer billing and usage
- Configure security, such as single sign-on, IP permission lists, SSH [certification authorities](../../otro/conceptos-tecnicos.md#ssh-secure-shell), and [two-factor authentication](../../otro/conceptos-tecnicos.md#autenticacion)
- Audit flow and event data from [Git](../../otro/conceptos-tecnicos.md#git)
- Use internal repositories
- Access features such as [GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Enterprise and Advanced Security products
- Enforce policies.

## Merging multiple personal accounts

We recommend using only one personal account to manage personal and professional repositories.

- Access permissions to the organization and repository are not transferable between accounts. If the account you want to remove has existing access permissions, the organization owner or repository administrator must invite the account you want to keep.
- Any written commitment with a [GitHub](../../otro/conceptos-tecnicos.md#github)-provided no-reply email address cannot be transferred from one account to another. If the account you want to remove used the Keep my email address private option, it will not be possible to transfer the commits written by the account you are removing to the account you want to keep.
- Issues, pull requests, and discussions will not be attributed to the new account.
- Achievements cannot be transferred between accounts.

1. Transfer any repository from the account you want to remove to the account you want to keep. Issues, pull requests, and wikis are also transferred. Verify that the repositories exist in the account you want to keep.
2. Update the [remote URLs](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) in any local clones of the moved repositories.
3. To attribute previous commits to the new account, add the email address you used to create the commits to the account you are keeping. For more information, see Why aren't my contributions appearing in my profile?
4. Delete the account you no longer want to use.

## Creating and managing repositories

### Creating from a template

You can generate a new repository with the same directory structure and files as an existing repository.

#### About repository templates

You can create a template from an existing repository. Anyone with access to the template repository can create a new repository based on the template with the same directory structure, branches, and files.

> Tip
>
> You can also create a repository from a template using the [GitHub](../../otro/conceptos-tecnicos.md#github) [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos). For more information, see [`gh repo create`](https://cli.github.com/manual/gh_repo_create)
> in the [GitHub](../../otro/conceptos-tecnicos.md#github) [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) documentation.

You can choose to include the directory structure and files only from the default branch of the template repository or include all branches. Branches created from a template have unrelated histories, which means you cannot create pull requests or merge between branches.

Creating a repository from a template is similar to forking a repository, but there are some important differences:

- A new fork includes the entire commit history of the parent repository, while a repository created from a template starts with a single commit.
- Commits in a fork do not appear in your contribution graph, while commits in a repository created from a template do appear in your contribution graph.
- A fork can be a temporary way to contribute code to an existing project, while creating a repository from a template allows you to quickly start a new project.

#### Create a repository from a template

1. Navigate to the repository page.
2. Above the list of files, click **Use this template**.
3. Select **Create a new repository**.
4. Use the **Owner** dropdown menu to select the account you want to own the repository.
5. Type the name of your repository, and an optional description.
6. Choose the repository's visibility.
7. Select **Include all branches** to include the directory structure and files from all branches.
8. Select the Marketplace applications you'd like to use in the repository.
9. Click **Create repository from template**.

#### Create a template from a repository

Anyone with access to the template repository can create a new repository based on the template with the same directory structure, branches, and files.

Once you convert your repository into a template, any user with access to the repository can generate a new repository with the same directory structure and files as the default branch.

> Note
>
> The template repository cannot include files stored using [Git](../../otro/conceptos-tecnicos.md#git) LFS.

> Note
>
> You can use a template repository as the initial code for an assignment in [GitHub](../../otro/conceptos-tecnicos.md#github) Classroom. [Create an assignment from a template repository](https://docs.github.com/es/education/manage-coursework-with-github-classroom/teach-with-github-classroom/create-an-assignment-from-a-template-repository)

1. Navigate to the repository page.
2. In the repository name, click **Settings**.
3. Select **Template repository**