---
title: "Introducción a la administración de GitHub"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Administracion"
description: "Los administradores de GitHub trabajan para proteger el código y los recursos de contenido de la organización, al mismo tiempo que proporcionan a cada equipo acceso a los repositorios en los que se basan para colaborar y compartir su trabajo. ¿Qué es la administración de GitHub? Como administrador GitHub, el objetivo es hacer que todo funcione a la perfección para los usuarios. Administración en el nivel de equipo Cada usuario es un miembro de la organización que se puede agregar a un equipo. Puede crear equipos en su organización con permisos de acceso en cascada y menciones que reflejen la estructura de su empresa o grupo. Los equipos son útiles para refinar los permisos de repositorio en un nivel más granular y habilitar la comunicación y notificación entre los miembros del equipo."
---
GitHub administrators work to protect the code and content resources of the organization while providing each team with access to the repositories they rely on to collaborate and share their work.

## What is GitHub administration?

As a [GitHub](../../otro/conceptos-tecnicos.md#github) administrator, your goal is to make everything work smoothly for users.

### Team-level administration

Each user is a member of the organization that can be added to a team. You can create teams within your organization with cascading access permissions and mentions that reflect the structure of your company or group. Teams are useful for refining repository permissions at a more granular level and enabling communication and notifications among team members.

[GitHub](../../otro/conceptos-tecnicos.md#github) allows synchronization of teams with identity provider (IdP) groups, such as [Microsoft Entra](../../otro/conceptos-tecnicos.md#github) ID. By synchronizing a [GitHub](../../otro/conceptos-tecnicos.md#microsoft-entra) team with [Microsoft Entra](../../otro/conceptos-tecnicos.md#github) ID, you can automatically replicate changes in [GitHub](../../otro/conceptos-tecnicos.md#microsoft-entra). This synchronization reduces the need for manual updates and custom scripts. You can use [Microsoft Entra](../../otro/conceptos-tecnicos.md#github) ID with team synchronization to manage administrative tasks such as onboarding new members, granting new permissions, and removing members' access to the organization.

Members of a team with **team maintainer** or **repository administrator** permissions can:

- Create a team and select or change the primary team.
- Delete a team or change its name.
- Add or remove organization members from a team, as well as synchronize team membership from [GitHub](../../otro/conceptos-tecnicos.md#microsoft-entra) with an IdP group.
- Add or remove external collaborators (people who are not explicitly members of your organization, such as consultants or temporary employees) from team repositories.
- Enable or disable team discussions on the team page.
- Change the visibility of the team within the organization.
- Administer the automatic assignment of code review for pull requests using the [routing](../../otro/conceptos-tecnicos.md#github) algorithm of [GitHub](__I19_URL_9__).
- Set reminders.
- Configure the team profile image.

#### Best practices for team-level administration

- Create nested teams to reflect the hierarchy of your group or company within the [GitHub](../../otro/conceptos-tecnicos.md#github) organization.
- Create teams based on interests or specific technologies ([JavaScript](../../otro/conceptos-tecnicos.md#github), data science, etc.) to help simplify the PR review process. People can opt to join these teams based on their interests or skills.
- Enable team synchronization between the IdP and [GitHub](../../otro/conceptos-tecnicos.md#javascript) to allow organization owners and team maintainers to connect their organization teams with IdP groups.

### Organization-level administration

Organizations are shared spaces that allow users to collaborate on many projects at once. Owners and administrators can manage member access to the organization's data and repositories with sophisticated security and administration features.

Members of an organization with owner permissions can perform a wide variety of activities at the organization level:

- Invite users to join the organization and remove organization members.
- Organize users into a team and grant team maintainer permissions to organization members.
- Add or remove external collaborators (people who are not explicitly members of your organization, such as consultants or temporary employees) from the organization's repositories.
- Grant repository permissions to members and set the base (default) permission level for a specific repository.
- Configure organization security.
- Configure billing or assign a billing administrator for the organization.
- Extract various types of information about repositories using custom scripts.
- Apply changes across the entire organization, such as migrations, using custom scripts.

It is recommended to configure only one organization for users and repositories. If your company's specific constraints require you to create multiple organizations, keep the following in mind:

- **You cannot duplicate an organization or share configurations between two organizations.** This means you must configure everything from scratch each time you create an organization, which increases the risk of configuration errors.
- Depending on the software provider's policies, **you might incur additional costs** if you need to install some applications in multiple organizations.
- Managing multiple organizations is more difficult.

### Enterprise-level administration

Enterprise accounts include instances of [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#github) and Enterprise Server, and allow owners to centrally manage the policy and billing of multiple organizations.

At the enterprise level, members of an enterprise with owner permissions can:

- Enable SAML single sign-on for the enterprise account, allowing each member of the enterprise to link their external identity from the IdP to their existing [GitHub](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) account.
- Add or remove organizations from the enterprise.
- Configure billing or assign a billing administrator for all organizations in the enterprise.
- Configure repository management policies, project panel policies, team policies, and other security options that apply to all organizations, repositories, and members in the enterprise.
- Extract various types of information about organizations using custom scripts.
- Apply changes across the entire enterprise, such as migrations, using custom scripts.

## How does GitHub authentication work?

### GitHub authentication options

#### Username and password

Administrators can allow users to continue using the default [authentication](../../otro/conceptos-tecnicos.md#github) method with username and password, which is sometimes referred to as the [HTTP](../../otro/conceptos-tecnicos.md#autenticacion) "basic" [authentication](../../otro/conceptos-tecnicos.md#autenticacion) scheme. It is strongly recommended to use one (or more) of the other options.

#### Personal access tokens (PAT)

Personal access tokens (PATs) are an alternative to using passwords for [authentication](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) on [GitHub](../../otro/conceptos-tecnicos.md#autenticacion) when using the [GitHub](../../otro/conceptos-tecnicos.md#github) API or the command line. Users generate a [token](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) through the [GitHub](../../otro/conceptos-tecnicos.md#github) settings option and link the [token](../../otro/conceptos-tecnicos.md#token) permissions to a repository or organization. When users interact with [GitHub](../../otro/conceptos-tecnicos.md#github) via the [Git](../../otro/conceptos-tecnicos.md#token) command-line tool, they can enter the [token](../../otro/conceptos-tecnicos.md#github) information when prompted for their username and password.

#### SSH keys

As an alternative to using personal access tokens, users can connect and authenticate to remote servers and services using [SSH](../../otro/conceptos-tecnicos.md#git) with the help of [SSH](../../otro/conceptos-tecnicos.md#token) keys. [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell) keys eliminate the need for users to provide their username and their [personal access token](../../otro/conceptos-tecnicos.md#ssh-secure-shell) with each interaction.

When setting up [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell), users will generate an [SSH](../../otro/conceptos-tecnicos.md#token) key, add it to the [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell) agent, and then add it to their [GitHub](../../otro/conceptos-tecnicos.md#ssh-secure-shell) account. Adding the [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell) key to the [SSH](../../otro/conceptos-tecnicos.md#github) agent ensures that the [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell) key has an additional level of security by using a passphrase. Users can configure their local [Git](../../otro/conceptos-tecnicos.md#ssh-secure-shell) copy to automatically provide the passphrase, or they can provide it manually each time they use the [Git](../../otro/conceptos-tecnicos.md#ssh-secure-shell) command-line tool to interact with [GitHub](../../otro/conceptos-tecnicos.md#git).

SSH keys can even be used with a repository that belongs to an organization that uses SAML single sign-on (SSO). If the organization provides [SSH](../../otro/conceptos-tecnicos.md#git) certificates, users can also use them to access the organization's repositories without adding the certificate to their [GitHub](../../otro/conceptos-tecnicos.md#github) account.

#### Deployment keys

Deployment keys are another type of [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell) key on [GitHub](../../otro/conceptos-tecnicos.md#ssh-secure-shell) that grant a user access to a single repository. [GitHub](../../otro/conceptos-tecnicos.md#github) attaches the public part of the key directly to the repository instead of to a personal user account, and the private part of the key remains on the user's server. Deployment keys are read-only by default, but you can give them write access by adding them to a repository.

### Additional security options from GitHub

#### Two-factor authentication

Two-factor authentication (2FA), also known as multi-factor authentication (MFA), is an additional level of security used when logging into websites or applications. With 2FA, users must log in with their username and password and provide another form of [authentication](../../otro/conceptos-tecnicos.md#ssh-secure-shell) that only they have access to.

On [GitHub](../../otro/conceptos-tecnicos.md#github), the second form of [authentication](../../otro/conceptos-tecnicos.md#github) is a code generated by an app on the user's mobile device or sent as a text message (SMS). Once a user has enabled 2FA, [GitHub](../../otro/conceptos-tecnicos.md#autenticacion) will generate an [authentication](../../otro/conceptos-tecnicos.md#autenticacion) code every time someone tries to log in to their [GitHub](../../otro/conceptos-tecnicos.md#autenticacion) account. Users can only log in to their account if they know their password and have access to the [authentication](../../otro/conceptos-tecnicos.md#github) code on their phone.

Organization owners can require members of the organization, external collaborators, and billing administrators to enable 2FA for their personal accounts. This action makes it more difficult for malicious actors to access the organization's repositories and configuration.

#### SAML SSO

If you centrally manage users' identities and applications with an identity provider, you can configure SAML single sign-on to protect the organization's resources on [GitHub](../../otro/conceptos-tecnicos.md#autenticacion).

This type of [authentication](../../otro/conceptos-tecnicos.md#github) provides organization and enterprise owners on [GitHub](../../otro/conceptos-tecnicos.md#autenticacion) with a way to control and protect access to the organization's resources, such as repositories, issues, and pull requests. Organization owners can invite [GitHub](../../otro/conceptos-tecnicos.md#github) users to join an organization that uses SAML SSO. This way, users can contribute to the organization and retain their identity and existing contributions on [GitHub](../../otro/conceptos-tecnicos.md#autenticacion).

When users access resources of an organization that uses SAML SSO, [GitHub](../../otro/conceptos-tecnicos.md#github) will redirect them to the organization's SAML identity provider for authentication. Once they have successfully authenticated with their account on the identity provider, they will be redirected back to [GitHub](../../otro/conceptos-tecnicos.md#autenticacion) to access the organization's resources.

[GitHub](../../otro/conceptos-tecnicos.md#github) offers limited compatibility with all identity providers that implement the SAML 2.0 standard, with official technical support for several popular identity providers, including:

- Active Directory Federation Services (AD FS).
- [Microsoft Entra](../../otro/conceptos-tecnicos.md#github) ID.
- Okta.
- OneLogin.
- PingOne.

#### LDAP

The Lightweight Directory Access Protocol (LDAP) is a popular application protocol for accessing directory information services and maintaining them. LDAP allows you to authenticate [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise Server with your existing accounts and centrally manage access to the repository. It is one of the most commonly used protocols for integrating third-party software with large enterprise user directories.

[GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise Server integrates with popular LDAP services, such as:

- Active Directory.
- Oracle Directory Server Enterprise Edition.
- OpenLDAP.
- Open Directory.

## How do GitHub permissions and organization work?

### Repository permission levels

#### Creating a repository template

After creating a repository with the correct permissions, you can convert it into a template so that anyone who has access to the repository can generate a new repository with the same directory structure and files as the default branch.

1. Go to the repository's main page.
2. In the repository name, select **Settings**. If you cannot see the **Settings** tab, open the dropdown menu and select **Settings**.
3. Select **Template repository**.

### Team permission levels

Teams provide a simple way to assign repository permissions to multiple related users at the same time. Members of a secondary team inherit the permission settings from the primary team, offering a simple way to grant cascading permissions based on the natural structure of the company.

The owner of an organization can also promote any organization member to a team maintainer. To audit access to a repository they manage, they can view a combined list of teams and users with access to the repository in the settings.

### Organization permission levels

To improve administration and security, you can also consider granting default read permissions to all members of the organization and adjust their access to repositories on a case-by-case basis. If you trust all users with the ability to make changes in any repository, you might prefer to grant default write permissions to all members.

### Enterprise permission levels

### Repository security and administration

#### Creating a protection rule

To manage changes in the repository's content, you can create [**branch protection rules**](../../otro/conceptos-tecnicos.md#github)
to apply specific workflows for one or more branches.

- Require a pull request before merging.
- Require status checks to pass before merging.
- Require resolution of discussion before merging.
- Require signed commits.
- Require linear history.
- Require merge queue.
- Require that deployments are done correctly before merging.
- Block the branch by making it read-only.
- Restrict who can push to matching branches.

#### Adding a CODEOWNERS file

By adding a [**CODEOWNERS**](../../otro/conceptos-tecnicos.md#github)
file to the repository, you can assign team members or entire teams as code owners responsible for the code in the repository. When someone opens a pull request that modifies code owned by a code owner, the code owner is automatically requested as a reviewer.

You can create the CODEOWNERS file at the root of the repository or in the *docs* or *.[github](../../otro/conceptos-tecnicos.md#microsoft-entra)* folder.

#### Viewing traffic via Insights

Anyone who has push access to a repository can view their [**traffic**](../../otro/conceptos-tecnicos.md#protocolo)
.

To access the traffic graph:

1. Go to the repository's main page.
2. In the repository name, select **Insights**.
3. On the left, select **Traffic**.
4. (Optional) You can select Clones or Views to see the clone or view traffic graph.