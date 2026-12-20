---
title: "Análisis de imagenes"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
  - "Vision"
description: "Aprovisionar un recurso de Visión de Azure AI El servicio Visión de Azure AI está diseñado para ayudarle a extraer información de las imágenes. Proporciona funcionalidad que puede usar para: Descripción y generación de etiquetas: determinación de un título adecuado para una imagen e identificar las “etiquetas” pertinentes que se pueden usar como palabras clave para indicar su asunto. Detección de objetos: detección de la presencia y ubicación de objetos específicos dentro de la imagen. Detección de caras: detección de la presencia, la ubicación y las características de las personas de la imagen. Análisis de metadatos, colores y tipos de imagen: determinación del formato y el tamaño de una imagen, su paleta de colores dominante y si contiene imágenes prediseñadas. Identificación de la categoría: identificación de una categorización adecuada para la imagen, y si contiene algún lugar de referencia conocido. Eliminación del fondo: detección del fondo de una imagen y salida de la imagen con el fondo transparente o una imagen mate alfa de escala de grises. Clasificación de moderación: determinación de si la imagen incluye contenido para adultos o violento. Reconocimiento óptico de caracteres: lectura del texto de la imagen. Generación de miniaturas inteligentes: identificación de la región de interés principal en la imagen para crear una versión más pequeña en “miniatura”. Puede aprovisionar Visión de Azure AI como un recurso de servicio único, o bien puede usar la API de Visión de Azure AI en un recurso de varios servicios de Servicios de Azure AI."
---
## Provisioning an Azure AI Vision Resource

The Azure AI Vision service is designed to help you extract information from images. It provides functionality that you can use for:

- Description and label generation: determining an appropriate title for an image and identifying the "tags" relevant to the image that can be used as keywords to indicate its subject.
- Object detection: detecting the presence and location of specific objects within the image.
- Face detection: detecting the presence, location, and features of people in the image.
- Metadata, color, and image type analysis: determining the format and size of an image, its dominant color palette, and whether it contains pre-designed images.
- Category identification: identifying an appropriate categorization for the image, and whether it contains any known landmark locations.
- Background removal: detecting the background of an image and returning the image with a transparent background or a matte alpha grayscale image.
- Moderation classification: determining whether the image contains adult or violent content.
- Optical character recognition: reading the text in the image.
- Smart thumbnail generation: identifying the main region of interest in the image to create a smaller version in "thumbnail" form.

You can provision Azure AI Vision as a single service resource, or you can use the [Azure AI Vision API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) in a multi-service Azure AI resource.

[Reading text in images and documents with the Azure AI Vision service](https://learn.microsoft.com/es-es/training/modules/read-text-images-documents-with-computer-vision-service/)

## Analyzing an Image

To analyze an image, you can use the **Analyze Image** REST method or the equivalent method in the SDK for your preferred programming language, specifying the visual features you want to include in the analysis (and if you select categories, whether you want to include or exclude details about celebrities or landmarks). This method returns a [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) document containing the requested information.

> Note
>
> Celebrity detection will require obtaining approval through a [limited access policy](https://aka.ms/cog-services-limited-access)
> . You can find more information about the [aggregation of this policy](https://azure.microsoft.com/blog/responsible-ai-investments-and-safeguards-for-facial-recognition/)
> in our Responsible AI Standard. Celebrity recognition is shown in some screenshots but is not included in the lab.

```
    using Azure.AI.Vision.ImageAnalysis;

    ImageAnalysisClient client = new ImageAnalysisClient(
        Environment.GetEnvironmentVariable("ENDPOINT"),
        new AzureKeyCredential(Environment.GetEnvironmentVariable("KEY")));

    ImageAnalysisResult result = client.Analyze(
        new Uri("<url>"),
        VisualFeatures.Caption | VisualFeatures.Read,
        new ImageAnalysisOptions { GenderNeutralCaption = true });
```

The available visual features are included in the enumeration `VisualFeatures`:

- VisualFeatures.Tags: Identifies tags about the image, including objects, landscapes, settings, and actions
- VisualFeatures.Objects: Returns the bounding box for each detected object
- VisualFeatures.Caption: Generates a natural language caption for the image
- VisualFeatures.DenseCaptions: Generates more detailed captions for detected objects
- VisualFeatures.People: Returns the bounding box for detected people
- VisualFeatures.SmartCrops: Returns the bounding box for the specified aspect ratio for the area of interest
- VisualFeatures.Read: Extracts readable text

Specifying the visual features you want to analyze in the image determines what information the response will contain. Most responses will contain a bounding box (if an image location is reasonable) or a confidence score (for features such as tags or subtitles).

The [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) response for image analysis is similar to this example, depending on the requested features:

```
    {
        "apim-request-id": "abcde-1234-5678-9012-f1g2h3i4j5k6",
        "modelVersion": "<version>",
        "denseCaptionsResult": {
            "values": [
            {
                "text": "a house in the woods",
                "confidence": 0.7055229544639587,
                "boundingBox": {
                "x": 0,
                "y": 0,
                "w": 640,
                "h": 640
                }
            },
            {
                "text": "a trailer with a door and windows",
                "confidence": 0.6675070524215698,
                "boundingBox": {
                "x": 214,
                "y": 434,
                "w": 154,
                "h": 108
                }
            }
            ]
        },
        "metadata": {
            "width": 640,
            "height": 640
        }
    }
```

## Generating a Smart Cropped Thumbnail and Background Removal

Thumbnails are often used to provide smaller versions of images in applications and websites.

The Azure AI Vision service allows you to create a thumbnail with different dimensions (and aspect ratio) from the source image, and optionally use image analysis to determine the region of interest in the image (its main subject) and make it the focus of the thumbnail. This ability to determine the region of interest is especially useful when cropping the image to change its aspect ratio.

You can specify the aspect ratio of the cropped image (width / height), ranging between `0.75` and `1.80`.

### Background Removal from an Image

The background removal feature can separate the image subject in the foreground from everything else considered background. Azure AI Vision achieves this by creating a matte alpha of the foreground subject, which is then used to return the foreground or background.

Alpha matte images are useful when client applications intend to perform additional processing on an image that requires the separation of foreground objects from the background.