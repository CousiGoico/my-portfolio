---
title: "Creación y consumo de los servicios Azure AI"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
description: "Servicios de Azure AI: Visión de Azure AI: análisis de contenido en imágenes y vídeos. Lenguaje de Azure AI: crear aplicaciones con funcionalidades de comprensión del lenguaje natural líderes del sector. Voz de Azure AI: conversión de voz a texto, texto a voz, traducción y reconocimiento del hablante. Inteligencia de documentos de Azure AI: una solución de reconocimiento óptico de caracteres (OCR) que puede extraer el significado semántico de formularios como facturas, recibos, etc. Búsqueda de Azure AI: una solución de búsqueda de escalado en la nube que usa servicios de inteligencia artificial para extraer información de datos y documentos. Azure OpenAI: un servicio de Azure que proporciona acceso a las funcionalidades de OpenAI GPT-4. Aprovisionamiento de un recurso de servicios de Azure AI Los servicios de Azure AI incluyen una amplia gama de funcionalidades de inteligencia artificial que puede usar en sus aplicaciones. Para usar cualquiera de los servicios de Azure AI, debe crear los recursos adecuados en una suscripción de Azure para definir un punto de conexión en el que se pueda consumir el servicio, proporcionar claves de acceso para el acceso autenticado y administrar la facturación del uso del servicio por parte de la aplicación."
---
Azure AI Services:

- Azure AI Vision: analysis of content in images and videos.
- Azure AI Language: create applications with industry-leading natural language understanding capabilities.
- Azure AI Speech: speech-to-text, text-to-speech, translation, and speaker recognition.
- Azure AI Document Intelligence: a solution for optical character recognition (OCR) that can extract semantic meaning from forms such as invoices, receipts, etc.
- Azure AI Search: a scalable cloud search solution that uses AI services to extract information from data and documents.
- [Azure OpenAI](../otro/conceptos-tecnicos.md#azure-openai): an Azure service that provides access to OpenAI GPT-4 capabilities.

## Provisioning an Azure AI Service Resource

Azure AI services include a wide range of AI capabilities that you can use in your applications. To use any of the Azure AI services, you must create the appropriate resources in an Azure subscription to define an endpoint where the service can be consumed, provide access keys for authenticated access, and manage billing for service usage by the application.

### Azure Resource Options

#### Multi-Service Resource

You can provision an AI Services resource that supports multiple different AI services. This approach allows you to manage a single set of access credentials to consume multiple services through a single endpoint and use a single billing point for the usage of all services.

#### Single-Service Resource

Each AI Service can be provisioned individually. This approach allows you to use independent endpoints for each service and manage access credentials for each service separately. It also allows you to manage billing separately for each service.

Single-service resources offer a free tier, making them a good option for testing a service before using it in a production application.

### Training and Prediction Resources

Although most AI services can be used through a single Azure resource, some offer (or require) separate resources for model training and prediction. This allows you to manage billing for custom model training separately from model consumption by applications, and in most cases, it allows you to use a dedicated service-specific resource to train a model, but a generic AI Services resource to make the model available for applications with purposes of [inference](../otro/conceptos-tecnicos.md#inferencia).

## Identifying Endpoints and Keys

To consume the service through the endpoint, applications require the following information:

- The [URI](../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of the endpoint. This is the HTTP address where the service's REST API interface can be accessed. Most of the SDKs for AI services use the [URI](../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of the endpoint to initiate a connection to the endpoint.
- A subscription key. Access to the endpoint is restricted based on a subscription key. Client applications must provide a valid key to consume the service. When provisioning an AI Services resource, two keys are created, and applications can use either of them. You can also regenerate the keys as needed to control access to the resource.
- The location of the resource. When provisioning a resource in Azure, it is typically assigned to a location, which determines the Azure data center where the resource is defined. Although most SDKs use the [URI](../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme) of the endpoint to connect to the service, some require the location.

## Using a REST API

Azure AI services provide application programming interfaces ([API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)) REST that client applications can use to consume services. In most cases, you can call service functions by sending data in [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) format through an [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) request, which can be a POST, PUT, or GET request depending on the specific function being called. The results of the function are returned to the client as an [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) response, often with [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) content that encapsulates the output data of the function.

Using REST interfaces with an [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) endpoint means that any programming language or tool capable of sending and receiving [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) through [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) can be used to consume AI services. You can use common programming languages such as Microsoft [C#](../otro/conceptos-tecnicos.md#c), [Python](../otro/conceptos-tecnicos.md#python), and [JavaScript](../otro/conceptos-tecnicos.md#javascript), as well as utilities such as [Postman](../otro/conceptos-tecnicos.md#postman) and cURL, which can be useful for testing.

## Using an SDK

You can develop an application that uses Azure AI services through REST interfaces, but it is easier to create more complex solutions by using native libraries for the programming language in which you are developing the application.

SDKs for common programming languages abstract the REST interfaces for most AI services. SDK availability varies depending on the specific AI services, but for most services, there is an SDK for languages such as:

- Microsoft [C#](../otro/conceptos-tecnicos.md#c) (.NET Core)
- [Python](../otro/conceptos-tecnicos.md#python)
- [JavaScript](../otro/conceptos-tecnicos.md#javascript) (Node.js)
- Go
- Java

Each SDK includes packages that you can install to use specific service libraries in your code, and online documentation to help you determine the appropriate classes, methods, and parameters to use when working with the service.