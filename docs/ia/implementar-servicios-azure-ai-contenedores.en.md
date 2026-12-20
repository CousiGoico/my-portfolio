---
title: "Implementar servicios de Azure AI en contenedores"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
  - "Contenedores"
description: "Los contenedores permiten hospedar servicios de Azure AI de forma local o en Azure. La implementación de servicios de Azure AI en un contenedor local también reduce la latencia entre el servicio y los datos locales, lo que puede mejorar el rendimiento. Comprender los contenedores Al implementar un servicio de software, debe hospedarse en un entorno que proporciona el hardware, el sistema operativo y los componentes de runtime de los que depende el servicio."
---
Containers allow hosting Azure AI services locally or in Azure. Deploying Azure AI services in a [container](../otro/conceptos-tecnicos.md#container-contenedor) locally also reduces latency between the service and local data, which can improve performance.

## Understanding Containers

When deploying a software service, it must be hosted in an environment that provides the hardware, operating system, and runtime components that the service depends on.

Azure AI services are provided as a cloud service, where the service software is hosted in an Azure data center that provides the runtime environment, operating system, and underlying hardware. However, you can also deploy some Azure AI services in a [container](../otro/conceptos-tecnicos.md#container-contenedor), which encapsulates the required runtime components and, in turn, is deployed in a [container](../otro/conceptos-tecnicos.md#container-contenedor) host that provides the operating system and underlying hardware.

### What is a Container?

A [container](../otro/conceptos-tecnicos.md#container-contenedor) consists of an application or service and the necessary runtime components to run it, while abstracting the underlying operating system and hardware. Significant advantages:

- Containers are portable across hosts, which can run different operating systems or use different hardware, making it easier to move an application and all its dependencies.
- A single [container](../otro/conceptos-tecnicos.md#container-contenedor) host can support multiple isolated containers, each with its own specific runtime configuration, which facilitates the consolidation of multiple applications with different configuration requirements.

A [container](../otro/conceptos-tecnicos.md#container-contenedor) is encapsulated in a [container](../otro/conceptos-tecnicos.md#container-contenedor) image that defines the software and configuration that must be supported. Images can be stored in a central registry, such as [Docker](../otro/conceptos-tecnicos.md#docker) Hub, or you can maintain a set of images in your own registry.

### Container Deployment

To use a [container](../otro/conceptos-tecnicos.md#container-contenedor), you typically pull the [container](../otro/conceptos-tecnicos.md#container-contenedor) image from a registry and deploy it on a [container](../otro/conceptos-tecnicos.md#container-contenedor) host, specifying the necessary configuration values. The [container](../otro/conceptos-tecnicos.md#container-contenedor) host can be in the cloud, on a private network, or on a local machine. For example:

- A [Docker](../otro/conceptos-tecnicos.md#docker)\* server.
- An instance of Azure [Container](../otro/conceptos-tecnicos.md#container-contenedor) (ACI).
- An Azure [Kubernetes](../otro/conceptos-tecnicos.md#kubernetes) Service (AKS) cluster.

*[Docker](../otro/conceptos-tecnicos.md#docker) is an open-source solution for container development and management that includes a server engine that you can use to host containers. There are versions of the [Docker](../otro/conceptos-tecnicos.md#docker) server for common operating systems, including Microsoft Windows and Linux.*

## Using Azure AI Services Containers

There are [container](../otro/conceptos-tecnicos.md#container-contenedor) images for Azure AI services in the Microsoft [Container Registry](../otro/conceptos-tecnicos.md#container-registry) that you can use to deploy a [container](../otro/conceptos-tecnicos.md#container-contenedor) service that encapsulates an individual [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) of Azure AI services.

To deploy and use an Azure AI service [container](../otro/conceptos-tecnicos.md#container-contenedor), the following three activities must occur:

1. The [container](../otro/conceptos-tecnicos.md#container-contenedor) image of the specific Azure AI [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) you want to use is downloaded and deployed on a [container](../otro/conceptos-tecnicos.md#container-contenedor) host, such as a local [Docker](../otro/conceptos-tecnicos.md#docker) server, an Azure [Container](../otro/conceptos-tecnicos.md#container-contenedor) (ACI) instance, or Azure [Kubernetes](../otro/conceptos-tecnicos.md#kubernetes) Service (AKS).
2. Client applications send data to the endpoint provided by the containerized service and retrieve results as they would from an Azure Azure AI service resource.
3. Periodically, usage metrics of the containerized service are sent to an Azure Azure AI service resource to calculate the service's billing.

Even when using a [container](../otro/conceptos-tecnicos.md#container-contenedor), you must provision an Azure AI service resource for billing purposes. Client applications send their requests to the containerized service, meaning that potentially confidential data is not sent to the Azure Azure AI service endpoint, but the [container](../otro/conceptos-tecnicos.md#container-contenedor) must be able to connect to the Azure Azure AI service resource periodically to send usage metrics for billing.

### Azure AI Services Container Images

Each [container](../otro/conceptos-tecnicos.md#container-contenedor) provides a subset of Azure AI service functionalities. Language detection, translation, and sentiment analysis are in separate [container](../otro/conceptos-tecnicos.md#container-contenedor) images.

#### Language Containers

For the Azure AI Language service, the main features are assigned to independent images:

| Feature | Image |
| --- | --- |
| Key phrase extraction | mcr.microsoft.com/azure-cognitive-services/textanalytics/keyphrase |
| Language detection | mcr.microsoft.com/azure-cognitive-services/textanalytics/language |
| Sentiment analysis | mcr.microsoft.com/azure-cognitive-services/textanalytics/sentiment |
| Named entity recognition | mcr.microsoft.com/product/azure-cognitive-services/textanalytics/language/about |
| Text Analytics for Health | mcr.microsoft.com/product/azure-cognitive-services/textanalytics/healthcare/about |
| Translator | mcr.microsoft.com/product/azure-cognitive-services/translator/text-translation/about |
| Summarization | mcr.microsoft.com/azure-cognitive-services/textanalytics/summarization |

> Note
>
> Sentiment analysis supports other languages by replacing `en` in the image with the correct language code.

#### Speech Containers

| Feature | Image |
| --- | --- |
| Voice to text conversion | mcr.microsoft.com/product/azure-cognitive-services/speechservices/speech-to-text/about |
| Custom voice to text conversion | mcr.microsoft.com/product/azure-cognitive-services/speechservices/custom-speech-to-text/about |
| Neural text to speech | mcr.microsoft.com/product/azure-cognitive-services/speechservices/neural-text-to-speech/about |
| Speech language detection | mcr.microsoft.com/product/azure-cognitive-services/speechservices/language-detection/about |

#### Vision Containers

| Feature | Image |
| --- | --- |
| OCR reading | mcr.microsoft.com/product/azure-cognitive-services/vision/read/about |
| Spatial analysis | mcr.microsoft.com/product/azure-cognitive-services/vision/spatial-analysis/about |

You can use the [Docker](../otro/conceptos-tecnicos.md#docker) pull command to download container images to work with them directly from your machine. Some of the containers are in a public "controlled" preview state and you must explicitly request access to use them. Otherwise, the containers will be available for any user to use with their Azure AI service implementation.

### Configuring Azure AI Services Containers

When deploying an Azure AI services [container](../otro/conceptos-tecnicos.md#container-contenedor) image on a host, you must specify three settings.

| Setting | Description |
| --- | --- |
| ApiKey | Azure AI service key implemented. Used for billing. |
| Billing | [URI](../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of the implemented Azure AI service endpoint. Used for billing. |
| CLUF | Acceptance value to indicate that you accept the license for the [container](../otro/conceptos-tecnicos.md#container-contenedor). |

### Consuming Azure AI Services from a Container

Once the Azure AI services [container](../otro/conceptos-tecnicos.md#container-contenedor) is deployed, applications consume from the endpoint of the containerized Azure AI services instead of using the default Azure endpoint. The client application must be configured with the appropriate endpoint for the [container](../otro/conceptos-tecnicos.md#container-contenedor), but you do not need to provide a subscription key for authentication. You can implement your own [authentication](../otro/conceptos-tecnicos.md#autenticacion) solution and apply network security constraints as appropriate for your specific application scenario.