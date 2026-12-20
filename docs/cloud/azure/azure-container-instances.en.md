---
title: "Ejecución de imágenes de contenedor en Azure Container Instances"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Contenedores"
  - "Docker"
description: "Azure Container Instances (ACI) ofrece la manera más rápida y sencilla de ejecutar un contenedor en Azure, sin tener que administrar ninguna máquina virtual ni que adoptar un servicio de nivel superior. Exploración de Azure Container Instances Es una excelente solución para cualquier escenario que pueda funcionar en contenedores aislados, incluidas las aplicaciones simples, la automatización de tareas y los trabajores de compilación. Ventajas: Inicio rápido: ACI puede iniciar contenedores en Azure en cusestión de segundos, sin necesidad de aprovisionar y administrar máquinas virtuales. Acceso al contenedor: permite exponer los grupos de contenedores directamente a INteernet con uan dirección IP y un nombre de dominio completo (FQDN). Seguridad de nivel de hipervisor: la aplicación se aísla completamente, como si estuviera en una máquina virtual. Datos del cliente: el servicio ACI almacena los datos mínimos del cliente necesarios para asegurarse de que los grupos de contenedores se ejecutan según lo previsto. Tamaños personalizados: proporciona un uso óptimo al permitir especificaciones exactas de los núcleos y la memoria de la CPU. Almacenamiento persistente: monte recursos compartidos de Azure Files directamenten un contenedor para recuperar y conservar el estado. Linux y Windows: programe contenedores Windows y Linux con la misma API. NOTA: en aquellos escensarios donde se necesita una orquestación completa de contenedores, incluida la detección de servicios en varios contenedores, el escalado automático y las actualizaciones de aplicaciones coordinadas, se recomienda Azure Kubernetes Service(AKS) ."
---
Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Instances (ACI) offers the fastest and simplest way to run a [container](../../otro/conceptos-tecnicos.md#container-contenedor) in Azure, without having to manage any virtual machine or adopt a higher-level service.

## Exploring Azure Container Instances

It is an excellent solution for any scenario that can run in isolated containers, including simple applications, task automation, and build workers. Advantages:

- **Fast startup**: ACI can start containers in Azure in a matter of seconds, without the need to provision and manage virtual machines.
- **Access to [container](../../otro/conceptos-tecnicos.md#container-contenedor)**: allows exposing container groups directly to the Internet with a public IP address and a fully qualified domain name (FQDN).
- **Hypervisor-level security**: the application is completely isolated, as if it were running in a virtual machine.
- **Customer data**: the ACI service stores the minimal customer data necessary to ensure that container groups run as expected.
- **Custom sizes**: provides optimal usage by allowing exact specifications for CPU cores and memory.
- **Persistent storage**: mount Azure Files shared resources directly into a [container](../../otro/conceptos-tecnicos.md#container-contenedor) to retrieve and retain the state.
- **Linux and Windows**: schedule Windows and Linux containers using the same [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones).

> **NOTE**: in scenarios where full container orchestration is needed, including service discovery across multiple containers, automatic scaling, and coordinated application updates, it is recommended to use [Azure Kubernetes Service (AKS)](https://learn.microsoft.com/es-es/azure/aks/)

### Container Groups

The top-level resource of Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Instances is the *container group*. A container group is a collection of containers scheduled on the same host machine. Containers in a group share a lifecycle, resources, local network, and storage volumes. It is conceptually similar to a *pod* in [Kubernetes](../../otro/conceptos-tecnicos.md#kubernetes)

![](https://learn.microsoft.com/es-es/training/wwl-azure/create-run-container-images-azure-container-instances/media/container-groups-example.png)

This example container group:

- Was scheduled on a single host machine.
- Is assigned a DNS [name](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio)
- Exposes a single public IP address, with a port exposed.
- Consists of two containers. One [container](../../otro/conceptos-tecnicos.md#container-contenedor) listens on port 80, while the other listens on port 5000.
- Includes two Azure file shares as volume mounts, and each [container](../../otro/conceptos-tecnicos.md#container-contenedor) mounts one of the shared resources locally.

> **NOTE**: multi-container groups currently only support Linux containers. For Windows containers, Azure [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Instances only supports the deployment of a single instance.

### Deployment

There are two common ways to deploy a multi-container group: using a Resource Manager template or a [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) file. It is recommended to use a Resource Manager template when deploying additional Azure service resources along with [container](../../otro/conceptos-tecnicos.md#container-contenedor) instances. It is recommended to use a [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) file when the deployment includes only [container](../../otro/conceptos-tecnicos.md#container-contenedor) instances.

### Resource Allocation

ACI assigns resources such as CPU, memory, and optionally GPU to a container group by adding resource requests from the instances in the group. Using CPU resources, the CPU cores are allocated to the container group.

### Networking

Container groups share an IP address and a port namespace on that IP address. To allow external clients to reach a [container](../../otro/conceptos-tecnicos.md#container-contenedor) within the group, you must expose the port on the IP address and from the [container](../../otro/conceptos-tecnicos.md#container-contenedor). Since containers within the group share a port namespace, port mapping is not supported. Containers within a group can communicate with each other through localhost on the ports they have exposed, even if these ports are not exposed externally on the group's IP address.

### Storage

You can specify external volumes to mount within a container group. You can assign the volumes to specific paths within individual containers in the group.

- Azure Files shared resource.
- Secret.
- Empty directory.
- Cloned [GIT](../../otro/conceptos-tecnicos.md#git) repository.

### Common Scenarios

Multi-container groups are useful in cases where you want to split a single functional task into multiple [container](../../otro/conceptos-tecnicos.md#container-contenedor) images.

Examples:

- A [container](../../otro/conceptos-tecnicos.md#container-contenedor) to serve a web application and a [container](../../otro/conceptos-tecnicos.md#container-contenedor) to extract the latest content from source control.
- An [container](../../otro/conceptos-tecnicos.md#container-contenedor) for the application and a [container](../../otro/conceptos-tecnicos.md#container-contenedor) for logging. The [container](../../otro/conceptos-tecnicos.md#container-contenedor) for logging collects the output logs and metrics from the main application and writes them to long-term storage.
- An [container](../../otro/conceptos-tecnicos.md#container-contenedor) for the application and a [container](../../otro/conceptos-tecnicos.md#container-contenedor) for monitoring. Periodically, the [container](../../otro/conceptos-tecnicos.md#container-contenedor) for monitoring makes a request to the application to ensure it is running and responding correctly, and generates an alert if it is not.
- A [container](../../otro/conceptos-tecnicos.md#container-contenedor) for the front-end and a [container](../../otro/conceptos-tecnicos.md#container-contenedor) for the back-end. The front-end can serve a web application, and the back-end can run a service to retrieve data.