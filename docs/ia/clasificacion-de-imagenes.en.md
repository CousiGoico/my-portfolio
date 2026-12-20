---
title: "Clasificación de imagenes"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
  - "Vision"
description: "Aprovisionar recursos de Azure para Custom Vision de Azure AI El servicio Custom Vision de Azure AI le permite crear sus propios modelos de Computer Vision para la clasificación de imágenes o la detección de objetos. La creación de una solución de Custom Vision de Azure AI implica dos tareas: El uso de imágenes existentes (etiquetadas) para entrenar un modelo de Custom Vision de Azure AI. La creación de una aplicación cliente que envíe nuevas imágenes al modelo para generar predicciones. Para usar el servicio Custom Vision de Azure AI, debe aprovisionar dos tipos de recursos de Azure"
---
## Provision Azure Resources for Azure AI Custom Vision

The **[Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) service of Azure AI** allows you to create your own Computer Vision models for image classification or object detection.

Creating a solution using [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) of Azure AI involves two tasks:

1. Using existing (labeled) images to train a [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) model of Azure AI.
2. Creating a client application that sends new images to the model to generate predictions.

To use the [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) service of Azure AI, you must provision two types of Azure resources:

- A training resource (used to train models). It can be:
  - A multi-service resource of Azure AI Services.
  - A [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) resource of Azure AI (training).
- A prediction resource, used by client applications to get predictions from the model. It can be:
  - A multi-service resource of Azure AI Services.
  - A [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) resource of Azure AI (prediction).

You can use a multi-service Azure AI resource for both training and prediction, and you can mix and combine resource types to train a model that you later publish using a (**multi-service Azure AI resource**). If you use a multi-service resource, the key and endpoint for training and prediction will be the same.

## Understanding Image Classification

*Image classification* is a Computer Vision technique in which a model is trained to predict a class label for an image based on its content. Typically, the class label is related to the main subject of the image.

Models can be trained for multi-class classification or multi-label classification.

## Train an Image Classifier

To train an image classification model using the [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) service of Azure AI, you can use the [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) portal of Azure AI, the [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) REST, the [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) SDK, or a combination of both approaches.

In most cases, you will typically use the [Custom Vision](../otro/conceptos-tecnicos.md#custom-vision) portal of Azure AI to train the model.

The portal provides a graphical interface that you can use to do the following:

1. Create an image classification project for the model and associate it with a training resource.
2. Upload images, assigning class labels to them.
3. Review and edit labeled images.
4. Train and evaluate a classification model.
5. Test a trained model.
6. Publish a trained model to a prediction resource.

The [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) REST and SDKs allow you to perform the same tasks by writing code, which is useful if you need to automate the training and publishing of models as part of a [DevOps](../otro/conceptos-tecnicos.md#devops) process.