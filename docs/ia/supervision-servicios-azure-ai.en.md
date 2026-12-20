---
title: "Supervisión de los servicios de Azure AI"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
  - "Monitoring"
description: "Supervisión del costo Una de las principales ventajas de usar servicios en la nube es que puede obtener rentabilidad al pagar por los servicios únicamente a medida que los usa. Algunos recursos de los servicios de Azure AI ofrecen un nivel gratuito con restricciones de uso, que resulta útil para trabajos de desarrollo y pruebas, así como uno o varios niveles de pago que generan cargos por las transacciones. La tarifa de facturación específica depende del tipo de recurso."
---
## Cost Monitoring

One of the main advantages of using cloud services is that you can achieve cost efficiency by paying only for the services as you use them. Some Azure AI services offer a free tier with usage restrictions, which is useful for development and testing tasks, as well as one or more paid tiers that charge for transactions. The specific billing rate depends on the type of resource.

### Cost Planning for AI Services

To estimate the costs of AI services using the pricing calculator, create a new budget and select Azure AI services in the AI category and [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning). Next, select the specific AI service API you intend to use (for example, Azure AI Text Analytics), the region where you plan to provision it, and the pricing plan of the instance you plan to use, and fill in the expected usage metrics and support option. To create a budget that includes multiple [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) of AI services, add more Azure AI service products to the budget.

### Viewing Costs for AI Services

Like other Azure resources, you can view the accumulated cost details for AI services resources in the Azure Portal.

To view the costs for AI services, sign in to the Azure Portal and select your subscription. Then, select the Cost Analysis tab to visualize the overall costs of the subscription. To visualize only the costs for AI services, add a filter that restricts the data to reflect resources with an Azure AI service name.

> Note
>
> For more information, see [Planning and Managing Costs for Azure AI Services](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) in the AI services documentation.

## Creating Alerts

Microsoft Azure provides alert functionality for resources through the creation of alert rules. Alert rules are used to configure notifications and alerts for resources based on events or metric thresholds. These alerts will ensure that the appropriate team knows when a problem occurs.

### Alert Rules

To create an alert rule for an Azure AI service resource, select the resource in the Azure Portal and, on the Alerts tab, add a new alert rule. To define the alert rule, you must specify the following:

- Scope of the alert rule, that is, the resource you want to monitor.
- Condition in which the alert is triggered. The specific trigger of the alert is based on a signal type, which can be Activity Log (an entry in the activity log created by an action performed on the resource, such as regenerating subscription keys) or Metric (a threshold of a metric, such as the number of errors exceeding 10 in an hour).
- Optional actions, such as sending an email to an administrator to notify them of the alert or running an Azure Logic App to automatically resolve the issue.
- Details of the alert rule, such as a name for the rule and the resource group in which it should be defined.

> Tip
>
> [Overview of Alerts in Microsoft Azure](https://learn.microsoft.com/es-es/azure/ai-services/plan-manage-costs)

## Viewing Metrics

Azure Monitor collects metrics from Azure resources at regular intervals so that you can track usage, status, and performance indicators of the resources. The specific metrics collected depend on the Azure resource. For Azure AI services, Azure Monitor collects metrics related to endpoint requests, data sent and returned, errors, and other useful measures.

### Viewing Metrics in Azure Portal

To view the metrics of a specific resource in the Azure Portal, select the resource and view its Metrics page. On this page, you can add specific metrics of the resource to charts. By default, an empty chart is created, and you can add more charts as needed.

You can add multiple metrics to a chart and choose appropriate aggregations and chart types. Once you are satisfied with the chart, you can share it by exporting it to Excel or copying a link to it. You can also clone it to create a duplicate on the Metrics page, perhaps as a starting point for a new chart that displays the same metrics in a different way.

### Adding Metrics to a Dashboard

You can create dashboards that consist of multiple visualizations of different resources in your Azure environment to help you get an overview of the status and performance of your Azure resources.

To create a dashboard, select Dashboard in the Azure Portal menu (it may already be set to a dashboard view instead of the portal's main page). From there, you can add up to 100 named dashboards to encapsulate views of specific aspects of Azure services that you want to monitor.

You can add a wide variety of icons and other visualizations to a dashboard, and when you see the metrics of a specific resource in a chart, as we have explained, you can add the chart to a new dashboard or an existing one. In the following image, two charts that show the metrics of an AI service resource have been added to a dashboard.

## Managing Diagnostic Logs

Diagnostic logging allows you to capture detailed operational data from an Azure AI service resource that can be used to analyze service usage and troubleshoot issues.

### Creating Resources for Storing Diagnostic Logs

To capture diagnostic logs from an Azure AI service resource, you need a destination for the log data. In some cases, you can use Azure Event Hubs as the destination for the log data. Azure Event Hubs allows you to forward the data to a custom telemetry solution and connect directly to some third-party solutions. However, in most cases, you will use one (or both) of the following types of resources within your Azure subscription:

- Azure Log Analytics: a service that allows you to query and visualize log data in the Azure Portal.
- Azure Storage: a cloud-based data store that can be used to store log files (which can be exported for analysis in other tools as needed).

You must create these resources before configuring diagnostic logging for the Azure AI service resource. If you plan to archive the log data in Azure Storage, create the Azure Storage account in the same region as the Azure AI service resource.

### Configuring Diagnostic Logging

Once the destinations for the log data are set up, you can define the diagnostic logging configuration for the Azure AI service resource. The diagnostic logging configuration is defined on the Diagnostic Settings page of the Azure AI service resource in the Azure Portal. When adding the diagnostic logging configuration, you must specify the following:

- A name for the diagnostic logging configuration.
- Categories of log event data that you want to capture.
- Details of the destinations where you want to store the log data.

### Viewing Log Data in Azure Log Analytics

The flow of diagnostic data to the destinations may take an hour or more to start, but once the data is captured, you can view it in the Azure Log Analytics resource by running queries.

> Tip
>
> [Enabling Diagnostic Logging for Azure AI Services](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview)