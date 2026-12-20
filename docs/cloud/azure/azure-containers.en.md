---
title: "Azure Containers Apps"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Contenedores"
  - "Docker"
description: "Azure Container Apps proporciona la flexibilidad que necesita con un servicio de contenedor sin servidor creado para aplicaciones de microservicios y sólidas funcionalidades de escalado automático sin la sobrecarga de administrar una infraestructura compleja. Exploración de Azure Container App Azure Container Apps permite ejecutar microservicios y aplicaciones en contenedor en una plataforma sin servidor que se ejecuta sobre Azure Kubernetes Service. Entre los usos comunes de Azure Container Apps se incluyen:"
---
Azure Container Apps provides the flexibility you need with a serverless container service built for microservices applications and robust auto-scaling functionality without the overhead of managing a complex infrastructure.

## Exploring Azure Container Apps

Azure Container Apps allows you to run microservices and applications in containers on a serverless platform that runs on Azure Kubernetes Service. Common uses of Azure Container Apps include:

- Deploying API endpoints.
- Hosting background processing applications.
- Controlling event-driven processing.
- Running microservices.

They can scale dynamically based on HTTP traffic, event-driven processing, CPU, or memory load.

With Azure Container Apps, you can:

- Run multiple container revisions and manage the lifecycle of container applications.
- Automatically scale applications based on any KEDA-compatible scaler.
- Enable HTTPS ingress without having to manage another Azure infrastructure.
- Split traffic between multiple versions of an application for blue-green deployments and A/B testing scenarios.
- Use internal ingress and service discovery to protect internal endpoints with integrated DNS-based service discovery.
- Create microservices with Dapr and access its extensive set of APIs.
- Run containers from any registry, public or private, including Docker Hub and Azure Container Registry (ACR).
- Use the Azure CLI, Azure Portal, or ARM templates to manage applications.
- Provide an existing virtual network when creating an environment for container applications.
- Securely manage secrets directly within an application.
- Monitor logs through Azure Log Analytics.

### Azure Container Apps Environments

Individual container applications are deployed in a single Container Apps environment, which acts as a secure boundary around groups of container applications. The instance of Container Apps in the same environment is deployed in the same virtual network and writes logs to the same Log Analytics workspace. You can provide an existing virtual network when creating an environment.

Reasons for deploying container applications in the same environment include situations where you need:

- To manage related services.
- To deploy different applications in the same virtual network.
- To instrument Dapr applications that communicate via the Dapr service invocation API.
- To have applications share the same Dapr configuration.
- To have applications share the same Log Analytics workspace.

Reasons for deploying container applications in different environments:

- To ensure that two applications never share the same process resources.
- Two Dapr applications cannot communicate through the Dapr service invocation API.

### Microservices with Azure Container Apps

Microservices architectures allow you to develop, update, control versions, and scale basic areas of functionality independently within a system. Azure Container Apps provides the foundation for implementing microservices with the following features:

- Independent scaling, version control, and updates
- Service discovery
- Native Dapr integration

### Dapr Integration

When implementing a system composed of microservices, function calls are distributed across the network. To accommodate the distributed nature of microservices, you must consider errors, retries, and timeouts. Dapr includes features such as observability, publish/subscribe, and service-to-service invocation with mutual TLS, retries, etc.

## Exploring Containers in Azure Container Apps

Manage [Kubernetes](../../otro/conceptos-tecnicos.md#kubernetes) details and container orchestration. Containers can use any runtime, programming language, or development stack of your choice.

![](https://learn.microsoft.com/es-es/training/wwl-azure/implement-azure-container-apps/media/azure-container-apps-containers.png)

Azure Container Apps supports any x86-64 (linux/amd64) Linux-based container image. There is no required base container image, and if a container becomes blocked, it restarts automatically.

### Configuration

The code below is an example of the containers matrix in the properties.template section of a container application resource template. The excerpt shows some of the configuration options available when setting up a container using Azure Resource Manager (ARM) templates. Changes in the ARM template configuration section trigger a new container application revision.

```
    "containers": [
    {
        "name": "main",
        "image": "[parameters('container_image')]",
        "env": [
        {
            "name": "HTTP_PORT",
            "value": "80"
        },
        {
            "name": "SECRET_VAL",
            "secretRef": "mysecret"
        }
        ],
        "resources": {
        "cpu": 0.5,
        "memory": "1Gi"
        },
        "volumeMounts": [
        {
            "mountPath": "/myfiles",
            "volumeName": "azure-files-volume"
        }
        ]
        "probes":[
            {
                "type":"liveness",
                "httpGet":{
                "path":"/health",
                "port":8080,
                "httpHeaders":[
                    {
                        "name":"Custom-Header",
                        "value":"liveness probe"
                    }]
                },
                "initialDelaySeconds":7,
                "periodSeconds":3
    // file is truncated for brevity
```

### Multiple Containers

You can define multiple containers in a single container application to implement the [sidecar pattern](https://learn.microsoft.com/es-es/azure/architecture/patterns/sidecar). Containers in a container application share disk and network resources and experience the same application lifecycle.

Examples:

- An agent that reads logs from the main application container in a shared volume and forwards them to a logging service.
- A background process that updates a cache used by the main application container in a shared volume.

> **NOTE: Running multiple containers in a single container application is an advanced use case. In most cases where you want to run multiple containers, such as when implementing a microservices architecture, deploy each service as a separate container application.**

### Container Logs

You can deploy images hosted in private registries by providing credentials in the Container Apps configuration.

Provide the required fields in the registry matrix of the *properties.configuration* section of the container application resource template. The *passwordSecretRef* field identifies the name of the secret in the secret name array where you have defined the password.

```
    {
    ...
    "registries": [{
        "server": "docker.io",
        "username": "my-registry-user-name",
        "passwordSecretRef": "my-password-secret-name"
    }]
    }
```

With the registry information added, the saved credentials can be used to pull a container image from the private registry when the application is deployed.

### Limitations

- **Privileged containers**: Azure Container Apps cannot run privileged containers. If the program attempts to run a process that requires root access, the application inside the container experiences a runtime error.
- **Operating system**: Linux-based container images are required (`linux/amd64`).

## Implementing Authentication and Authorization in Azure Container Apps

Provides built-in [authentication](../../otro/conceptos-tecnicos.md#autenticacion) and authorization features to protect the container application with minimal code. It saves time and effort by providing [authentication](../../otro/conceptos-tecnicos.md#autenticacion) with federated identity providers.

- Provides access to various integrated [authentication](../../otro/conceptos-tecnicos.md#autenticacion) providers.
- The integrated [authentication](../../otro/conceptos-tecnicos.md#autenticacion) features do not require language, SDK, security experience, or any code to write.

Only use with HTTPS. The attribute `allowInsecure` must be disabled in the container application's ingress configuration. You can configure [authentication](../../otro/conceptos-tecnicos.md#autenticacion) with or without restricting access to content.

- Use the *Restrict access* option in **Require [authentication](../../otro/conceptos-tecnicos.md#autenticacion)** to allow only authenticated users.
- Use the *Restrict access* value in **Allow unauthenticated access** to perform [authentication](../../otro/conceptos-tecnicos.md#autenticacion) without restricting access.

### Identity Providers

| Provider | Login Endpoint | Procedure Guide |
| --- | --- | --- |
| Microsoft Identity Platform | `/.auth/login/aad` | [Microsoft Identity Platform](https://learn.microsoft.com/es-es/azure/container-apps/authentication-azure-active-directory) |
| Facebook | `/.auth/login/facebook` | [Facebook](https://learn.microsoft.com/es-es/azure/container-apps/authentication-facebook) |
| [GitHub](../../otro/conceptos-tecnicos.md#github) | `/.auth/login/github` | [GitHub](https://learn.microsoft.com/es-es/azure/container-apps/authentication-github) |
| Google | `/.auth/login/google` | [Google](https://learn.microsoft.com/es-es/azure/container-apps/authentication-google) |
| Twitter | `/.auth/login/twitter` | [Twitter](https://learn.microsoft.com/es-es/azure/container-apps/authentication-twitter) |
| New [OpenID Connect](../../otro/conceptos-tecnicos.md#openid-connect) provider | `/.auth/login/<providername>` | [OpenID Connect](https://learn.microsoft.com/es-es/azure/container-apps/authentication-openid) |

The login endpoint is available for user [authentication](../../otro/conceptos-tecnicos.md#autenticacion) and for validating [authentication](../../otro/conceptos-tecnicos.md#autenticacion) provider tokens.

### Feature Architecture

The [authentication](../../otro/conceptos-tecnicos.md#autenticacion) and authorization middleware is a feature that runs as a [container](../../otro/conceptos-tecnicos.md#container-contenedor) sidecar in each application replica. Each incoming [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) request passes through the security layer before the application handles it.

![](https://learn.microsoft.com/es-es/training/wwl-azure/implement-azure-container-apps/media/container-apps-authorization-architecture.png)

The [middleware](../../otro/conceptos-tecnicos.md#middleware) controls:

- Authenticates users and clients with the specified identity providers.
- Manages authenticated sessions.
- Inserts identity information into [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) request headers.

The [authentication](../../otro/conceptos-tecnicos.md#autenticacion) and authorization module runs in an independent [container](../../otro/conceptos-tecnicos.md#container-contenedor) isolated from the application code. The relevant information needed by the application is provided in request headers.

### Authentication Flow

The flow is the same for all providers, but varies depending on whether you want to log in using the provider's SDK:

- **Without the provider's SDK**: the application delegates federated login to Container Apps.
- **With the provider's SDK**: the application manually initiates the user's login with the provider and then sends the [token](../../otro/conceptos-tecnicos.md#token) of [authentication](../../otro/conceptos-tecnicos.md#autenticacion) to Container Apps for validation.

## Managing Revisions and Secrets in Azure Container Apps

Implements container application version control through the creation of revisions. A revision is an immutable snapshot of a container application version. Changes in a container application are divided into two categories:

- Revision scope: triggers a new revision when the application is deployed.
- Application scope: any changes to the parameters in the [*properties.configuration*](https://learn.microsoft.com/es-es/azure/container-apps/azure-resource-manager-api-spec?tabs=arm-template#propertiesconfiguration) section.

You can control which revisions are active and the external traffic directed to each active revision. Revision names are used to identify a revision and appear in the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the revision.

Container Apps creates a unique revision name with a suffix consisting of a random alphanumeric string. For example, for a container application named *album-[api](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)*, if the revision suffix name is set to *1st-revision*, a revision named *album-[api](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)–1st-revision* is created. You can set the revision suffix in the ARM template using the commands `az containerapp create` and `az containerapp update`.

### Updating the Container Application

With the command `az containerapp update`, you can modify environment variables, process resources, scaling parameters, and deploy another image.

```
    az containerapp update \
    --name <APPLICATION_NAME> \
    --resource-group <RESOURCE_GROUP_NAME> \
    --image <IMAGE_NAME>
```

To list all revisions, use the command `az containerapp revision list`.

```
    az containerapp revision list \
    --name <APPLICATION_NAME> \
    --resource-group <RESOURCE_GROUP_NAME> \
    -o table
```### Secret Management in Azure Container Apps

Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Apps allows your application to securely store confidential configuration values. If secrets are defined at the application level, the protected values will be available to containerized applications. You can reference protected values within scaling rules.

- Secrets are limited to an application, outside of any specific application revision.
- Adding, removing, or changing secrets does not generate new revisions.
- Each application revision can reference one or more secrets.
- Multiple revisions can reference the same secrets.

When a secret is updated or deleted, it does not automatically affect existing application revisions. You can respond to changes in the following ways:

- Deploying a new revision.
- Restarting an existing revision.

Before deleting a secret, deploy a new revision that no longer references the previous secret. Subsequently, disable all revisions that reference the same secret.

> **NOTE: [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Apps does not support integration with Azure Key Vault. However, you can enable the managed identity on the container application and use the Key Vault SDK in the application to access secrets.**

### Secret Definition

When you create a [container](../../otro/conceptos-tecnicos.md#container-contenedor) application, secrets are defined via the parameter `--secrets`.

- The parameter accepts a space-delimited set of name-value pairs.
- Each pair is delimited by the equals sign `(=)`.

Declare a connection string for a Queue Storage account in the parameter `--secrets`. The value of queue-connection-string comes from an [environment variable](../../otro/conceptos-tecnicos.md#variable-de-entorno) named `$CONNECTION_STRING`.

```
    az containerapp create \
    --resource-group "my-resource-group" \
    --name queuereader \
    --environment "my-environment-name" \
    --image demos/queuereader:v1 \
    --secrets "queue-connection-string=$CONNECTION_STRING"
```

Once secrets are declared at the application level, you can reference them in environment variables when creating a revision in the [container](../../otro/conceptos-tecnicos.md#container-contenedor) application. When an [environment variable](../../otro/conceptos-tecnicos.md#variable-de-entorno) references a secret, its value is populated with the value defined in the secret. To reference a secret in an [Azure CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) environment variable, set its value to `secretref:`, followed by the name of the secret.

```
    az containerapp create \
    --resource-group "my-resource-group" \
    --name myQueueApp \
    --environment "my-environment-name" \
    --image demos/myQueueApp:v1 \
    --secrets "queue-connection-string=$CONNECTIONSTRING" \
    --env-vars "QueueName=myqueue" "ConnectionString=secretref:queue-connection-string"
```

### Exploring Dapr Integration with Azure Container Apps

Distributed Application Runtime ([Dapr](../../otro/conceptos-tecnicos.md#dapr)) is a set of features that can be adopted incrementally, simplifying the creation of microservice-based distributed applications. It provides functionalities to enable application communication via messaging through pub/sub or configurable and secure service-to-service calls.

It is an open-source project of the **[Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) Native Computing Foundation (CNCF)**. The foundation is part of the Linux Foundation and provides support, monitoring, and guidance for rapidly growing native cloud projects. As an alternative, the [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Apps platform offers the following:

- Provides a managed and compatible [Dapr](../../otro/conceptos-tecnicos.md#dapr) integration.
- Handles [Dapr](../../otro/conceptos-tecnicos.md#dapr) version updates seamlessly.
- Exposes a simplified [Dapr](../../otro/conceptos-tecnicos.md#dapr) interaction model to increase developer productivity.

### Dapr API

![](https://learn.microsoft.com/es-es/training/wwl-azure/implement-azure-container-apps/media/azure-container-apps-distributed-application-runtime-building-blocks.png)

| [Dapr](../../otro/conceptos-tecnicos.md#dapr) [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) | Description |
| --- | --- |
| [Service-to-service invocation](https://docs.dapr.io/developing-applications/building-blocks/service-invocation/service-invocation-overview/) | Discover services and make reliable and direct service-to-service calls with [authentication](../../otro/conceptos-tecnicos.md#autenticacion) and automatic mTLS encryption. |
| [State management](https://docs.dapr.io/developing-applications/building-blocks/state-management/state-management-overview/) | Provides state management functionalities for transactions and CRUD operations. |
| [Pub/Sub](https://docs.dapr.io/developing-applications/building-blocks/pubsub/pubsub-overview) | Enables [container](../../otro/conceptos-tecnicos.md#container-contenedor) applications as publishers and subscribers to communicate with each other through an intermediary message agent. |
| [Bindings](https://docs.dapr.io/developing-applications/building-blocks/bindings/bindings-overview/) | Trigger applications based on events. |
| [Actors](https://docs.dapr.io/developing-applications/building-blocks/actors/actors-overview/) | Are message-oriented, single-threaded work units designed for rapid scaling. Especially in situations of intensive burst workloads. |
| [Observability](https://learn.microsoft.com/es-es/azure/container-apps/observability) | Send tracing information to an [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) backend. |
| [Secrets](https://docs.dapr.io/developing-applications/building-blocks/secrets/secrets-overview/) | Access secrets from application code or reference secure values in [Dapr](../../otro/conceptos-tecnicos.md#dapr) components. |

### Core Concepts of Dapr

The following example is based on a [pub/sub](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) API and is used to illustrate the basic concepts related to [Dapr](../../otro/conceptos-tecnicos.md#dapr) in Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Apps.

![](https://learn.microsoft.com/es-es/training/wwl-azure/implement-azure-container-apps/media/distributed-application-runtime-container-apps.png)

| Label | Dapr [Configuration](../../otro/conceptos-tecnicos.md#dapr) | Description |
| --- | --- | --- |
| 1 | [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Apps with [Dapr](../../otro/conceptos-tecnicos.md#dapr) enabled | Enabled at the [container](../../otro/conceptos-tecnicos.md#container-contenedor) application level by setting a set of arguments. These values apply to all revisions of a specific [container](../../otro/conceptos-tecnicos.md#container-contenedor) application when running in multi-revision mode. |
| 2 | [Dapr](../../otro/conceptos-tecnicos.md#dapr) | Fully managed [Dapr](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) APIs are exposed to each [container](../../otro/conceptos-tecnicos.md#container-contenedor) application via a [Dapr](../../otro/conceptos-tecnicos.md#dapr) sidecar. [Dapr](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) APIs can be invoked from the [container](../../otro/conceptos-tecnicos.md#container-contenedor) application via [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) or gRPC. The [Dapr](../../otro/conceptos-tecnicos.md#dapr) sidecar runs on port [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) 3500 and gRPC port 50001. |
| 3 | [Dapr](../../otro/conceptos-tecnicos.md#dapr) component configuration | Uses a modular design in which functionality is delivered as a component. Each can be shared among multiple [container](../../otro/conceptos-tecnicos.md#container-contenedor) applications. The [Dapr](../../otro/conceptos-tecnicos.md#dapr) application identifiers provided in the scope matrix dictate which [container](../../otro/conceptos-tecnicos.md#container-contenedor) applications enabled for [Dapr](../../otro/conceptos-tecnicos.md#dapr) load a specific component at runtime. |

### Enabling Dapr

You can configure [Dapr](../../otro/conceptos-tecnicos.md#dapr) via several arguments and context-based notations at runtime. Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Apps provides three channels for configuring it:

- [Container Apps](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) CLI.
- [Infrastructure as Code (IaC)](../../otro/conceptos-tecnicos.md#infraestructura-como-codigo-iac) templates, such as Bicep or Azure Resource Manager (ARM) templates.
- Azure Portal.

### Dapr Components and Scopes

[Dapr](../../otro/conceptos-tecnicos.md#dapr) uses a modular design in which functionality is delivered as a component. Using components is optional and is determined solely by the application's needs.

[Dapr](../../otro/conceptos-tecnicos.md#dapr) components are environment-level resources that do the following:

- Can provide a pluggable abstraction model to connect to compatible external services.
- Can be shared among [container](../../otro/conceptos-tecnicos.md#container-contenedor) applications or limited to specific [container](../../otro/conceptos-tecnicos.md#container-contenedor) applications.
- Can use [Dapr](../../otro/conceptos-tecnicos.md#dapr) secrets to securely retrieve configuration metadata.

All [container](../../otro/conceptos-tecnicos.md#container-contenedor) applications enabled for [Dapr](../../otro/conceptos-tecnicos.md#dapr) within the same environment load the complete set of implemented components. You must use application scopes to ensure that components are loaded at runtime.