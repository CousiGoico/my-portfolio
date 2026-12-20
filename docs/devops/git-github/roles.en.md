---
title: "Roles"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Roles"
  - "Permisos"
description: "Contenido Introducción Roles en una organización Propietarios de la organización Miembros de la organziación Moderadores de la organización Miembros como gerentes de facturación Administradores de seguridad GitHub App administradores Colaboradores externos Gerentes de facturación Permisos de los gerentes de facturación Invitar a un gerente de facturación Colaboradores Referencias Introducción Puedes personalizar el acceso a cada repositorio en tu organización si asignas roles granulares, lo cual le otorga acceso a las personas para las características y tareas que necesitan."
---
## Content

- [Introduction](#introduccion)
  - [Roles in an organization](#roles-en-una-organizacion)
    - [Organization owners](#propietarios-de-la-organizacion)
    - [Organization members](#miembros-de-la-organziacion)
    - [Organization moderators](#moderadores-de-la-organizacion)
    - [Members as billing managers](#miembros-como-gerentes-de-facturacion)
    - [Security administrators](#administradores-de-seguridad)
    - [GitHub App administrators](#github-app-administradores)
    - [External collaborators](#colaboradores-externos)
- [Billing managers](#gerentes-de-facturacion)
  - [Billing manager permissions](#permisos-de-los-gerentes-de-facturacion)
  - [Invite a billing manager](#invitar-a-un-gerente-de-facturacion)
- [Collaborators](#colaboradores)
- [References](#referencias)

## Introduction

You can customize access to each repository in your organization by assigning granular roles, which grants people access to the features and tasks they need.

### Roles in an organization

From the least to the most access, the roles for an organization repository are:

- **Read**: recommended for collaborators who do not work on the code but want to view the project or discuss it
- **Priority review**: recommended for collaborators who need to proactively manage issues, discussions, and pull requests without write access
- **Write**: recommended for collaborators who actively make changes to the project
- **Maintain**: recommended for project leads who need to manage the repository without access to confidential or destructive actions
- **Admin**: recommended for users who need full access to the project, including confidential and destructive actions, such as managing security or deleting a repository
- **CI/CD administrator**: grants admin access to manage action policies, runners, runner groups, host network configurations, secrets, variables, and usage metrics for an organization.
- **Security administrator**: grants the ability to manage security policies, security alerts, and security configurations for an organization and all its repositories.

#### Organization owners

They have full administrative access to your organization. This [role](../../otro/conceptos-tecnicos.md#rol) should be limited to two people at most in your organization.

#### Organization members

The [role](../../otro/conceptos-tecnicos.md#rol) is the non-administrative default role for people in an organization. By default, organization members have several permissions, including the ability to create repositories and projects.

#### Organization moderators

They can block and unblock non-member collaborators, set interaction limits, and hide comments in public repositories that belong to the organization.

#### Members as billing managers

They can manage your organization's billing settings, such as payment information. This is a useful option if members of your organization typically do not have access to billing resources.

#### Security administrators

[Role](../../otro/conceptos-tecnicos.md#rol) at the organization level that organization owners can assign to any member or team within the organization. When applied, it grants permission to view security alerts and manage security feature settings across the entire organization, as well as read access to all repositories in the organization.

#### GitHub App administrators

Only organization owners can manage the settings for [GitHub](../../otro/conceptos-tecnicos.md#github) App records owned by an organization. To allow more users to manage [GitHub](../../otro/conceptos-tecnicos.md#github) App records owned by an organization, an owner can grant them [GitHub](../../otro/conceptos-tecnicos.md#github) App administrator permissions.

When you designate a user as a [GitHub](../../otro/conceptos-tecnicos.md#github) App administrator in your organization, you can grant them access to manage the settings for some or all [GitHub](../../otro/conceptos-tecnicos.md#github) App records owned by the organization. The [GitHub](../../otro/conceptos-tecnicos.md#rol) App administrator role does not grant users access to install or uninstall [GitHub](../../otro/conceptos-tecnicos.md#github) Apps in an organization.

#### External collaborators

To keep your organization's data secure while still allowing access to repositories, you can add external collaborators. An external collaborator is a person who has access to one or more repositories in the organization but is not explicitly a member of the organization, such as a consultant or temporary employee.

## Billing managers

A billing manager is a user who manages the billing parameters of your organization, such as updating payment information.

Members of the organization's owner team can grant billing manager permissions to users. Once a person accepts the invitation to become a billing manager for your organization, they can invite others to become billing managers.

> Note
>
> Billing managers do not use paid licenses on the organization's subscription.

### Billing manager permissions

Billing managers can:

- Update or downgrade between [GitHub](../../otro/conceptos-tecnicos.md#github) Free and [GitHub](../../otro/conceptos-tecnicos.md#github) Team plans.
- Add, update, or remove payment methods.
- View payment history.
- Download invoices.
- View, invite, and remove billing managers.
- Initiate, modify, or cancel sponsorships.
- Additionally, all billing managers will receive invoices by email on the organization's billing date.

Billing managers cannot:

- Upgrade to [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise or downgrade a business account to a previous version.
- Create or access repositories in their organizations.
- View private members of your organization.
- Be visible in the list of organization members.
- Buy, edit, or cancel subscriptions for [GitHub](../../otro/conceptos-tecnicos.md#github) Marketplace apps.
- Buy, edit, or cancel subscriptions for [GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Business or [GitHub](../../otro/conceptos-tecnicos.md#github) Copilot Enterprise.

### Invite a billing manager

The invited person will receive an email invitation asking them to become a billing manager for your organization. Once the invited person clicks the acceptance link in the invitation email, they will be automatically added to the organization as billing managers. If they don't already have a [GitHub](../../otro/conceptos-tecnicos.md#github) account, they will be directed to subscribe and will be automatically added to the organization as a billing manager after creating an account.

1. In the top-right corner of any page on [GitHub](../../otro/conceptos-tecnicos.md#github), click your profile photo and then `Configuración`.
2. In the `Acceso` section of the sidebar, click `Organizaciones`.
3. Next to the organization, click `Settings`.
4. If you are an organization owner, in the `Acceso` section of the sidebar, click `Facturación y planes`.
5. In `Administración de facturación`, next to `Administradores de facturación`, click `Agregar`.
6. Enter the username or email address of the person you want to add and click `Enviar invitación`.

## Collaborators

It is a person who is not a member of your organization but has access to one or more of its repositories. When you add an external collaborator to a repository, you must also add them to any forks of the repository to which you want to grant access.

Unless you are on a free plan, adding an external collaborator to a private repository will use one of your paid licenses. Organizations using [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) can restrict the ability to invite collaborators.

External collaborators cannot be added to a team; team membership is restricted to organization members.

## References

[GitHub docs](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/adding-a-billing-manager-to-your-organization)

[Microsoft Learn](https://learn.microsoft.com/en-us/training/modules/github-introduction-administration/2-what-is-github-administration)

[GitHub docs - Roles](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization)

[GitHub docs - Roles II](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization#repository-roles-for-organizations)

[GitHub docs - Roles III](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization)

[GitHub docs - Levels](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-user-account-settings/permission-levels-for-a-personal-account-repository)

[GitHub docs - Collaborators](https://docs.github.com/en/organizations/managing-access-to-your-organizations-repositories/adding-outside-collaborators-to-repositories-in-your-organization)

[GitHub docs - Permissions](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization)