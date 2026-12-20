---
title: "App Configuration"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Configuracion"
description: "Azure App Configuration proporciona un servicio para administrar la configuración de la aplicación y las marcas de características de forma centralizada. Exploración del servicio Azure App Configuration Use App Configuration para almacenar toda la configuración de la aplicación y proteger sus accesos en un solo lugar. Ventajas: Un servicio totalmente administrado que puede configurar en cuestión de minutos. Representaciones y asignaciones de claves flexibles. Etiquetado con etiquetas. Reproducción de la configuración en un momento dado. Interfaz de usuario dedicada para la administración de marcas de características. Comparación de dos conjuntos de configuraciones en dimensiones definidas de forma personalizada. Seguridad mejorada mediante las identidades administradas de Azure. Cifrado de información confidencial en reposo y en tránsito. Integración nativa con plataformas conocidas. App Configuration complementa Azure Key Vault, que se usa para almacenar secretos de aplicación."
---
Azure App Configuration provides a service for centrally managing application configuration and feature flags.

## Exploring Azure App Configuration Service

Use App Configuration to store all of your application configuration and protect access to it in one place.

Advantages:

- A fully managed service that can be configured in minutes.
- Flexible key and value representations and mappings.
- Tagging with tags.
- Configuration playback at a specific moment.
- Dedicated user interface for managing feature flags.
- Comparison of two configuration sets across custom-defined dimensions.
- Enhanced security through Azure managed identities.
- [Encryption](../../../otro/conceptos-tecnicos.md#firewall) of confidential information at rest and in transit.
- Native integration with known platforms.

**App Configuration complements [Azure Key Vault](azure-keyvault.md), which is used for storing application secrets.**

Implementations:

- Centralized management and hierarchical distribution of configuration data for different environments and geographic regions.
- Dynamic configuration changes without needing to redeploy or restart an application.
- Real-time control of feature availability.

### Using AppConfiguration

| Programming Language and Platform | Connection |
| --- | --- |
| .NET Core and ASP.NET Core | [Provider](https://learn.microsoft.com/es-es/dotnet/api/Microsoft.Extensions.Configuration.AzureAppConfiguration) for AppConfiguration for .NET Core |
| .NET [Framework](../../otro/conceptos-tecnicos.md#framework) and ASP.NET | [Generator](https://github.com/aspnet/MicrosoftConfigurationBuilders/blob/main/README.md#azureappconfigurationbuilder) for AppConfiguration for .NET Core |
| Java Spring | [Client](https://microsoft.github.io/spring-cloud-azure/docs/azure-app-configuration/2.9.0/reference/html/index.html) for App Configuration for Spring [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) |
| [JavaScript](../../otro/conceptos-tecnicos.md#javascript)/Node.js | [Client](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/appconfiguration/app-configuration) for App Configuration for [JavaScript](../../otro/conceptos-tecnicos.md#javascript) |
| [Python](../../otro/conceptos-tecnicos.md#python) | [Client](https://github.com/Azure/azure-sdk-for-python/tree/main/sdk/appconfiguration/azure-appconfiguration) for App Configuration for [Python](../../otro/conceptos-tecnicos.md#python) |
| Others | [REST API](https://learn.microsoft.com/es-es/rest/api/appconfiguration/) for App Configuration |

## Creating Key-Value Pairs

Azure App Configuration stores configuration data as key-value pairs.

### Keys

Keys serve as the names of key-value pairs and are used to store and retrieve the corresponding values. It is common practice to organize keys in a hierarchical namespace using a delimiter such as / or :.

Keys stored in App Configuration are case-sensitive and are Unicode strings, except for the reserved characters (`*`, `,`, and `\`). If you need to use a reserved character, you must specify an escape character with `\{Reserved Character}`.

There is a combined size limit of ten thousand characters for a key-value pair.

### Designing Key Namespace

There are two general approaches regarding the naming of keys used in configuration data: flat or hierarchical. Hierarchical naming offers several advantages:

- It is easier to read. Instead of a long sequence of characters, the delimiter of a hierarchical key name functions like the spaces in a phrase.
- It is easier to manage. A hierarchical key name represents logical groups of configuration data.
- It is easier to use. It is easier to write a [query](../../otro/conceptos-tecnicos.md#query-consulta) whose patterns match the keys of a hierarchical structure and that retrieves only a portion of the configuration data.

The following examples show how you can structure key names in a hierarchy:

- According to the services of the components.

  ```
    AppName:Service1:ApiEndpoint
    AppName:Service2:ApiEndpoint
  ```
- According to the deployment regions.

  ```
    AppName:Region1:DbEndpoint
    AppName:Region2:DbEndpoint
  ```

### Tag Keys

App Configuration key values can have a tag attribute. Tags are used to differentiate key values with the same key. By default, the tag of a key value is empty or null.

Tags provide a convenient way to create variations of a key. A common use of tags is to specify multiple environments for the same key:

```
    Key = AppName:DbEndpoint & Label = Test
    Key = AppName:DbEndpoint & Label = Staging
    Key = AppName:DbEndpoint & Label = Production
```

### Versioned Key Values

App Configuration does not automatically create versioned key values as they are modified. Use tags as a way to create multiple versions of a key value. For example, you can write an application version number or a [Git](../../otro/conceptos-tecnicos.md#git) commit identifier in the tags to identify key values associated with a particular software build.

### Query Key Values

Each key value is identified by its key plus a tag that can be null. If you want to query the values of keys in an App Configuration store, specify a pattern. The App Configuration store returns all key values that match the pattern, along with their values and corresponding attributes.

### Values

The values assigned to keys are also Unicode strings. There is an optional user-defined content type associated with each value. Use this attribute to store information.

The configuration data found in an App Configuration store, which includes all keys and values, is encrypted both at rest and in transit. App Configuration is not a replacement solution for Azure Key Vault. Do not store application secrets in it.

## Managing Application Features

Feature management is a modern software development practice that separates the release of features from the code deployment and allows for quick changes related to the availability of features on demand. It uses a technique called feature flags (also known as feature toggling or feature modifiers, among others) to dynamically manage the lifecycle of a feature.

### Basic Concepts

- **Feature Flag**: A feature flag is a variable with a binary state of on or off. A feature flag also has an associated code block. The state of the feature flag is triggered whether the code block is executed or not.
- **Feature Manager**: A feature manager is an application package that controls the lifecycle of all feature flags in an application. Typically, the feature manager provides additional functionality, such as caching feature flags and updating their states.
- **Filter**: A filter is a rule for evaluating the state of a feature flag. A group of users, a browser or device type, a geographic location, and a time period are all examples of what a filter can represent.

An effective implementation of feature management consists of at least two components that work together:

- An application that uses feature flags.
- A separate repository that stores the feature flags and their current states.

### Using Feature Flags in Code

The basic pattern for implementing feature flags in an application is simple. You can consider a feature flag as a boolean state variable used with an if conditional statement in your code:

```
    if (featureFlag) {
       // Run the following code
    }
```

If featureFlag is set to True, the code block is executed; otherwise, it is skipped. You can set the value of featureFlag statically, as shown in the following code example:

```
    bool featureFlag = true;
```

You can also evaluate the state of the flag based on certain rules:

```
    bool featureFlag = isBetaUser();
```

A slightly more complex feature flag pattern includes an else statement:

```
    if (featureFlag) {
        // This following code will run if the featureFlag value is true
    } else {
        // This following code will run if the featureFlag value is false
    }
```

### Declaring a Feature Flag

Each feature flag has two parts: a name and a list of one or more filters used to evaluate whether the feature state is active. A filter defines a use case in which a feature should be activated.

When a feature flag has multiple filters, the list of filters is processed in order until one of the filters determines that the feature should be enabled. At that point, the feature flag is active, and the results of the remaining filters are skipped. If no filter indicates that the feature should be enabled, the feature flag is disabled.

The feature manager supports appsettings.[json](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) as a source of configuration for feature flags. The following example shows how to set feature flags in a [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) file:

```
    "FeatureManagement": {
        "FeatureA": true, // Feature flag set to on
        "FeatureB": false, // Feature flag set to off
        "FeatureC": {
            "EnabledFor": [
                {
                    "Name": "Percentage",
                    "Parameters": {
                        "Value": 50
                    }
                }
            ]
        }
    }
```

### Feature Flag Repository

To use feature flags effectively, you must externalize all feature flags used in an application. This approach allows you to change the states of feature flags without modifying and redeploying the application itself.

Azure App Configuration is designed to be a centralized repository for feature flags. You can use it to define different types of feature flags and manipulate their states quickly and confidently. Then, you can use the App Configuration libraries with various programming language frameworks to easily access these feature flags from your application.

## Protecting Application Configuration Data

### Encrypting Configuration Data Using Customer-Managed Keys

Azure App Configuration encrypts confidential information at rest using a 256-bit AES encryption key provided by Microsoft. Each App Configuration instance has its own encryption key that is managed by the service and used to encrypt confidential information. Confidential information includes the values found in key-value pairs. When customer-managed keys are enabled, App Configuration uses a managed identity assigned to the App Configuration instance to authenticate with [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID. The managed identity then calls Azure Key Vault and encapsulates the encryption key of the App Configuration instance. The encapsulated encryption key is stored, and the decrypted encryption key is cached in App Configuration for one hour. App Configuration updates the decrypted version of the encryption key of the App Configuration instance every hour. This ensures availability under normal operating conditions.

#### Enabling the Customer-Managed Key Feature

The following components are required to enable the customer-managed key feature correctly in Azure App Configuration:

- Standard-tier Azure App Configuration instance.
- Azure Key Vault with the purge protection and soft delete features enabled.
- An RSA or RSA-HSM key within Key Vault: the key must not have expired, must be enabled, and must have the encapsulate and decapsulate functionalities enabled.

Once these resources are configured, there are two steps remaining to allow Azure App Configuration to use the Key Vault key:

- Assign a managed identity to the Azure App Configuration instance.
- Grant the permissions `GET`, `WRAP`, and `UNWRAP` in the target Key Vault access policy.

### Using Private Endpoints for Azure App Configuration

The private endpoint uses an IP address from the virtual network address space for the App Configuration store. The network traffic between virtual network clients and the App Configuration account traverses the virtual network using a private link in the Microsoft backbone network, eliminating exposure to the public Internet.

- Protect application configuration details by configuring the [firewall](../../otro/conceptos-tecnicos.md#firewall) to block all connections to App Configuration at the public endpoint.
- Increase the security of the virtual network, ensuring that data does not escape from it.
- Connect securely to the App Configuration store from local networks connected to the virtual network via [VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual) or [ExpressRoute](../../otro/conceptos-tecnicos.md#expressroute) with private peering.

#### Managed Identities

A [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID managed identity allows Azure App Configuration to easily access other resources protected by [Microsoft Entra](__I1
</think>

### Using Private Endpoints for Azure App Configuration

The private endpoint uses an IP address from the virtual network address space for the App Configuration store. The network traffic between virtual network clients and the App Configuration account traverses the virtual network using a private link in the Microsoft backbone network, eliminating exposure to the public Internet.

- Protect application configuration details by configuring the [firewall](../../otro/conceptos-tecnicos.md#firewall) to block all connections to App Configuration at the public endpoint.
- Increase the security of the virtual network, ensuring that data does not escape from it.
- Connect securely to the App Configuration store from local networks connected to the virtual network via [VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual) or [ExpressRoute](../../otro/conceptos-tecnicos.md#expressroute) with private peering.

#### Managed Identities

A [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID managed identity allows Azure App Configuration to easily access other resources protected by [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) ID, such as Azure Key Vault. The Azure platform manages the identity. There is no need to provision or rotate any secrets.

An application can have two types of identities:

- A system-assigned identity is associated with the configuration store. It is deleted if the configuration store is deleted. A configuration store can only have one system-assigned identity.
- A user-assigned identity is an independent Azure resource that can be assigned to the configuration store. A configuration store can have multiple user-assigned identities.

#### Adding a System-Assigned Identity

To configure a managed identity using the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of Azure, use the command `az appconfig identity assign` on an existing configuration store.

```
    az appconfig identity assign \ 
        --name myTestAppConfigStore \ 
        --resource-group myResourceGroup
```

#### Adding a User-Assigned Identity

Creating an App Configuration store with a user-assigned identity requires creating the identity and then assigning its resource identifier to the store.

Create an identity using the command `az identity create`:

```
    az identity create --resource-group myResourceGroup --name myUserAssignedIdentity
```

Assign the new user-assigned identity to the configuration store `myTestAppConfigStore`:

```
    az appconfig identity assign --name myTestAppConfigStore \ 
        --resource-group myResourceGroup \ 
        --identities /subscriptions/[subscription id]/resourcegroups/myResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myUserAssignedIdentity
```