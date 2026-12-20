---
title: "MSAL"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Autenticacion"
  - "MSAL"
description: "Proporciona acceso seguro a Microsoft Graph, otras API de Microsoft, API web de terceros a su propia API web. Es compatible con muchas arquitecturas y plataformas: .NET, JavaSCript, JAva, Python, Android e iOS. Ventajas: No es necesario usar directamente las bibliotecas de OAuth ni el código en el protocolo en la aplicación. Adquiere tokens en nombre de un usuario o en nombre de una aplicación (cuando se aplica a la plataforma). Mantiene una caché de tokens y actualiza los tokens de forma automática cuando están próximos a expirar. No es necesario que el usuario controle la expiración de los tokens. Le ayuda a especificar qué audiencia quiere que inicie sesión en la aplicación. Lo ayuda a configurar la aplicación a partir de archivos de configuración. Lo ayuda a solucionar problemas de la aplicación mediante la exposición de excepciones, registros y telemetría que requieren acción. Flujos de autenticación Flujo Descripción Código de autorización Las aplicaciones nativas y web obtienen tokens de forma segura en el nombre del usuario Credenciales de clientes Las aplicaciones de servicio se ejecutan sin interacción del usuario En nombre de La aplicación llama a una API web o de servicio, que a su vez llama a Microsoft Graph Impícita Se usa en aplicacios basadas en el navegador Código del dispositivo Habilita el inicio de sessión en un dispositivo mediante otro dispositivo que tiene un explorador Integrado en Windows Los equipos Window adquieren de ofrma silenciosa un token de acceso cuando están unidos a un dominio Interactive Las aplicacionemóviles y de escritorio llaman a Microsoft Grap nombre de un usuario Nombre de usuario y contraseña La aplicación inicia la sesión de un uusario con su nombre de usuario y contraseña Aplicaciones clientes públicas y confidenciales Aplicaciones cliente públicas: aplicaciones que no son de confianza para mantener de manera segura secretos, por lo que solo tienen acceso a aPI web en nombre del uaurio. Los clientes públicos no pueden contener secretos de tiempo de configuración, por lo que no tienen secretos de cliente. Aplicaciones cliente confidenciales: aplicaciones ejecutadas en servidores, que se consideran de difícil acceso y pueden mantener un secreto de aplicación. Pueden contener secretos en tiempo de configuración y cada instancia del cliente puede tener una configuración diferente. Inicialización de aplicaciones cliente Para crear una instancia de la aplicación use los siguientes métodos: PublicClientApplciationBuilder o ConfidentialClientApplciationBuilder. Antes de inicializar la aplicación, tendrá que registrarla en Microsoft Entra, del que recibirá la siguiente información:"
---
Provides secure access to Microsoft Graph, other [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) Microsoft APIs, [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) third-party web APIs to your own [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) web API. It supports many architectures and platforms: .NET, [JavaScript](../../otro/conceptos-tecnicos.md#javascript), Java, [Python](../../otro/conceptos-tecnicos.md#python), Android, and iOS.

Advantages:

- You do not need to use OAuth libraries directly or write code in the [protocol](../../otro/conceptos-tecnicos.md#protocolo) in the application.
- Acquires tokens on behalf of a user or on behalf of an application (when applicable to the platform).
- Maintains a token cache and automatically updates tokens when they are close to expiration. The user does not need to manage token expiration.
- Helps you specify which audience you want the user to sign in to the application.
- Helps you configure the application from configuration files.
- Helps you troubleshoot the application by exposing exceptions, logs, and telemetry that require action.

## Authentication Flows

| Flow | Description |
| --- | --- |
| Authorization Code | Native and web applications securely obtain tokens on behalf of the user |
| Client Credentials | Service applications run without user interaction |
| On Behalf Of | The application calls a [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) web or service API, which in turn calls Microsoft Graph |
| Implicit | Used in browser-based applications |
| Device Code | Enables sign-in on a device using another device that has a browser |
| Integrated in Windows | Windows devices silently acquire an [token](../../otro/conceptos-tecnicos.md#token) when joined to a domain |
| Interactive | Mobile and desktop applications call Microsoft Graph on behalf of a user |
| Username and Password | The application signs in a user with their username and password |

### Public and Confidential Client Applications

- Public client applications: applications that are not trusted to securely maintain secrets, so they only have access to [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) web on behalf of the user. Public clients cannot contain client secrets, so they do not have client secrets.
- Confidential client applications: applications run on servers, considered difficult to access, and can maintain an application secret. They can contain secrets at configuration time, and each client instance can have a different configuration.

## Client Application Initialization

To create an instance of the application, use the following methods: *PublicClientApplicationBuilder* or *ConfidentialClientApplicationBuilder*. Before initializing the application, you will have to register it in [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra), from which you will receive the following information:

- Client ID (a string representing a GUID).
- The [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the identity provider (the instance) and the login audience for the application. Together, these two parameters are known as the authority.
- The tenant ID if you are writing a business line application exclusively for the organization (also known as a single-tenant application).
- The application secret (client secret string) or the certificate (of type X509Certificate2) if it is a confidential client application.
- With web applications and, sometimes, with public client applications (specifically when the application must use an agent), you must also set redirectUri where the identity provider reconnects to the application with the security tokens.

## Initialization from Code

With the following code, you generate an instance of a public client application:

```
IPublicClientApplication app = PublicClientApplicationBuilder.Create(clientId).Build();
```

With the following code, you generate an instance of a confidential client application:

```
string redirectUri = "https://myapp.azurewebsites.net";
IConfidentialClientApplication app = ConfidentialClientApplicationBuilder.Create(clientId)
.WithClientSecret(clientSecret)
.WithRedirectUri(redirectUri )
.Build();
```

The application is located at (<__I18N_URL_25__>
) and manages user tokens in the public Azure cloud with their accounts. The application is identified with the identity provider by sharing a secret.

## Builder Modifiers

- Modifier **.WithAuthority**: sets the default authority of the application to an entity in [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra), with the possibility of choosing Azure [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube), the public cloud, the tenant, or directly providing the [URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of the authority.

  ```
    var clientApp = PublicClientApplicationBuilder.Create(client_id)
    .WithAuthority(AzureCloudInstance.AzurePublic, tenant_id)
    .Build();
  ```
- Modifier **.WithRedirectUri**: overrides the default [URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of redirection.

  ```
    var clientApp = PublicClientApplicationBuilder.Create(client_id)
    .WithAuthority(AzureCloudInstance.AzurePublic, tenant_id)
    .WithRedirectUri("http://localhost")
    .Build();
  ```

## Common Modifiers for Public and Confidential Client Applications

| Modifier | Description |
| --- | --- |
| **.WithAuthority()** | Sets the default authority to [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra), with the possibility of choosing Azure [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube), the instance, the tenant, or directly providing the [URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of the authority. |
| **.WithTenantId(string tenantId)** | Overrides the tenant ID or tenant description. |
| **.WithClientId(String)** | Overrides the client ID. |
| **.WithRedirectUri(String redirectUri)** | Overrides the default [URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of redirection. This is useful in scenarios that require an agent. |
| **.WithComponent(string)** | Sets the name of the [MSAL](../../otro/conceptos-tecnicos.md#msal-biblioteca-de-autenticacion-de-microsoft).NET library. |
| **.WithDebugLoggingCallback()** | If called, the application calls *Debug.Write* simply enabling debug tracking. |
| **.WithLogging()** | The application calls a callback with debug tracking. |
| **.WithTelemetry(TelemetryCallback telemetryCallback)** | Sets the delegate used to send telemetry data. |

## Specific Modifiers for Confidential Client Applications

| Modifier | Description |
| --- | --- |
| **.WithCertificate(X509Certificate2 certificate)** | Sets the certificate that identifies the application with [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra). |
| **.WithClientSecret(String clientSecret)** | Sets the client secret (application password) that identifies the application with [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra). |