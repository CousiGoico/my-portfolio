---
title: "Autenticación en GitHub"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Autenticacion"
description: "Contenido Introducción Autenticación Administración de la organización mediante SAML SSO Información privada de la organización Autenticación mediante el inicio de sesión único de SAML Aplicación del inicio de sesión único de SAML en la organización Autenticación multifactor o 2FA Llaves de seguridad TOTP SMS «««< HEAD Uso de autenticación de dos factores con la línea de comandos Autenticación en la línea de comandos usando Git Credential Manager Autenticación en la línea de comandos utilizando HTTPS Autenticación en la línea de comandos usando SSH Perdida de credenciales de autenticación de dos factores ======= b884eeb8f7b9e06b5e33d232dfe6fbf97122c33d"
---
## Content

- [Introduction](#introduccion)
- [Authentication](#autenticacion)
  - [Managing the organization with SAML SSO](#administracion-de-la-organizacion-mediante-saml-sso)
  - [Private organization information](#informacion-privada-de-la-organizacion)
  - [Authentication with SAML single sign-on](#autenticacion-mediante-el-inicio-de-sesion-unico-de-saml)
  - [Applying SAML single sign-on to the organization](#aplicacion-del-inicio-de-sesion-unico-de-saml-en-la-organizacion)
  - [Multi-factor authentication or 2FA](#autenticacion-multifactor-o-2fa)
    - [Security keys](#llaves-de-seguridad)
    - [TOTP](#totp)
    - [SMS](#sms)
      «««< HEAD
    - [Uso de autenticación de dos factores con la línea de comandos](__I18N_URL_10__)
      - [Autenticación en la línea de comandos usando Git Credential Manager](__I18N_URL_11__)
      - [Autenticación en la línea de comandos utilizando HTTPS](__I18N_URL_12__)
      - [Autenticación en la línea de comandos usando SSH](__I18N_URL_13__)
      - [Perdida de credenciales de autenticación de dos factores](__I18N_URL_14__)
        =======

> > > > > > > b884eeb8f7b9e06b5e33d232dfe6fbf97122c33d

- [2FA audit for user compliance](#auditoria-de-2fa-para-el-cumplimiento-de-los-usuarios)
- [User authorization](#autorizacion-de-usuario)
  - [Authorization with SAML SSO via SCIM](#autorizacion-con-el-sso-de-saml-mediante-scim)
  - [SSH key and PAT with SAML SSO](#clave-ssh-y-pat-con-el-sso-de-saml)
  - [Connecting the IdP to the organization](#conexion-del-idp-a-la-organizacion)
- [Team synchronization](#sincronizacion-de-equipos)
  - [Enterprise-managed users](#usuarios-administrados-de-enterprise)
    - [Usage limits](#limites-de-uso)
    - [Enabling team synchronization](#habilitacion-de-la-sincronizacion-de-equipos)
    - [Disabling team synchronization](#deshabilitacion-de-la-sincronizacion-de-equipos)
- [References](#referencias)

## Introduction

Authentication for an individual account is done via username and password. All accounts have the second factor of [authentication](../../otro/conceptos-tecnicos.md#autenticacion) (2FA) and it is recommended to use it. For an Enterprise account, you can use [authentication](../../otro/conceptos-tecnicos.md#autenticacion) SAML.

## Authentication

Authentication is the method a platform uses to identify the user accessing it.

### Managing the organization with SAML SSO

SAML SSO provides a link between the authorization of the identity provider (IdP) and access to service providers (SaaS). This form of [authentication](../../otro/conceptos-tecnicos.md#autenticacion) allows users to log in to all their applications with a single set of credentials. Through SAML, the IdP authenticates users and grants access to services such as [GitHub](../../otro/conceptos-tecnicos.md#github). When a user logs in to [GitHub](../../otro/conceptos-tecnicos.md#github), they can see which companies they are a member of. However, if the user tries to access repository data, [GitHub](../../otro/conceptos-tecnicos.md#github) will request the company credentials (company ID).

As an enterprise administrator, you are responsible for authorizing access and user permissions. This includes routine audit events and maintaining very restricted access. As a repository administrator, you have general information about each user with their specific access within the repository. You can also easily export these data to a .csv file.

List of SAML IdPs that [GitHub](../../otro/conceptos-tecnicos.md#github) currently supports:

- Active Directory Federation Services (AD FS)
- [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID
- Okta
- OneLogin
- PingOne
- Shibboleth

> Note
>
> [GitHub](../../otro/conceptos-tecnicos.md#github) offers limited support for all identity providers that implement the SAML 2.0 standard.

You can achieve greater access management when using multiple organizations. You can use organizations to create different user groups within your company, such as departments or groups working on similar projects. Public and internal repositories that belong to an organization are accessible to members of other organizations within the company. Private repositories are inaccessible to anyone who is not a member of the organization.

### Private organization information

When creating a repository in an organization managed by an enterprise account, you can choose to make the repository internal. An internal repository is accessible by members of the organization. A private repository is only accessible by the creator and those who have access permissions to it.

### Authentication with SAML single sign-on

SAML authentication is a process used to verify the user's identity and credentials with a known identity provider. You can link your existing IdP to [GitHub](../../otro/conceptos-tecnicos.md#github) to manage user logins. SAML single sign-on process:

- Before enabling SAML single sign-on in your [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise instance, an administrator must connect the [GitHub](../../otro/conceptos-tecnicos.md#github) organization to a supported IdP.
- After that, when a member accesses resources of an organization that uses SAML single sign-on, [GitHub](../../otro/conceptos-tecnicos.md#github) redirects the member to the IdP to authenticate.
- Once authenticated, the IdP redirects the member to [GitHub](../../otro/conceptos-tecnicos.md#github), where they can access the organization's resources. This means that even after configuring SAML single sign-on, members of the [GitHub](../../otro/conceptos-tecnicos.md#github) organization will still be asked to log in to their user accounts on [GitHub](../../otro/conceptos-tecnicos.md#github).

### Applying SAML single sign-on to the organization

If you have enabled SAML single sign-on for the entire organization, you must apply the [authentication](../../otro/conceptos-tecnicos.md#autenticacion) once the configuration is enabled. As an organization administrator, you can apply this configuration; to do so, select `Sus organizaciones`, `Configuración`, and then `Seguridad de la organización`. In the SAML single sign-on options, select `Require SAML SSO authentication for all members of the organization` (Require [authentication](../../otro/conceptos-tecnicos.md#autenticacion) via SAML SSO for all members of the organization).

> Important
>
> Note that [GitHub](../../otro/conceptos-tecnicos.md#github) will not remove enterprise members who have not yet been properly authenticated with the SAML IdP. The member will be asked to authenticate with the SAML IdP the next time they access company resources or when they attempt to authenticate after the configuration is enabled.

### Multi-factor authentication or 2FA

Two-factor authentication is an additional level of security available for [GitHub](../../otro/conceptos-tecnicos.md#github) accounts. With 2FA, members of the organization must log in with their username and password, and also provide a secondary form of [authentication](../../otro/conceptos-tecnicos.md#autenticacion), which must be something the user knows or has exclusive access to. You can require members of the organization, external collaborators, and billing administrators to enable two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion) for their personal accounts.

> Caution
>
> When you enforce the use of two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion) for your organization, all accounts that do not use 2FA will be removed from the organization and lose access to their repositories. This includes bot accounts.

When you configure 2FA for the first time, your account will enter a verification period of 28 days to ensure that your 2FA methods are correctly configured.

In your [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise instance, users have three ways to authenticate with 2FA: via security keys, TOTP, and SMS.

#### Security keys

Security keys are a secure, convenient, and phishing-resistant option for 2FA. Authentication with a security key requires that TOTP (time-based one-time password) or SMS authentication has already been completed. To register a new security key, the user must access their profile settings and follow the security key documentation. When using a security key, no confidential information ever leaves the physical device of the security key.

#### TOTP

[GitHub](../../otro/conceptos-tecnicos.md#github) recommends using a cloud-based TOTP app to configure two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion). TOTP apps are more reliable than SMS. TOTP apps allow you to back up your [authentication](../../otro/conceptos-tecnicos.md#autenticacion) codes in the cloud and restore them if you lose access to your device.

#### SMS

If users cannot authenticate via a mobile TOTP app, they can do so via SMS. [GitHub](__I1
> Caution
>
> When you enforce the use of two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion) for your organization, all accounts that do not use 2FA will be removed from the organization and lose access to their repositories. This includes bot accounts.

When you configure 2FA for the first time, your account will enter a verification period of 28 days to ensure that your 2FA methods are correctly configured.

In your [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise instance, users have three ways to authenticate with 2FA: via security keys, TOTP, and SMS.

#### Security keys

Security keys are a secure, convenient, and phishing-resistant option for 2FA. Authentication with a security key requires that TOTP (time-based one-time password) or SMS authentication has already been completed. To register a new security key, the user must access their profile settings and follow the security key documentation. When using a security key, no confidential information ever leaves the physical device of the security key.

#### TOTP

[GitHub](../../otro/conceptos-tecnicos.md#github) recommends using a cloud-based TOTP app to configure two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion). TOTP apps are more reliable than SMS. TOTP apps allow you to back up your [authentication](../../otro/conceptos-tecnicos.md#autenticacion) codes in the cloud and restore them if you lose access to your device.

#### SMS

If users cannot authenticate via a mobile TOTP app, they can do so via SMS. [GitHub](../../otro/conceptos-tecnicos.md#github) does not support [authentication](../../otro/conceptos-tecnicos.md#autenticacion) via SMS in all countries and regions. Before allowing users to authenticate via SMS, an administrator must confirm that this method is supported in the country or region where the users are located.

#### Using two-factor authentication with the command line

##### Authenticating with the command line using Git Credential Manager

[Git Credential Manager](https://github.com/GitCredentialManager/git-credential-manager/blob/main/README.md)
is a secure credential helper for [Git](../../otro/conceptos-tecnicos.md#git) that runs on Windows, macOS, and Linux.

##### Authenticating with the command line using HTTPS

You must create a [token](../../otro/conceptos-tecnicos.md#token) to use as a password when authenticating to [GitHub](../../otro/conceptos-tecnicos.md#github) via the command line using [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) HTTPS.

When prompted for a username and password in the command line, use your [GitHub](../../otro/conceptos-tecnicos.md#github) username and your [token](../../otro/conceptos-tecnicos.md#token) of access. The command line message will not specify that you need to enter your [token](../../otro/conceptos-tecnicos.md#token) of access when it asks for your password.

##### Authenticating with the command line using SSH

Enabling 2FA does not change how you authenticate to [GitHub](../../otro/conceptos-tecnicos.md#github) via the command line using [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell). [Connecting to GitHub with SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
.

#### Lost two-factor authentication credentials

If you lose access to your two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion) credentials, you can use your recovery codes or another recovery method (if you have configured one) to regain access to your account. [Recover your account if you lose your 2FA credentials](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/recovering-your-account-if-you-lose-your-2fa-credentials)

> Note
>
> If you cannot use any recovery method, you have permanently lost access to your account. However, you can unbind an email address linked to the blocked account. The unlinked email address can be linked to a new or existing account. [Unlink your email address from a blocked account](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-your-personal-account/unlinking-your-email-address-from-a-locked-account)

### 2FA Audit for User Compliance

You can review which organization owners, members, and external collaborators have enabled two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion); to do this, go to the top-right corner of [GitHub](../../otro/conceptos-tecnicos.md#github).com, click on your profile photo, select `Sus organizaciones`, and then select the organization name you want. Below the organization name, select the tab `Personas` and select the option `2FA`. Here, you can see which members of the organization and which external collaborators have enabled two-factor [authentication](../../otro/conceptos-tecnicos.md#autenticacion).

It is possible to revoke access to enterprise users who do not meet the requirements, but you will need to contact them outside of [GitHub](../../otro/conceptos-tecnicos.md#github) to inform them why they no longer have access to their organization. Communication with non-compliant users is traditionally done via email notifications.

## User Authorization

Once the user has been authenticated, they must authorize any [token](../../otro/conceptos-tecnicos.md#token) of access, SSH [key](../../otro/conceptos-tecnicos.md#ssh-secure-shell), or OAuth application they want to use for accessing the organization's resources.

### Authorization with SAML SSO via SCIM

SAML single sign-on (SSO) provides organization and enterprise owners in [GitHub](../../otro/conceptos-tecnicos.md#github) with a way to control and protect access to the organization's resources, such as repositories, issues, and pull requests. If you use SAML single sign-on in your organization, you can implement SCIM, or System for Cross-domain Identity Management. SCIM allows you to add, manage, or remove access for organization members in [GitHub](../../otro/conceptos-tecnicos.md#github).

SCIM is a [protocol](../../otro/conceptos-tecnicos.md#protocolo) that informs the directory that an account has been created and allows automation of the exchange of user identity information between systems. When onboarding a new employee, using a central directory allows automatic provisioning of the user to access services such as [GitHub](../../otro/conceptos-tecnicos.md#github). An administrator can deprovision a member of the organization via SCIM and automatically remove them from the organization.

> Note
>
> If you use SAML single sign-on without implementing SCIM, you will not be able to use automatic deprovisioning.

SCIM integrations allow secure exchange of user identity data between the IdP and your company in [GitHub](../../otro/conceptos-tecnicos.md#github). When members' sessions expire after removing their access from the IdP, the members are not automatically removed from the organization. Authorized tokens grant access to the organization even after their sessions expire. To remove this access, you can manually remove the authorized [token](../../otro/conceptos-tecnicos.md#token) from the organization or automate its removal with SCIM.

### SSH Key and PAT with SAML SSO

The SAML IdP and the SCIM client must use the same values of NameID and userName for each user. Every time you make changes to group membership in your IdP, the IdP will make a SCIM call to [GitHub](../../otro/conceptos-tecnicos.md#github).com to update the corresponding organization membership.

To access protected resources of the organization via the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) and [Git](../../otro/conceptos-tecnicos.md#git) on the command line, users will have to be authorized and authenticated with a PAT ([token](../../otro/conceptos-tecnicos.md#token)) of access or an SSH [key](../../otro/conceptos-tecnicos.md#ssh-secure-shell). Users can authorize existing PATs or SSH [keys](../../otro/conceptos-tecnicos.md#ssh-secure-shell), or create new ones and then authorize them. As an administrator, you can review each [token](../../otro/conceptos-tecnicos.md#token) of access and each SSH [key](../../otro/conceptos-tecnicos.md#ssh-secure-shell) that a member has authorized for access to the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) and to [Git](../../otro/conceptos-tecnicos.md#git).

Organization owners can invite new members manually from [GitHub](../../otro/conceptos-tecnicos.md#github) or via the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones). To provision new users without an invitation from an organization owner, you can use the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) `https://github.com/orgs/ORGANIZATION/sso/sign_up`, replacing ORGANIZATION with the name of your organization.

The first time a member uses SAML single sign-on to access the organization, [GitHub](../../otro/conceptos-tecnicos.md#github) automatically creates a record that links the organization, the member's [GitHub](../../otro/conceptos-tecnicos.md#github) account, and the member's account in the IdP. Automating these tasks reduces the time needed for an administrator to manage user credentials.

### Connecting the IdP to the organization

To use SAML single sign-on and SCIM, you must connect your identity provider to your [GitHub](../../otro/conceptos-tecnicos.md#github) organization. List of identity providers that [GitHub](../../otro/conceptos-tecnicos.md#github) supports for SCIM:

- [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID
- Okta
- OneLogin

Requests regarding the following topics are outside the scope of [GitHub](../../otro/conceptos-tecnicos.md#github) technical support:

- Integration with third-party products
- Hardware configuration
- CI/CD, such as Jenkins
- Script writing
- Configuration of external [authentication](../../otro/conceptos-tecnicos.md#autenticacion) systems, such as SAML identity providers
- Open source projects

Technical support for [GitHub](../../otro/conceptos-tecnicos.md#github) regarding changes in how [GitHub](../../otro/conceptos-tecnicos.md#github).com uses SCIM and SAML is available for companies using one of the previous providers.

## Team Synchronization

If your company uses [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID or Okta as your IdP for your [GitHub](../../otro/conceptos-tecnicos.md#github) cloud enterprise, you can use team synchronization to manage team membership within each organization via IdP groups. You can centrally manage user identities, which allows for authorization, review, and revocation of permissions.

| Features | Description |
| --- | --- |
| Sync Users (User Synchronization) | Adds or removes users from `Teams` in [GitHub](../../otro/conceptos-tecnicos.md#github) to maintain synchronization with Active Directory groups. |
| Sync on new team (Synchronization on a new team) | Synchronizes users when a new team is created. |
| Custom team/group maps (Custom team/group mappings) | The `slug` of the team and the group name will automatically match, unless you define a custom mapping with `syncmap.yml`. |
| Dynamic Config (Dynamic Configuration) | Uses a `settings` file to derive Active Directory and [GitHub](../../otro/conceptos-tecnicos.md#github) configuration. |

### Enterprise-managed users

Enterprise-managed users is a feature of [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) that provides greater control over enterprise members and resources.

When using enterprise-managed users, all members are provisioned and managed through the IdP. Users do not create their own accounts in [GitHub](../../otro/conceptos-tecnicos.md#github). You can manage organization and team membership through groups in the IdP. Managed user accounts are restricted to their company and cannot insert code, collaborate, or interact with users, repositories, or organizations outside their company.

#### Usage limits

When using the team synchronization feature, there are specific usage limits you should be aware of. Exceeding these limits can cause unexpected performance issues and synchronization errors.

- Maximum number of members in a [GitHub](../../otro/conceptos-tecnicos.md#github) team: 5000
- Maximum number of members in a [GitHub](../../otro/conceptos-tecnicos.md#github) organization: 10,000
- Maximum number of teams in a [GitHub](../../otro/conceptos-tecnicos.md#github) organization: 1500

#### Enabling team synchronization

With team synchronization, you can use the IdP to manage administrative tasks such as onboarding new members, granting new permissions in the organization, and removing access from members.

You can enable and use team synchronization, but only with the following supported IdPs:

- [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID
- Okta

To enable team synchronization with your IdP, you must have administrative access or work with your IdP administrator to configure the integration and IdP groups.

**[Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID**: The system administrator of [GitHub](../../otro/conceptos-tecnicos.md#github) for the [GitHub](../../otro/conceptos-tecnicos.md#github) organization will have to identify the [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) administrator and work with them to configure team synchronization. On the [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID side, the service is called "automatic user account provisioning." To enable team synchronization for [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID, the installation needs the following permissions:

- Read the full profiles of all users
- Log in and read user profiles
- Read directory data

**Okta**: To enable team synchronization for Okta, you or your IdP administrator must:

- Enable SAML SSO and SCIM for your organization via Okta.
- Provide the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) address of the tenant for your Okta instance.
- Generate a valid [token](../../otro/conceptos-tecnicos.md#token) of SSWS with administrative read-only permissions for the Okta installation as a service user.

#### Disabling team synchronization

When disabling team synchronization, members assigned to a [GitHub](../../otro/conceptos-tecnicos.md#github) team via an IdP group are removed from the team and may lose access to their organization's repositories. You can disable this feature in the organization settings; to do so, click on `Su organización` and then select `Configuración`. After that, click on `Seguridad de la organización` and choose `Deshabilitar` team synchronization.

## References

- [GitHub docs](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/accessing-github-using-two-factor-authentication)
- [GitHub docs](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/about-enterprise-managed-users#about-enterprise-managed-users)
- [Microsoft Learn](https://learn.microsoft.com/es-es/training/modules/authenticate-authorize-user-identities-github/)