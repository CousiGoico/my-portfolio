---
title: "Comandos básicos de Git"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Productos"
description: "Planes y cuentas de GitHub Tipos de cuenta de GitHub Personal Organización Empresa Cuentas personales Cada persona que usa GitHub.com inicia sesión en una cuenta personal (a veces denominada cuenta de usuario). Su cuenta personal o de usuario es su identidad en GitHub.com y tiene un nombre de usuario y perfil. Su cuenta personal o de usuario puede poseer recursos como repositorios, paquetes y proyectos, y tiene una manera sencilla de administrar su permiso. Las acciones que realice en GitHub.com, como crear una incidencia o revisar una solicitud de cambios, se atribuyen a su cuenta personal."
---
## GitHub Plans and Accounts

### Types of GitHub Accounts

- Personal
- Organization
- Enterprise

#### Personal Accounts

Every person who uses [GitHub](../../otro/conceptos-tecnicos.md#github).com logs in with a personal account (sometimes referred to as a user account). Your personal or user account is your identity on [GitHub](../../otro/conceptos-tecnicos.md#github).com and includes a username and profile.

Your personal or user account can own resources such as repositories, packages, and projects, and has a simple way to manage your permissions. Actions you take on [GitHub](../../otro/conceptos-tecnicos.md#github).com, such as creating an issue or reviewing a pull request, are attributed to your personal account.

Each personal account uses [GitHub](../../otro/conceptos-tecnicos.md#github) Free or [GitHub](../../otro/conceptos-tecnicos.md#github) Pro. All personal accounts can own an unlimited number of public or private repositories, with an unlimited number of collaborators in those repositories. If you use [GitHub](../../otro/conceptos-tecnicos.md#github) Free, private repositories that belong to your personal account will have a limited set of features.

#### Organization Accounts

Organization accounts are shared accounts where an unlimited number of people can collaborate on many projects at the same time. Unlike personal or user accounts, permissions with organization accounts are managed with a level-based approach.

Similar to personal accounts, organizations can own resources such as repositories, packages, and projects. However, you cannot log in to an organization. Instead, each person signs in with their own personal account, and any action taken on organizational resources is attributed to their personal account. Each personal account can be a member of multiple organizations.

Different roles can be assigned to personal accounts within an organization to provide different levels of access to the organization and its data. All members can collaborate with each other on repositories and projects. However, only organization owners and security administrators can manage the organization's settings and securely control access to the organization's data with advanced features and administrative capabilities.

#### Enterprise Accounts

Enterprise accounts on [GitHub](../../otro/conceptos-tecnicos.md#github).com allow administrators to centrally manage policies and billing for multiple organizations and enable internal provisioning between their organizations. An enterprise account must have a handler, such as an organization or user account on [GitHub](../../otro/conceptos-tecnicos.md#github).

Organizations are shared accounts for members of companies to collaborate on many projects at the same time. In the enterprise settings, enterprise owners can invite existing organizations to join your enterprise account, transfer organizations between enterprise accounts, or create new organizations.

The enterprise account allows you to manage and apply policies for all organizations that belong to the enterprise. Each enterprise policy controls the options available for a policy at the organization level.

### GitHub Plans

- [GitHub](../../otro/conceptos-tecnicos.md#github) Free for personal and organization accounts
- [GitHub](../../otro/conceptos-tecnicos.md#github) Pro for personal accounts
- [GitHub](../../otro/conceptos-tecnicos.md#github) Team
- [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise

#### GitHub Free

Offers the basic features for users and organizations. Anyone can sign up to enjoy the free version of [GitHub](../../otro/conceptos-tecnicos.md#github).

##### GitHub Free for Personal Accounts

Signing up for [GitHub](../../otro/conceptos-tecnicos.md#github) Free gives a new user a personal user account. A personal user account includes public and private repositories, as well as an unlimited number of collaborators.

- Community support from [GitHub](../../otro/conceptos-tecnicos.md#github)
- Dependabot alerts
- Two-factor authentication
- 500 MB of [GitHub](../../otro/conceptos-tecnicos.md#github) Package storage
- 120 main hours of [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces per month
- 15 GB of [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces storage per month
- [GitHub](../../otro/conceptos-tecnicos.md#github) Actions:
  - 2000 minutes per month
  - Deployment protection rules for public repositories

##### GitHub Free for Organizations

You can work with an unlimited number of collaborators in unlimited public repositories, with a full set of features. Or, you can have unlimited private repositories with a limited set of features.

In addition to the features available with [GitHub](../../otro/conceptos-tecnicos.md#github) Free for personal accounts, [GitHub](../../otro/conceptos-tecnicos.md#github) Free for organizations includes:

- Team access controls to manage groups

#### GitHub Pro

It is similar to [GitHub](../../otro/conceptos-tecnicos.md#github) Free, but includes updated features. The plan is designed for individual developers (with their personal account) who want advanced tools and repository insights, but are not part of a team.

[GitHub](../../otro/conceptos-tecnicos.md#github) Pro accounts include all the features of a [GitHub](../../otro/conceptos-tecnicos.md#github) Free account, plus the following advanced features:

- Email-based [GitHub](../../otro/conceptos-tecnicos.md#github) technical support
- 3000 minutes of [GitHub](../../otro/conceptos-tecnicos.md#github) Actions per month
- 2 GB of [GitHub](../../otro/conceptos-tecnicos.md#github) Package storage
- 180 main hours of [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces per month
- 20 GB of [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces storage per month
- Advanced tools and insights in private repositories:
  - Requirement for pull request reviewers
  - Multiple pull request reviewers
  - Protected branches
  - Code owners
  - Automatic link references
  - [GitHub](../../otro/conceptos-tecnicos.md#github) Pages
  - Wikis
  - Repository insight graphs for pulse, collaborators, traffic, confirmations, code frequency, network, and forks

#### GitHub Team

[GitHub](../../otro/conceptos-tecnicos.md#github) Team is the version of [GitHub](../../otro/conceptos-tecnicos.md#github) Pro for organizations. [GitHub](../../otro/conceptos-tecnicos.md#github) Team is better than [GitHub](../../otro/conceptos-tecnicos.md#github) Free for organizations, as it provides more minutes of [GitHub](../../otro/conceptos-tecnicos.md#github) Actions and additional [GitHub](../../otro/conceptos-tecnicos.md#github) Package storage.

Let’s look at the additional features of [GitHub](../../otro/conceptos-tecnicos.md#github) Team that help with team collaboration:

- Email-based [GitHub](../../otro/conceptos-tecnicos.md#github) technical support
- 3000 minutes of [GitHub](../../otro/conceptos-tecnicos.md#github) Actions per month
- 2 GB of [GitHub](../../otro/conceptos-tecnicos.md#github) Package storage
- Advanced tools and insights in private repositories:
  - Requirement for pull request reviewers
  - Multiple pull request reviewers
  - Pull request draft
  - Team pull request reviewers
  - Protected branches
  - Code owners
  - Scheduled alerts
  - [GitHub](../../otro/conceptos-tecnicos.md#github) Pages
  - Wikis
- Repository insight graphs for pulse, collaborators, traffic, confirmations, code frequency, network, and forks
- The option to enable or disable [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces

#### GitHub Enterprise

[GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise accounts enjoy a higher level of technical support and additional security, compliance, and deployment controls.

You can subscribe to the paid [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise product to create one or more enterprise accounts. When you create an enterprise account, you are assigned the [role](../../otro/conceptos-tecnicos.md#rol) of enterprise owner. As an enterprise owner, you can add and remove organizations from the enterprise account. You can also manage other administrators, apply security policies across organizations, etc.

In addition to the features available with [GitHub](../../otro/conceptos-tecnicos.md#github) Team, [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise includes:

- Technical support for [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise
- More security, compliance, and deployment controls
- [Authentication](../../otro/conceptos-tecnicos.md#autenticacion) with SAML single sign-on for Security Confirmation Markup Language (SAML)
- Access provisioning with SAML or System for Cross-domain Identity Management (SCIM)
- Deployment protection rules with [GitHub](../../otro/conceptos-tecnicos.md#github) Actions for private or internal [GitHub](../../otro/conceptos-tecnicos.md#github) Connect repositories
- The option to purchase [GitHub](../../otro/conceptos-tecnicos.md#github) Advanced Security

###### GitHub Enterprise Options

- [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise Server
- [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise Cloud

The significant difference between [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise Server (GHES) and [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) is that GHES is an on-premises solution that allows organizations to have full control over their infrastructure.

The other difference between GHES and [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) is that [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) includes a significant increase in both [GitHub](../../otro/conceptos-tecnicos.md#github) Actions minutes and [GitHub](../../otro/conceptos-tecnicos.md#github) Package storage.

These are the additional features of [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube):

- 50,000 minutes of [GitHub](../../otro/conceptos-tecnicos.md#github) Actions per month
- 50 GB of [GitHub](../../otro/conceptos-tecnicos.md#github) Package storage
- A service-level agreement for 99.9% monthly uptime
- An enterprise account allows owners to centrally manage policies and billing for multiple organizations on [GitHub](../../otro/conceptos-tecnicos.md#github).com.
- Managed users allow provisioning and managing user accounts for developers.

## GitHub Mobile and GitHub Desktop

### GitHub Mobile

It gives you a way to perform high-impact work on [GitHub](../../otro/conceptos-tecnicos.md#github) quickly and from anywhere. It is a secure way to access your [GitHub](../../otro/conceptos-tecnicos.md#github) data through a trusted and reliable client application.

- Manage, prioritize, and delete notifications from [github](../../otro/conceptos-tecnicos.md#github).com.
- Read, review, and collaborate on issue reports and pull request templates.
- Edit files in pull requests.
- Search, navigate, and interact with users, repositories, and organizations.
- Receive a notification when someone mentions your username.
- Schedule insertion notifications for specific custom hours.
- Protect your [GitHub](../../otro/conceptos-tecnicos.md#github).com account with two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion).
- Verify your login attempts on unrecognized devices.

### GitHub Desktop

It is an independent open-source software application that allows you to be more productive. It facilitates collaboration between you and your team and the exchange of [Git](../../otro/conceptos-tecnicos.md#git) and [GitHub](../../otro/conceptos-tecnicos.md#github) best practices within your team.

- Add and clone repositories.
- Interactively add changes to your commit.
- Quickly add co-authors to your commit.
- Review branches with pull requests and see CI statuses.
- Compare changed images.

## GitHub Billing

Each account is billed separately. You will receive an individual invoice for your personal account and for each organization or enterprise account you own. Each account's invoice is a combination of subscription charges and usage-based billing.

- Subscriptions include the account plan, such as [GitHub](../../otro/conceptos-tecnicos.md#github) Pro or [GitHub](../../otro/conceptos-tecnicos.md#github) Team, and paid products that have a consistent monthly cost, such as [GitHub](../../otro/conceptos-tecnicos.md#github) Copilot and [GitHub](../../otro/conceptos-tecnicos.md#github) Marketplace apps.
- Usage-based billing applies when the cost of a paid product depends on how much it is used. For example, the cost of [GitHub](../../otro/conceptos-tecnicos.md#github) Actions depends on the number of minutes workflows spend running and how much storage artifacts use.