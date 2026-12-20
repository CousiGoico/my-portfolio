---
title: "Adminsitración de imágenes de contenedor en Azure Container Registry"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Contenedores"
  - "Docker"
description: "Azure Container Registry (ACR) es un servicio de registro de Docker administrado y privado que se basa en Dcoker Registry 2.0 de código abierto. Cree y mantenga los registros de Azure Container para almacenar y adminsitrar las imágenes privad del contenedor Docker. Información sobre Azure Container Registry El servicio Azure Contianer Registry (ACR) dispone de canalizaciones de implementación y desarrollo de contenedores, y Auzre Container Reigstry Task para compilar imágenes de contenedor en Azure. Puedes compilar a petición o automatizar las compilaciones con desencadenadores como las ocnfirmaciones del código funete y las actualizaciones del a imagen de base."
---
Azure [Container Registry](../../otro/conceptos-tecnicos.md#container-registry) (ACR) is a managed and private Docker registry service based on the open source Docker Registry 2.0. Create and maintain Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) registries to store and administer private [container](../../otro/conceptos-tecnicos.md#container-contenedor) [Docker](../../otro/conceptos-tecnicos.md#docker) images.

## Azure Container Registry Information

The Azure Container Registry (ACR) service provides container deployment and development pipelines, and Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Registry Task to build [container](../../otro/conceptos-tecnicos.md#container-contenedor) images in Azure. You can build on demand or automate builds with triggers such as code commit and base image updates.

### Use Case

Pull images from a container registry to multiple deployment targets:

- **Scalable orchestration systems** that manage applications in containers across host clusters, including [Kubernetes](../../otro/conceptos-tecnicos.md#kubernetes), DC/OS and [Docker](../../otro/conceptos-tecnicos.md#docker) Swarm.
- **Azure services** that support the creation and execution of applications at scale, including Azure [Kubernetes](../../otro/conceptos-tecnicos.md#kubernetes) Service (AKS), [App Service](../../otro/conceptos-tecnicos.md#app-service), Batch, Service Fabric and others.

Developers can also push to a container registry as part of a [container](../../otro/conceptos-tecnicos.md#container-contenedor) development workflow.

Configure ACR Tasks to automatically recompile application images when their base images are updated or automate image builds when the team commits code to a [GIT](../../otro/conceptos-tecnicos.md#git) repository. Create multi-step tasks to automate the build, test, and deployment of multiple [container](../../otro/conceptos-tecnicos.md#container-contenedor) images in parallel in the cloud.

### Azure Container Registry Service Levels

It is available in several levels:

| Level | Description |
| --- | --- |
| Basic | Optimized for cost, allowing developers to learn. Basic registries have the same scheduling features as Standard and Premium. Included storage and image performance are more suitable for low usage scenarios. |
| Standard | Basic level but with more storage and higher image performance. Standard registries should meet the needs of most production scenarios. |
| Premium | Provide the highest included storage, higher performance and simultaneous operations, allowing you to work with high volume scenarios. They also add features such as geographic replication to manage across regions, content trust for image signing, a private link with private endpoints to restrict access to the registry. |

### Supported Images and Artifacts

Images are grouped in a repository, and each is a read-only snapshot of a [container](../../otro/conceptos-tecnicos.md#container-contenedor) compatible with [Docker](../../otro/conceptos-tecnicos.md#docker). Azure [container](../../otro/conceptos-tecnicos.md#container-contenedor) registries can include Windows and Linux images. Images also store related content formats, such as *Helm charts* and images created for the *Open [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Initiative (OCI)* format specification.

### Automated Image Builds

Use [Azure Container Registry Tasks (ACR Tasks)](https://learn.microsoft.com/es-es/azure/container-registry/container-registry-tasks-overview) to simplify the creation, testing, pushing of changes, and deployment of images in Azure. Configure build tasks to automate the [container](../../otro/conceptos-tecnicos.md#container-contenedor) operating system and application review pipeline, and automatically build images when the team commits code to source control.

## Exploring Storage Features

Advanced features of Azure [Container Registry](../../otro/conceptos-tecnicos.md#container-registry):

- **At-rest encryption**: Azure automatically encrypts an image before storing it and decrypts it on the fly when the image is pulled.
- **Regional storage**: Data is stored in the region where the registry is created. In almost all regions, data can also be stored in a paired region within the same geography.
- **Zone redundancy**: A Premium-level feature that uses availability zones to replicate the registry across three independent zones in each enabled region.
- **Scalable storage**: Allows you to create as many repositories, images, layers, or tags as needed, up to the storage limit of the registry.

> **INFO** High numbers of tags and repositories can affect registry performance.

## Container Build and Management with Tasks

ACR Tasks is a set of features that provides the creation of [container](../../otro/conceptos-tecnicos.md#container-contenedor) images for Linux, Windows, and ARM, and can automate the application of operating system and framework reviews for [Docker](../../otro/conceptos-tecnicos.md#docker) containers. It also allows automated builds triggered by code source updates, [container](../../otro/conceptos-tecnicos.md#container-contenedor) base image updates, or timers.

### Task Scenarios

- **Quick task**: Build and push a single [container](../../otro/conceptos-tecnicos.md#container-contenedor) image to a [container](../../otro/conceptos-tecnicos.md#container-contenedor) registry on demand, without needing to install [Docker](../../otro/conceptos-tecnicos.md#docker) locally. Consider that `docker build` is `docker push` in the cloud.
- **Automatically triggered tasks**: Enable one or more triggers to build an image

  - Trigger on code source update.
  - Trigger on base image update.
  - Trigger according to a schedule.
- **Multi-step task**: Expand the functionality of insertion and compilation of a single image with workflows based on multiple containers and multiple steps.

> **INFO** Each ACR task has a source code context associated (the location of a set of source code files used to build a container image or another artifact). Examples of contexts include a [GIT](../../otro/conceptos-tecnicos.md#git) repository or a local file system.

### Quick Task

Before committing the first line of code, the quick task feature can provide an integrated development experience by downloading [container](../../otro/conceptos-tecnicos.md#container-contenedor) image builds. It allows you to check your automated build definitions and detect potential issues before committing the code.

Using the known format `docker build`, the command `az acr build` takes a context, sends it to ACR Tasks, and pushes the compiled image to its registry upon completion.

### Trigger on Base Image Update

You can configure an ACR Tasks instance to track a dependency of a base image when building an application image. When the base image is pushed to the registry, or a base image is updated in a repository, ACR Tasks can automatically build any application image based on it.

### Scheduling a Task

You can schedule a task by setting one or more timer triggers when creating or updating the task. Scheduling a task is useful for running container workloads according to a defined schedule or for running maintenance and testing operations on periodically pushed images in the registry.

### Multi-Step Tasks

Multi-step tasks, defined in a [YAML file](https://learn.microsoft.com/es-es/azure/container-registry/container-registry-tasks-reference-yaml)
specify individual build and push operations for [container](../../otro/conceptos-tecnicos.md#container-contenedor) images or other artifacts. They can also define the execution of one or more containers, where each step uses the [container](../../otro/conceptos-tecnicos.md#container-contenedor) as its execution environment. Example:

1. Create an application image.
2. Run the web application container.
3. Create a web application test image.
4. Run the [container](../../otro/conceptos-tecnicos.md#container-contenedor) for web application testing, which performs tests on the [container](../../otro/conceptos-tecnicos.md#container-contenedor) of running applications.
5. If the tests pass, build a Helm chart package.
6. Perform an action `helm upgrade` with the new Helm chart package.

### Image Platforms

Specify the label `--platform` to build images for other architectures. Specify the operating system, a supported architecture in architecture format. For ARM architectures, optionally specify a variant in operating system, architecture, or variant format.

| OS | Architecture |
| --- | --- |
| Linux | AMD64/ARM//ARM64/386 |
| Windows | AMD64 |

## Exploring the Elements of a Dockerfile

A Dockerfile is a script that contains a series of instructions used to build a [Docker](../../otro/conceptos-tecnicos.md#docker) image. They usually contain the following information:

- The base or primary image we use to create the new image.
- Commands to update the base operating system and install other software.
- Build artifacts to include, such as a developed application.
- Services to expose, such as network and storage configuration.
- The command that will be executed when the [container](../../otro/conceptos-tecnicos.md#container-contenedor) starts.

### Creating a Dockerfile

The first step to create a Dockerfile is to choose a base image that serves as the foundation for the application.

```
    # Use the .NET 6 runtime as a base image
    FROM mcr.microsoft.com/dotnet/runtime:6.0

    # Set the working directory to /app
    WORKDIR /app

    # Copy the contents of the published app to the container's /app directory
    COPY bin/Release/net6.0/publish/ .

    # Expose port 80 to the outside world
    EXPOSE 80

    # Set the command to run when the container starts
    CMD ["dotnet", "MyApp.dll"]
```

- `FROM mcr.microsoft.com/dotnet/runtime:6.0`: this command sets the base image to the .NET 6 runtime environment, which is needed to run .NET 6 applications.
- `WORKIR /app`: sets the working directory to `/app`, where the application files are copied.
- `COPY bin/Release/net6.0/publish/ .`: copies the contents of the published application into the directory `/app` of the [container](../../otro/conceptos-tecnicos.md#container-contenedor). It is assumed that the .NET 6 application has already been compiled and published into the directory `bin/Release/net6.0/publish`.
- `EXPOSE 80`: exposes port 80, which is the [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) port, to the outside world. Change this line accordingly if the application listens on a different port.
- `CMD ["dotnet", "MyApp.dll]`: the command that will be executed when the [container](../../otro/conceptos-tecnicos.md#container-contenedor) starts. In this case, we are running the dotnet command with the name of our application's DLL file (`MyApp.ddll`). Change this line to match the name of your applications and entry point.

### Resources

- [Dockerfile Reference](https://docs.docker.com/engine/reference/builder/)
- [Docker Execution Reference (CLI)](https://docs.docker.com/engine/reference/run)
- [Docker Execution Reference (CLI)](https://docs.docker.com/engine/reference/commandline/build)