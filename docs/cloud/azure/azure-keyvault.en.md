---
title: "Azure KeyVault"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Seguridad"
  - "Secretos"
description: "Explorar Azure Key Vault Admite dos tipo de contenedores: amaceneces y grupo de módules de seguridad de hardware administradores (HSM). Permiten almacenar software y claves, secretos y certificados de respaldo por HSM. Los gupos HSM adminsirados solo admiten claves respaldadas por HSM. Administración de secretos: almacena de forma segura y controla de maera estrica el acceso a los tokens, contraseñas, certificiados, claves de API y otros secretos. Administración de claves: facilia la creación y control de las claves de cifrado utilizadas para cifrar los datos."
---
## Explore Azure Key Vault

Supports two types of containers: vaults and groups of hardware security module (HSM) administrators. They allow storing software and keys, secrets, and HSM-backed certificates. HSM administrator groups only support HSM-backed keys.

- Secret management: securely stores and strictly controls access to tokens, passwords, certificates, [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) keys, and other secrets.
- Key management: facilitates the creation and control of encryption keys used to encrypt data.
- Certificate management: allows provisioning, managing, and easily implementing certificates from the Secure Sockets Layer (SSL) and Transport Layer Security (TLS) public and private certificate authorities for use with Azure and connected internal resources.

**It has two service levels: Standard, which performs encryption with a software key, and Premium, which includes keys protected by a hardware security module (HSM).**

### Key Benefits

- Centralized application secrets: allows control over their distribution. Applications can access information securely through [URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme). These [URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) allow applications to retrieve specific versions of a secret.
- Secure storage of secrets and keys: requires [authentication](../../otro/conceptos-tecnicos.md#autenticacion) and authorization that will be authenticated by [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra). Authorization is performed through Azure role-based access control ([role](../../otro/conceptos-tecnicos.md#rol) RBAC). Key stores can be protected by software, with the Premium level of Azure KeyVault, or by hardware (security modules HSM).
- Access and usage monitoring: has control over logs and can protect them by restricting access and removing those that are no longer needed. It can be configured to:

  - Archive in a storage account.
  - Send to an event hub.
  - Send logs to Azure Monitor logs.
- Simplified application secret management: security information must be protected, must follow a lifecycle, and must have high availability. Simplifies the compliance process through:

  - Eliminating the need to have internal knowledge about hardware security modules (HSM).
  - Vertical scaling in a short period of time to adapt to organizational usage peaks.
  - Replicating the content of a Key Vault instance from one region to a secondary region. Data replication ensures high availability and eliminates the need for administrator intervention to trigger failover.
  - Providing standard Azure management options through the portal, the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of Azure, and [PowerShell](../../otro/conceptos-tecnicos.md#powershell).
  - Automating certain certificate tasks that you acquire from public certification authorities, such as enrollment and renewal.

## Information on Azure Key Vault Best Practices

Azure Key Vault is a tool for securely storing and accessing secrets. A secret is anything whose access you want to tightly control, such as certificates, passwords, or [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) keys. A vault is a logical group of secrets.

### Authentication

To perform any operation with Key Vault, you must first authenticate:

- Azure Resource Managed Identities: when you deploy an application on an Azure virtual machine, you can assign an identity to the virtual machine that has access to Key Vault. You can also assign identities to other Azure resources. The advantage of this approach is that the application or service does not manage the rotation of the first secret. Azure automatically rotates the client secret of the service principal associated with the identity. This approach is a best practice.
- Service Principal and Certificate: you can use a service principal and an associated certificate that has access to Key Vault. This approach is not recommended because the owner or developer of the application must rotate the certificate.
- Service Principal and Secret: although you can use a service principal and a secret to authenticate to Key Vault, it is not recommended. It is difficult to automatically rotate the startup secret used to authenticate to Key Vault.

### Data in Transit Encryption

Applies the [protocol](../../otro/conceptos-tecnicos.md#protocolo) Transport Layer Security (TLS) to protect data in transit between Azure Key Vault and clients. Clients negotiate a TLS connection with Azure Key Vault. TLS provides solid [authentication](../../otro/conceptos-tecnicos.md#autenticacion), message privacy, and integrity (which allows the detection of message manipulation, interception, and forgery), interoperability, algorithm flexibility, and ease of implementation and use.

Perfect Forward Secrecy (PFS) protects connections between client systems and Microsoft cloud services using unique keys. Connections also use 2048-bit RSA encryption key lengths. This combination makes it difficult for a user to intercept and access data in transit.

### Azure Key Vault Best Practices

- Use distinct key vaults: it is recommended to use a vault per application and environment (development, preproduction, and production).
- Control access to the vault: Key Vault data is confidential and critical to the business; you need to protect access to your key vaults by allowing access only to authorized applications and users.
- Backups: create periodic backups of the vault when updating, deleting, or creating objects within it.
- Logging: make sure to enable logging and alerts.
- Recovery options: enable *soft delete* and purge protection if you want to protect against forced deletion of the secret.

## Authentication in Azure Key Vault

[Authentication](../../otro/conceptos-tecnicos.md#autenticacion) works together with [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra), which is responsible for authenticating the identity of any specific security entity.

For applications, there are two ways to obtain a service principal:

- Enable a **system-assigned managed identity** for the application. Azure internally manages the service principal of the application and authenticates the application with other Azure services.
- If you cannot use the managed identity, register the application with its tenant in [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra). The registration also creates a second application object that identifies the application across all tenants.

```
    Se recomienda usar una identidad administrada asignada por el sistema.
  ```

### Application Code Authentication in Key Vault

The Key Vault SDK uses the Azure Identity client library, which enables seamless [authentication](../../otro/conceptos-tecnicos.md#autenticacion) in Key Vault across environments with the same code.

| .NET | [Python](../../otro/conceptos-tecnicos.md#python) | Java | [JavaScript](../../otro/conceptos-tecnicos.md#javascript) |
| --- | --- | --- | --- |
| [Azure Identity .NET SDK](https://learn.microsoft.com/es-es/dotnet/api/overview/azure/identity-readme) | [Azure Identity Python SDK](https://learn.microsoft.com/es-es/python/api/overview/azure/identity-readme) | [Azure Identity Java SDK](https://learn.microsoft.com/es-es/java/api/overview/azure/identity-readme) | [Azure Identity JavaScript SDK](https://learn.microsoft.com/es-es/javascript/api/overview/azure/identity-readme) |

### Key Vault Authentication with REST

Access tokens must be sent to the service via the [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) authorization header:

```
    PUT /keys/MYKEY?api-version=<api_version>  HTTP/1.1  
    Authorization: Bearer <access_token>
```

When no [token](../../otro/conceptos-tecnicos.md#token) is provided or when the service does not accept a [token](../../otro/conceptos-tecnicos.md#token), the client receives an [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) 401 error, which includes the *WWW-Authenticate* header:

```
    401 Not Authorized  
    WWW-Authenticate: Bearer authorization="…", resource="…"
```

The parameters of the *WWW-Authenticate* header are as follows:

- authorization: the address of the OAuth2 authorization service that can be used to obtain an [token](../../otro/conceptos-tecnicos.md#token) for the request.
- resource: Name of the resource (*<__I18N_URL_29__>*) that will be used in the authorization request.