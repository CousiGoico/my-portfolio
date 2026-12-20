---
title: "Protección de los servicios de Azure AI"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
  - "Seguridad"
description: "Consideración de la autenticación El acceso a los recursos de servicios de Azure AI se restringe mediante claves de suscripción. La administración del acceso a estas claves es una consideración principal para la seguridad. Regeneración de claves Debe volver a generar las claves periódicamente para protegerse frente al riesgo de que usuarios no autorizados compartan o accedan a estas claves. Puede regenerar claves mediante Azure Portal o mediante el comando de la interfaz de la línea de comandos (CLI) de Azure az cognitiveservices account keys regenerate."
---
## Consideration of Authentication

Access to Azure AI service resources is restricted by subscription keys. Management of access to these keys is a key consideration for security.

### Key Regeneration

You should periodically regenerate keys to protect against the risk of unauthorized users sharing or accessing these keys. You can regenerate keys through Azure Portal or using the Azure CLI command ([CLI](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos)) of Azure `az cognitiveservices account keys regenerate`.

Each AI service is provided with two keys, allowing you to regenerate keys without service interruption. To perform this action:

1. If you are using both keys in production, change the code so that only one key is in use. For example, configure all production applications to use key 1.
2. Regenerate key 2.
3. Change all production applications to use the newly regenerated key 2.
4. Regenerate key 1.
5. Finally, update the production code to use the new key 1.

To regenerate keys in Azure Portal, you can do the following:

1. In Azure Portal, go to the Keys and endpoint resource blade.
2. Next, select Regenerate Key1 or Regenerate Key2, depending on which one you want to regenerate at the moment.

### Protecting Keys with Azure Key Vault

Azure Key Vault is an Azure service where you can securely store secrets (such as passwords and keys). Access to the key vault is granted to security principals, which can be considered as authenticated user identities via [Microsoft Entra](../otro/conceptos-tecnicos.md#microsoft-entra) ID. Administrators can assign a security principal to an application (in which case it is known as a service principal) to define a managed identity for the application. The application can then use this identity to access the key vault and retrieve a secret to which it has access. Controlling access to the secret in this way minimizes the risk if it is hardcoded in an application or stored in a configuration file.

You can store the subscription keys of an AI service resource in Azure Key Vault and assign a managed identity to client applications that need to use the service. The applications can then retrieve the key as needed from the key vault, without exposing it to unauthorized users.

### Token-Based Authentication

When using the REST interface, some AI services support (or even require) [token-based authentication](../otro/conceptos-tecnicos.md#autenticacion). In these cases, the subscription key is presented in an initial request to obtain a [token](../otro/conceptos-tecnicos.md#token) of [authentication](../otro/conceptos-tecnicos.md#autenticacion), which is valid for 10 minutes. Subsequent requests must present the [token](../otro/conceptos-tecnicos.md#token) to validate that the caller has been authenticated.

> Note
>
> When using an SDK, this handles the calls to obtain and present a [token](../otro/conceptos-tecnicos.md#token).

### Microsoft Entra ID Authentication

Azure AI services support [authentication](../otro/conceptos-tecnicos.md#autenticacion) via [Microsoft Entra](../otro/conceptos-tecnicos.md#microsoft-entra) ID, allowing you to grant access to specific service principals or managed identities for applications and services that run on Azure.

> Note
>
> For more information about [authentication](../otro/conceptos-tecnicos.md#autenticacion) options for AI services, see the [AI Services Documentation](https://learn.microsoft.com/es-es/azure/ai-services/authentication)
> .

#### Authentication via Service Principals

##### Creating a Custom Subdomain

You can create a custom subdomain in different ways, such as Azure Portal, the [CLI](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of Azure, or [PowerShell](../otro/conceptos-tecnicos.md#powershell).

```
    Set-AzContext -SubscriptionName <Your-Subscription-Name>

    $account = New-AzCognitiveServicesAccount -ResourceGroupName <your-resource-group-name> -name <your-account-name> -Type <your-account-type> -SkuName <your-sku-type> -Location <your-region> -CustomSubdomainName <your-unique-subdomain-name>
```

Once created, the name of the subdomain will be returned in the response.

##### Assigning a Role to a Service Principal

Assign a [role](../otro/conceptos-tecnicos.md#rol) to a service principal. You will need to register an application. To do this, run the following command:

```
    $SecureStringPassword = ConvertTo-SecureString -String <your-password> -AsPlainText -Force

    $app = New-AzureADApplication -DisplayName <your-app-display-name> -IdentifierUris <your-app-uris> -PasswordCredentials $SecureStringPassword
```

This creates the application resource.

Use the command New-AzADServicePrincipal to create a service principal and provide the application identifier:

```
    New-AzADServicePrincipal -ApplicationId <app-id>
```

Assign the [role](../otro/conceptos-tecnicos.md#rol) Cognitive Services User to the service principal by running:

```
    New-AzRoleAssignment -ObjectId <your-service-principal-object-id> -Scope <account-id> -RoleDefinitionName "Cognitive Services User"
```

##### Authenticating via Managed Identities

Managed identities come in two types:

- System-assigned managed identity: A managed identity is created and linked to a specific resource, such as a virtual machine that needs to access Azure AI services. When the resource is deleted, the identity is also deleted.
- User-assigned managed identity: The managed identity is created to be usable by multiple resources rather than being tied to one. It exists independently of any single resource.

You can assign each type of managed identity to a resource either during the resource creation or after it has already been created.

Next, you can grant access to Azure AI services in Azure Portal by following these steps:

1. Go to the Azure AI service resource you want to grant access to the virtual machine's managed identity.
2. In the Overview blade, select Access control (IAM).
3. Select Add, and then Add role assignment.
4. In the [Role](../otro/conceptos-tecnicos.md#rol) tab, select Cognitive Services Contributor.
5. In the Members tab, under Assign access to, select Managed identity. Choose + Select members.
6. Make sure the subscription is selected in the Subscription dropdown menu. In the Managed identity section, select Virtual machine.
7. Select the virtual machine from the list and select Choose.
8. Finally, select Review and Assign to review and then Review and Assign again to complete.

> Tip
>
> [Configuring managed identities for an Azure resource on Azure virtual machines using the Azure CLI](https://learn.microsoft.com/es-es/azure/active-directory/managed-identities-azure-resources/qs-configure-cli-windows-vm)

## Network Security Implementation

Network security is an important measure to ensure that unauthorized users cannot access the protected services. Limiting what users can see is always a good idea, as they cannot endanger what they cannot see.