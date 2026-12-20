---
title: "Implmenentando infraestructura y configuración como código"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "devops-solutions"
tags:
  - "DevOps"
  - "IaC"
  - "Azure"
description: "Requerimientos técnicos Una suscripción de Azure, para ejecutar plantillas ARM y Azure Automation. PowerShell con el módulo de Azure PowerShell (Azure PowerShell ). Azure CLI para ejecutar plantillas ARM (Azure CLI ). Teniendo todo como código La causa más común de una deriva de configuración es un cambio manual. Cuando haces cambios manuales existe siempre el riesgo que aplique diferentes ajustes a diferentes servidores o hosts. Si necesitas poner a escala y añadir otro servidor en tu entorno productivo, la oportunidad de que ese servidor tome la misma configuración como todos los existentes es muy pequeña."
---
## Technical Requirements

- An Azure subscription to run ARM templates and Azure Automation.
- [PowerShell](../../otro/conceptos-tecnicos.md#powershell) with the Azure [PowerShell](../../otro/conceptos-tecnicos.md#powershell) module ([Azure PowerShell](https://learn.microsoft.com/en-us/powershell/azure/install-azure-powershell?view=azps-11.2.0&viewFallbackFrom=azps-7.3.0)
- Azure [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) to run ARM templates ([Azure CLI](https://docs.microsoft.com/en-us/cli/azure/)

## Having Everything as Code

The most common cause of configuration drift is manual changes. When you make manual changes, there is always a risk that different adjustments are applied to different servers or hosts. If you need to scale and add another server to your production environment, the chance that this server will take the same configuration as all the existing ones is very low.

> Tip
>
> Declarative and imperative are two main approaches adopted for implementing **Infrastructure as Code ([IaC](../../otro/conceptos-tecnicos.md#infraestructura-como-codigo-iac))** and **Configuration as Code (Cac)**.

The first step to do this is specifying the desired state of the configuration and infrastructure. The desired state is then fed into the managed configuration that enforces this configuration in your infrastructure. Specifying only the desired state is called a declarative approach, which differs from an imperative approach, where you specify all the steps that need to be taken.

Some of these tools are often capable of checking the current state of your infrastructure and configuration at regular intervals and replicating your desired state if any deviation is detected. This makes the operation idempotent.

> Tip
>
> An operation is idempotent if it can be repeated one or more times, while the output is always the same.

When you adopt [IaC](../../otro/conceptos-tecnicos.md#infraestructura-como-codigo-iac) and CaC, you can go faster to recreate the full infrastructure before deploying an application, deploy an application on a new infrastructure, and then disregard the old infrastructure after switching to the new deployment. The added benefit of this approach is that you are now guaranteed that there will be no traces of any configuration or binaries from the previous deployment.

It is important to understand that this is complementary and is often used together. ARM templates can be used to create virtual machines in Azure, [PowerShell](../../otro/conceptos-tecnicos.md#powershell) DSC or Ansible can be used to configure those virtual machines.

## Working with ARM Templates

ARM templates are written in [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript)

```
        {
            "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
            "contentVersion": "1.0.0.0",
            "parameters": {
            },
            "variables": {
            },
            "resources": {
            },
            "outputs": {
            }
        }
```

The **$schema** property is required, and the version number depends on the deployment environment and the [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) editor. The **contentVersion** property specifies the version of the content.

### Parameters

The parameters section is usually near the top of the template. Before starting deployments, ARM resolves the values of the parameters. The values are referenced when the parameter is found in the template by ARM.

The use of this section is to declare one or more parameters that can be specified by the caller of the ARM template before deployment. A common reason for using the parameters section is to use the same template for test and production environments but vary the names of the resources between both.

```
        {
            "appServiceName": {
                "type": "string",
                "metadata": {
                    "description": "a free to choose text
                }
            }                
        }
```

For each parameter, a new key is specified with the name of the parameter. The value as an object has a required key, **type**. The values for **type** are: *string*, *int*, *bool*, *object*, *array*, *secureString*, and *secureObject*. The values *secureString* and *secureObject* can be used to ensure that the values at runtime of these parameters are removed from any logs and output. They are intended for keeping passwords, keys, and other secrets.

The object metadata with its key **description** is optional and can be used to add a description of the parameters for future reference.

Other properties that can be specified:

- **minValue** and **maxValue** to specify the limits on an integer value.
- **minLength** and **maxLength** to specify the limits of the length of a text.
- **defaultValue** to specify the default value that will be used if the value is not specified when the template is applied.
- **allowedValues** to specify an array of allowed values, limiting the input values.

### Parameter Files

You can make use of a [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) file that contains the parameters, specifying them as values in your script. A simple template is accompanied by more than one parameter file, for example, one for test and one for production.

```
        {
            "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentParameter s.json#",
            "contentVersion": 1.0.0.0",
            "parameters": {
                "exampleParameter": {
                    "value": "exampleValue"
                }
            }
        }
```

Each parameter file is a [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) object with the required properties **$schema** and **contentVersion**. The third property **parameters** is used to specify one or more parameters, specifying the name as the key and the object as the value.

This solution is not useful for secrets.

<!-- Imagen pendiente: Figure8.1.png -->

Keys, passwords, and other secrets should not be stored as plain text in source control in a parameter file.

```
        {
            "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentParameters.json#",
            "contentVersion": "1.0.0.0",
            "parameters": {
                "exampleSecretParameter": {
                    "reference": {
                        "keyvault": {
                            "id": "/subscriptions/.../Microsoft.KeVault/vaults/<vaultname>"
                        },
                        "secretName": "myKeyVaultSecretName"
                    }
                }
            }
        }
```

When you deploy the template, this secret is taken from the key vault and used in the deployment. This is allowed only if the user or service that initiates the deployment has the owner or contributor role in relation to the key vault, and the key vault is enabled for template deployment.

> Tip
>
> Some [role](../../otro/conceptos-tecnicos.md#rol) that includes permissions *Microsoft.KeyVault/vaults/deploy/action* can work with it. You can create custom roles that include this action.

### Variables

The variables section is used to specify one or more values that will be used throughout the template. The parameter name is *environmentName*. Variables are used to specify that they cannot be specified from outside the template but must be recognized as configurable.

```
        "Variables": {
            "appServicePlanType": "B1",
            "appServiceName": "[concat('myAppService-', parameteres('environmentName'))]
        }
```

### Functions

They are used to allow the dynamic evaluation of properties in ARM templates. They can return values as text or numeric, or as an array of objects. Some properties can be accessed using the notation *.propertyName*.

__I17N_URL_67__

This can be used to manipulate text, retrieve details about the current subscription, resource group, or tenant of Azure Active Directory (AAD), or obtain details of the resources.

The functions can also be used to retrieve keys or other secrets. Insert keys directly from the service that exposes the key for the application settings or key vault.

### Comments and Metadata

An ARM template can contain sections, comments, and metadata.

#### Comments

// is used to comment a line, /* */ is used to comment a block.

```
        {
            "appServiceName": {
                // this is a single line comment
                "type": "string",
                /*
                    This is a multi-line comment
                */
                "metadata": {
                    "description": "The name of the web app that you wish to create.",
                    "author": author Name"
                },
                "location": "[
                    parameters('location')
                ]" // defaults to resource group location
            }                
        }
```

> Tip
>
> To deploy templates with multiline text and comment, use Azure [PowerShell](../../otro/conceptos-tecnicos.md#powershell) or Azure [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos). For [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) use version 2.3.0 or later, and specify the format –handle-extended-[json](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript).

#### Metadata

The text you add to the metadata description is automatically used as a hint for that parameter. ARM ignores the metadata object, and this can be used anywhere in the template.

### Resources

Resources are the main part of the template, where all the resources to be created are specified.

```
        {
            "type": "Microsoft.Sql/servers",
            "apiVersion": "2021-02-01-preview",
            "name": "mySqlServer",
            "location": "West Europe",
            "properties": {
                "administratorLogin": "myUsername",
                "administratorLoginPassword": "myPassword",
                "version": "12.0"
            }
        }
```

- The resource type to be created or modified needs to be specified. *resourceProvider* and the name of the resource type that belongs to it.
- The version of the REST [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) to use for this resource.
- The name for the resource: each resource type has its own rules for determining a valid name.
- Requires a location, you must specify one for each resource. The location must be an Azure region.

### Dependent Resources

A special type of resource is the dependent resource. For a nested resource type, the type and name reflect this nesting.

```
        {
            "apiVersion": "2021-11-01",
            "name": "myNamespaceName/myTopicName",
            "type": "Microsoft.Servicebus/namespaces/topics",
            "dependsOn": ["Microsoft.ServiceBus/namespaces/myNamespaceName]
        }
```

The extra property, *dependsOn*, is required to specify the nested resource that can only be created after the existing containing resource. The *location* property is not necessary.

When the *dependsOn* property is used, an explicit deployment dependency between the child resource and the parent resource is automatically established. The child resource will be deployed after the parent. The *resourceID* function returns the unique identifier of the resource.

```
        {
            "type": "Microsoft.Sql/Servers",
            "apiVersion": "2020-02-02-preview",
            "name": "[parameteres('serverName')]",
            "location": "[parameters('location')]",
            "resources": [
                {
                    "type": "databases",
                    "name": "[parameters('sqlDBName')]",
                    "location": "[parameters('location')]",
                    "dependsOn": [
                        "[resourceId('Microsoft.Sql/servers', concat(parameters('serverName')))]
                    ]
                }
            ]
        }
```

> Important
>
> A circular dependency is a problem with the order of dependencies, resulting in a deployment loop that prevents the deployment from completing. ARM identifies circular dependencies during template validation.

### Nested Templates

Another special type of resource are nested templates, which can launch the deployment of another template.

```
        {
            "ype": "Microsoft.Resources/deployments",
            "apiVersion": "2021-04-01",
            "name": "linkedTemplate",
            "properties": {
                "mode": "Incremental",
                "templateLink": {
                    "uri": "https://.../myLinkedTemplate.json"
                },
                "parametersLink": {
                    "uri": "httsp://.../myParameters.json"
                }
            }
        }
```

The location of the templates and parameter files are [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) and HTTPS with a **Uniform Resource Identifier ([URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme))**, but they must be public locations. The [URI](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of the template needs to be accessible externally. To gain access during deployment, add [token](../../otro/conceptos-tecnicos.md#token) SAS to the template as an alternative, a property of the template can be specified. You cannot use both, inline parameters and a link to a parameter file.

### Outputs

The keys are returned to the caller of the template. The caller can use these values to initiate another task or script and use one or more of the created values or use them by the template.

The main use of this is to prevent hardcoding names and other dynamic values, especially IP’s in automation. The output section is a [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) object.

```
        {
            "outputName": {
                "type": "string",
                "value": "myValue"
            }
        }
```

Functions are used to retrieve values from parameters, variables, or other resources created.

```
        "outputs": {
            "SqlServerURL": {
                "type": "string",
                "value": "[reference (parameters('serverName')).fullyQualifiedDomainName]"
            }
        }
```

Result:

```
        sqlServerURL String serverName,database.windows.net
```

## Deploying ARM Templates

There are cmdlets in [PowerShell](../../otro/conceptos-tecnicos.md#powershell) and commands of Azure [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) available to apply an ARM template from the scripting environment. Azure Pipelines can be used to deploy not only code, but also ARM templates. Other alternatives are Azure portal, Azure [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos), REST [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones), and Azure [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) Shell or specifications of ARM templates.

You have the deployment mode: *Incremental* or *Complete*. In the incremental mode, all the resources specified in the template will be created in Azure or their properties will be modified if the resource already exists. In the complete mode, the resources not defined in the ARM template will be deleted.

The default mode is *Incremental*.

### PowerShell

For the local environment and to test ARM templates on a local machine, [PowerShell](../../otro/conceptos-tecnicos.md#powershell) has a quick command to apply an ARM template:

```
        New-AzResourceGroupDeployment -ResourceGroupName myResourceGrRoup -TemplateFile "c:\my\template.json" -TemplateParameterFile "c:\my\parameters.json"
```

The command will deploy and apply the parameter file in the specified resource group. This command assumes that the current session is already logged in to Azure.

- The -Mode parameter indicates whether it is *Complete* or *Incremental*.
- If you do not specify the file parameter and the template requires parameters, the cmdlet will prompt for those values on the command line.
- The options *-TemplateUri* and *-TemplateParametersUri* can be used to specify the location of the template and parameters to be retrieved from another location.

### Azure CLI

The benefit of [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) is that it is available for all platforms and runs on Windows, macOS, and Linux.

```
        az group deployment create -resource-group myResourceGroup -template-file "c:\my\template.json" -parameters "c:\my\parameters.json"
```

### Azure Pipelines

Its use is for deploying the infrastructure and configuring an application.

> Tip
>
> [Tool to test ARM templates](https://github.com/azure/arm-tkk)

The first deployment you will create is to create all the infrastructure needed for the new version of the application. The second deployment will remove those items after the code is deployed.

### ARM REST API

ARM provides a [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) REST to deploy and manage infrastructure for Azure.

```
    GET https://management.azure.com/subscriptions/{subscriptionId}/resources?api-version-2021-04-01
```

You can use ARMClient, a command-line tool to send [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) calls to the new REST [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)):

```
    armclient GET /subscriptions/{subscriptionId}/resources?api-version=2021-04-01
```

The preceding command gets a list of resources from the subscription. ARM client is not an official Microsoft tool. It is an open-source project maintained on [GitHub](../../otro/conceptos-tecnicos.md#github).

You can use the az rest command to execute these commands.

```
    az rest --method get --ur /subscriptions/{subscriptionId}/resources?api-version=2021-04-01
```

### Azure Cloud Shell

Azure [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) Shell provides a Bash and [PowerShell](../../otro/conceptos-tecnicos.md#powershell) experience to manage and deploy Azure resources.

```
    az deployment group create --resource-group testrg --name rollout01 --template-uri https://myresource/azuredeploy.json --parameters @myparameters.json
```

### Reverse Engineering a Template

Two approaches are available to generate ARM templates:

- Use **Export template**
- Use **Resource Explorer**

#### Using Export template

This will generate an ARM template of the current state of the resource group. Not all services currently support reverse engineering, if this occurs you will be notified at the top of the screen. The *Export template* option will create a reusable ARM template.

#### Using Resource Explorer

To retrieve the [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) of a resource, you can use Resource Explorer. The Resource Explorer option has two panels, one on the left where you can navigate through subscriptions, resource groups, and their resources. For each selected resource, the [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) will appear on the right. This [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) can be used in the resource array of an ARM template, except for the ID element.

> Important
>
> The output [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) and the resource template may vary.

#### Subscription-Level Templates

A template describes one or more resources that are deployed in a resource group. These are also at the subscription level.

```
        {
            "$schema": "https://schema.management.azure.com/schemas/2018-05-01/subscriptionDeploymentTemplate.json#",
            "contentVersion": "1.0.0.1",
            "parameters": {},
            "variables": {},
            "resources": [{
                "type": "Microsoft.REsources/resourceGroups",
                "apiVersion": "2021-04-01",
                "location": "West Europe",
                "name": "MyResourceGroup",
                "properties": {}
            }],
            "ouptputs": {}                
        }
```

The format for a subscription-level template is the same as for a resource group. The difference is *$schema*, which indicates the location of the schema and the resource types that are supported. It does not support the direct creation of resources and supports only the creation of resource groups, the initialization of deployments, creating and assigning Azure policies, and the creation of role assignments.

#### Azure Blueprints

They can be used to describe the state of an Azure subscription and apply what exists in a subscription. It only supports the following constructors:

- Policy assignment
- Role assignment (RBAC)
- Creation of resource groups
- Nested ARM templates at the subscription or resource group level

Differences between Blueprints and ARM templates:

- A blueprint is a resource that can be created and navigated in the portal. The authoring experience is that of the portal, not text files on a local PC.
- The relationship between the subscription and the blueprint used to create it remains, even after deployments are completed.
- It is possible to mark the assignment as locked. All resources deployed through a blueprint cannot be deleted or edited while the blueprint is applied.
- There are some constructs available in blueprints that can be used to implement controls from knowledge such as ISO, NIST, or HIPAA.

Using blueprints you can install RBAC roles, ARM templates, and Azure policies all as one and assigned for a certain scope. Removing the assignment removes or removes the resources, making this tedious, and Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) does not have tasks or automation to manage blueprints at scale.

#### Bicep

It is a **Domain-Specific Language (DSL)** that allows the declarative deployment of Azure resources.

Bicep provides all the resource types and versions of the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones). It provides a better authoring experience, supports secure types, and has a simple declarative syntax. Bicep files are idempotent, and a file represents the desired state. Use this file to repeatedly deploy your infrastructure in a consistent manner.

Bicep is an abstraction over ARM templates in [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) and supports the capabilities of [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) templates. The [CLI](__I19N_URL_45__) of Bicep converts Bicep files into ARM templates. <__I18N_URL_87__>

```
        az bicep decompile --file deployment.json
```

#### Azure Automation

It is a service in Azure to help users create, manage, deploy, and maintain their Azure resources. It allows for the formulation of workflows in the form of runbooks. It can be executed against Azure resources on behalf of the user.

#### Automation Account Resources

These resources are shared at the automation account level and can therefore be reused with multiple runbooks.

##### Run As Account

The first construct is the Run As account. This account is a service principal that will be created in AAD that the Azure subscription contains the automation account associated with. The credentials for authenticating as this service principal are securely stored with the automation account. Runbooks can now be configured to run using this account. It can be automatically created when you create the automation account.

Run As account is maintained for the current and new automation accounts. It has been replaced with managed identities. Managed identities are a recommended method of [authentication](../../otro/conceptos-tecnicos.md#autenticacion) in your runbooks and the default [authentication](../../otro/conceptos-tecnicos.md#autenticacion) for your automation account. Credentials are not saved, the managed identity is more secure and easier to use. You must change to use managed identities.

##### Schedules

A common way to automate workflows is to schedule them to run at a specific date and time or on a fixed interval. To create a new schedule, first, open the list of all schedules. A new schedule can be added. It has a name and description. The date and time can be configured along with an optional recurring interval, and if the interval is specified, a date and time of expiration.

##### Modules

Runbooks are written in [PowerShell](../../otro/conceptos-tecnicos.md#powershell) or Python. [PowerShell](../../otro/conceptos-tecnicos.md#powershell) has modules with predefined functionalities that can be used. Only the modules that need to be uploaded to the modules section can be used. Fixing the version of the module to use ensures that it remains working and does not break in case of updates.

[PowerShell](../../otro/conceptos-tecnicos.md#powershell) modules interact with Azure and are by default installed in each automation account. More modules can be added, and existing modules can be improved or removed by the administrator.

##### Variables

Some variables may come into play: the names of the resource groups, virtual machines, start and shutdown times, … Hardcoding these values within a script is not a good practice. It is possible to store variables at the automation account level, where they can be reused by each runbook executed in the account.

Access from runbook:

```
        $exampleVar = Get-AutomationVariable -NAme 'ExampleVar'
```

It can be updated:

```
        Set-AutomationVariable -name 'ExampleVar' -value 'ExampleValue'
```

It may have unexpected consequences. If a variable used in multiple runbooks is updated by one of them, this may break other runbooks.

##### Credentials

A special type of variable is the credential. Credentials contain a username and a password. They are treated as secrets. This means that they will not appear in logs and must be retrieved using a specific syntax of [PowerShell](../../otro/conceptos-tecnicos.md#powershell).

```
        $myCredential = Get-AutomationPSCredential -Name 'MyCredential'
```

The *myCredential* object can be used to retrieve both the username and the password.

##### Connections

To connect to one or more external services from a runbook. Automation accounts allow the creation of one or more connections.

> Tip
>
> It is not necessary to create connections manually as they are provided with the Run As account (Run As account).

##### Runbooks

Azure Automation supports a number of types of runbooks: [PowerShell](../../otro/conceptos-tecnicos.md#powershell), [Python](../../otro/conceptos-tecnicos.md#python) 2, and graphical. Graphical runbooks allow composing a runbook from all the uploaded, active, and existing [PowerShell](../../otro/conceptos-tecnicos.md#powershell) modules using drag and drop.

The [PowerShell](../../otro/conceptos-tecnicos.md#powershell) workflow and the graphical workflow are types available. The difference between runbooks and workflow runbooks is that the latter support parallelism. The [PowerShell](../../otro/conceptos-tecnicos.md#powershell) workflow supports the use of checkpoints.

###### Running Runbooks

- **Manually**: runbooks can be executed by opening them from the Azure portal and pressing Start. It is also available using [PowerShell](../../otro/conceptos-tecnicos.md#powershell) or Azure [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos).
- **Attached to [webhook](../../otro/conceptos-tecnicos.md#webhook)**: once the runbook has been published, one or more runbooks can be generated to execute the runbook. It can be enabled or disabled or obtained with an expiration date. They allow a new [webhook](../../otro/conceptos-tecnicos.md#webhook) to be generated for each user. In the future, access should not be agreed upon by a particular user.
- **On a schedule**: it can be attached to one or more shared schedules.

When you run a runbook from a [webhook](../../otro/conceptos-tecnicos.md#webhook) or on a schedule, the option to run it manually will be available.##### Jobs

A manual is executed, a new entry is created in the Jobs logs. It does not matter how the execution is initiated. Each entry will contain the date and time the execution was started, whether an error occurred, and a complete log of the execution.

##### Manual Gallery

Manuales are a great way to automate common tasks. There are tasks that are specific to certain customers, but there are others that are applicable to all Azure customers.

In the gallery, hundreds of manuals can be searched and explored. They can be imported directly into a manual account.

Before you run a new manual that you have created or imported, you must first publish it. You have a *Draft* and an *Published* edition. Only the *Published* version can be executed, and the *Draft* version can be modified. When the *Draft* version is ready, you can publish it, replacing the existing *Published* version with the *Draft* version.

#### PowerShell DSC

It is a concept for specifying the configuration of servers. This configuration is stored on an external server, where it can be accessed by one or more virtual machines. These virtual machines are configured to check that server at a specific interval for the latest DSC configuration and update themselves to complete with their configuration.

[PowerShell](../../otro/conceptos-tecnicos.md#powershell) DSC is an extension of the [PowerShell](../../otro/conceptos-tecnicos.md#powershell) language specification used to write the desired states of configurations. It enables the desired states on one or more nodes to be specified. A node specified with a server, or a set of servers, is to be configured. The configuration for a node is written in the form for one or more resources.

```
        configuration serverFarmConfig {
            Node FrontEndServer {
                WindowsFeature IIS {
                    Ensure = 'Present'
                    Name = 'Web-Server'
                    IncludeAllSubFeature = $true
                }
                FileLogDirectory {
                    Type = 'Directory'
                    DestinationPath = 'C:\logs'
                    Ensure = "Present"
                }
            }
        }
```

The first, of type *WindowsFeature*, with the name **Internet Information Services (IIS)**, ensures that IIS is installed along with all its sub-features. The second resource, of type *File*, ensures that the *c:\logs* directory exists. The resource types of *IIS* and *File* and some more are built within the [PowerShell](../../otro/conceptos-tecnicos.md#powershell) DSC specification.

##### Compiling and Applying PowerShell DSC

PowerShell DSC files are saved in plain text, often in *.ps1* files. They can be compiled into **Managed Object Format (MOF)** files. They can be applied to one or more servers to modify the server state to match the state described in the MOF file. This is called **push mode**.

Another way to deploy MOF files is to store them on a central server, known as a **pull server**. The pull server maintains a complete record of all configurations and node definitions with those configurations.

Once the pull server is up and running, individual servers are configured for their DSC configuration and the interval is set, and their configuration is applied. This can be done automatically, if the current state already matches the desired state, or by running commands to achieve the current state. This process can be reverted if necessary.

##### Using PowerShell DSC with Azure Automation

Azure Automation has capabilities to compile [PowerShell](../../otro/conceptos-tecnicos.md#powershell) DSC and can take on the role of a pull server for one or more virtual machines.

To start using the compilation capabilities, upload one or more configuration files to the automation account.

1. Click the left option.
2. Select **Configurations** in the top tab.
3. New configurations can be added using the **Add** button. You can select a file, and it will be added to the list. Some valid configurations in the list can be clicked and compiled on the spot.
4. The configuration can be displayed in the compiled configurations tab and can be applied to one or more virtual machines.
5. The **Nodes** tab can be used to add one or more virtual machines from a subscription to a configuration node.
6. Clicking the **Add** button will add it.
7. A virtual machine can be selected to choose the configuration to apply.
8. The local configuration managed on that machine will be configured to refresh the fixed interval configuration.
9. When the configuration is refreshed, it will be reapplied to the server.

Azure Automation enables users to manage virtual machines. When working with PaaS offerings, this cannot be done using techniques like [PowerShell](../../otro/conceptos-tecnicos.md#powershell) DSC; other techniques must be used to manage application settings.

#### Managing Application Settings

Another part of the infrastructure is the application configuration. A number of approaches for storing and loading the application configuration for an Azure [App Service](../../otro/conceptos-tecnicos.md#app-service).

- Storing the configuration in an App Settings.
- Using a combination of managed identities and key vault.
- Using the Azure App Configuration service.

The disadvantage of the first approach is that the application configuration can be read by any user who has administrative (read) access to the [App service](../../otro/conceptos-tecnicos.md#app-service) that is configured.

#### Azure App Service Settings from an ARM Template

Settings are a resource within the ARM template. This must be specified as a nested resource.

```
        {
            "name": "[concat(variables('websiteName'), '/appSettings')]",
            "type": "config",
            "apiVersion": "2021-03-01",
            "dependsOn": [
                "[concat('Microsoft.Web/sites/', variables('webSiteName'))]"
            ],
            "properties": {
                "key1": " [listKeys(parameters('storagename'), 2021-03-01').keys[0].value]",
                "key2": "value2"
            } 
        }
```

The use of the *listKeys* function is especially used in these scenarios. This allows directly copying secrets from a supported service to the application settings without storing them in an intermediate solution. For secrets that do not come from Azure sources, the template parameters must be used.

The configuration specified in the ARM template corresponds to the configuration of an appservice. It overwrites the settings in the *appsettings.json* or *appsettings.config* files. Updating the configuration automatically reloads the application.

Some user with read access to the [app service](../../otro/conceptos-tecnicos.md#app-service) can retrieve all the secrets in this way.

##### Loading Settings at Runtime from a Key Vault

The location to store the settings is in Azure Key Vault, where the application loads them at runtime.

The application first has to enable authentication via AAD. This can be done by manually registering the service principal, but this will return a user and password that must be stored somewhere. User names and passwords are secrets but are not stored in the key vault since they are needed to access. This problem can be solved with the **managed identity**.

> Important
>
> The problem of securing secrets stored but obtaining other secrets in return to access them is often referred to as the *turtles all the way down* problem.

With managed identities for Azure enabled in the [app service](../../otro/conceptos-tecnicos.md#app-service), Azure automatically generates a service principal with a username and password that are recoverable. Only at runtime, using specific code, can an application authenticate as the principal. Azure ensures that this will only work for the code you are running with the [app service](../../otro/conceptos-tecnicos.md#app-service) that manages the managed identity.

That identity has guaranteed access to the key vault. This can be done in the key vault description in an ARM template.

```
        {
            "type": "Microsoft.KeyVault/vaults",
            "name": "[parameters('keyVaultNa')]",
            "apiVersion": " 2021-11-01-preview",
            "location": "[resourceGroup().location]",
            "dependsOn": [
                "[resourceId('Microsoft.Web/sites/', parameters('appServiceName'))]"
            ],
            "properties": {
                "enabledForTemplateDeployment": false,
                "tenantId": "[subscription().tenantId]",
                "accessPolicies": [
                    {
                        "tenantId": "[subscription().tenantId]",
                        "objectId": [reference(concat(resourceId('Microsoft.web/sites', parameters('appServiceName')), '/providers/Microsoft.ManagedIdentity/Identities/default'), '2021-11-01-preview').principalId]", 
                        "permissions": { "secrets": ["get", "list"] }
                    }
                ],
                "sky": {
                    "name": "standard",
                    "family": "A"
                }
            }
        }
```

The *reference()* function is used to retrieve the information of the managed identity and uses it to create an access policy in the key vault.

With the key vault and access established, the application can retrieve the content at startup. Configuration builders can be used in the *StartUp* class.

```
        var tokenProvider = new AzureServiceTokenProvider();
        var kvClient = new KeyVaultClient((autohoritiy, resource, scope) => tokenProvider.KeyVaultTokenCallback(authoritiy, resource, scope));

        var configurationBuilder = new ConfigurationBuilder().AddAzureKeyVault($"https://{Configuration["keyVaultName"]}.vault.azure.net/", kvClient, new DefaultKeyVaultSecretManager());
        Cofniguration = configurationBuilder.Build();
```

> Trip
>
> Code examples in the nuget package *Microsoft.Configuration.ConfigurationBuilders.Azure*.

#### Azure App Configuration

Allows the central creation of key-value pairs that can be used as configuration, like a registry, but for multiple applications. The main component is the **Configuration Explorer**.

The section for keys is used to retrieve the access keys that the application can use to read the configuration. There are options to view recent changes and restore a previous version, and to import or export configurations.

After having created an App Configuration and added the keys, it can be retrieved from the application through a method of the **IConfiguration** interface.

```
        config.AddAzureAppCnfiguration(settings["ConnectionStrings: AppConfig"])
```

> Trip
>
> *Nuget Microsoft.Azure.AppConfiguratn.AspNetCore package*.

Comparing to storing settings in Azure Key Vault, AppConfiguration has two points:

- The application needs to be configured with a connection string for Azure App Configuration, stored at least in a secret in the application settings.
- App Configuration does not have as rigid access options as Key Vault. It might make sense to distribute the configuration between both, depending on the type of configuration.

#### Other Tools

Other tools available for managing infrastructure and configuration through code.

##### CloudFormation

It is a [IaC](../../otro/conceptos-tecnicos.md#infraestructura-como-codigo-iac) language for AWS cloud. Templates are written in [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) or [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language).

```
        Resources:
            HelloBucket:
            Type: AWS::S3::Bucket
            Properties:
            AccessControl: PublicRead
```

There is an available extension that allows the execution of CloudFormation in AWS from Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) to create, modify, or delete resources in AWS.

##### Chef

It is a tool for CaC, with support for describing the configuration of servers. The **Chef server** is where the server configuration is stored. The **Chef client** is an agent that runs the specified configuration on the node.

Defining the desired state for a server is done using a number of builders. The lowest level is the *recipe*, which can contain one or more resources. One or more recipes are combined into *cookbooks*, which describe the capabilities assigned to a node. Assigning one or more cookbooks to a node is done by running a list. The execution of the list contains all the cookbooks that can be applied to the node.

Interaction with *Chef server* is done using a command-line tool called *knife*.

There are parallel concepts between [PowerShell](../../otro/conceptos-tecnicos.md#powershell) DSC and Chef.

##### Puppet

It is a deployment and configuration management tool that operates using the server-client model. It is centralized in a server called **Puppet master**, which is responsible for taking everything and compiling it into an internal catalog that maintains the desired state for each managed server. On the local servers, an agent is installed that connects to the server. The managed server is called **node**.

The base building block is called **resource**, which is defined by specifying the type and a series of attributes. They are grouped into one or more *classes*.

It can be installed on Linux or Windows virtual machines in Azure. There are also preloaded images in the Azure Marketplace.

Chef, [PowerShell](../../otro/conceptos-tecnicos.md#powershell) D, and Puppet have a comparable model for describing the desired state and serve the same purpose.

##### Ansible

It is the most used configuration management tool in Linux but also supports Windows. It does not have a centralized server for all hosts, and it does not work with agents. All commands executed by Ansible are run using [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell) or other protocols [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto)(S), WinRM, or others.

Some server can initiate the deployment of a *playbook* against one or more *items* in an *inventory*. An inventory contains all the managed servers, and it can be grouped into one or more groups. Each individual server and each group is an inventory item. The state is described in playbooks, which is a series of tasks or roles that need to be executed on the target server. A role is a group of tasks, which are understood to be reusable in more than one playbook and must be sufficiently general to be used in multiple situations. Roles are idempotent. This means that the tasks in the role must ensure that the outcome of executing a playbook is the same, regardless of how many times it is executed.

Ansible scripts can be executed using command-line tools or an Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) extension that wraps this tool. Ansible Tower provides a graphical interface on top of the command-line capabilities of Ansible.

##### Terraform

It is an infrastructure management solution for multi-cloud. It is comparable to ARM templates or Bicep, the difference being that it only supports Amazon Web Services, Google [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) Platform, and other supported cloud services. It uses a custom file format to specify one or more resources to be created using one or more providers.

You can use the proprietary [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) format of Terraform called **HashiCorp Configuration Language (HCL)**.

Terraform configuration files are executed using CLIs.

<__I18N_URL_29__>