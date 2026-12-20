---
title: "Supervisión del rendimiento de la aplicación"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Rendimiento"
  - "Monitoring"
description: "La instrumentación y supervisión de las aplicaciones le permitirá maximizar su disponibilidad y rendimiento. Exploración de Application Insights Application Insights es una extensión de Azure Monitor y proporciona características de Supervisión de rendimiento de aplicaciones (también conocida como “APM”). Las herramientas de APM son útiles para supervisar aplicaciones de desarrollo, pruebas y producción de las siguientes maneras: De manera proactiva comprende cómo funciona una aplicación. De manera reactiva revisa los datos de ejecución de la aplicación para determinar la causa de un incidente. Además de recopilar métricas y datos de telemetría de las aplicaciones, que describen las actividades y el estado de la aplicación, Application Insights también se puede usar para recopilar y almacenar datos de registro de seguimiento de aplicaciones."
---
Application instrumentation and monitoring will allow you to maximize your application's availability and performance.

## Application Insights Exploration

[Application Insights](../../otro/conceptos-tecnicos.md#application-insights) is an extension of Azure Monitor and provides application performance monitoring (APM) features. APM tools are useful for monitoring development, testing, and production applications in the following ways:

- Proactively understand how an application works.
- Reactively review application execution data to determine the cause of an incident.

In addition to collecting metrics and telemetry data from applications, which describe the activities and state of the application, [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) can also be used to collect and store application trace log data.

Trace logging is associated with other telemetry data to provide a detailed view of the activity. Adding trace logging to existing applications only requires providing a destination for the logs; rarely is it necessary to change the logging platform.

### Overview of Application Insights Features

| Feature | Description |
| --- | --- |
| Live Metrics | Observe the activity of the application implemented in real time without any effect on the host environment. |
| Availability | Also known as "Synthetic Transaction Monitoring"; probe external endpoints of the applications to test overall availability and response time over time. |
| Integration with [GitHub](../../otro/conceptos-tecnicos.md#github) or Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) | Create [GitHub](../../otro/conceptos-tecnicos.md#github) or Azure [DevOps](../../otro/conceptos-tecnicos.md#devops) work items in the context of [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) data. |
| Usage | Know which features are popular with users and how these users interact with the application and use it. |
| Intelligent Detection | Automatic detection of errors and anomalies through proactive telemetry analysis. |
| Application Map | Top-down high-level view of the application architecture and visual references to the status and response time of the components at a glance. |
| Distributed Tracing | Search and visualize an end-to-end flow of a specific execution or transaction. |

### What Application Insights Monitors

[Application Insights](../../otro/conceptos-tecnicos.md#application-insights) collects application telemetry data and metrics, which describe the activities and state of the application, as well as trace log data.

- **Request rates, response times, and error rates** - Find out which pages are the most popular, at what time of day, and where the users are. See which pages perform best. If response times and error rates increase when there are more requests, you might have a resource issue.
- **Dependency rates, response times, and error rates** - Find out if external services are slowing you down.
- **Exceptions** - Analyze aggregated statistics or select specific instances and dive into the stack trace and related requests. Both server and browser exceptions are notified.
- **Page views and load performance** - Notified by the users' browsers.
- **AJAX calls from web pages** - Rates, response times, and error rates.
- **Number of users and sessions.**
- **Performance counters** from Windows or Linux server machines, such as CPU, memory, and network usage.
- **Host diagnostics** of [Docker](../../otro/conceptos-tecnicos.md#docker) or Azure.
- **Application diagnostic trace logs** - This allows you to correlate trace events with requests.
- **Custom metrics and events** that you write yourself in client or server code to track business events, such as articles sold or games won.

### Introduction to Application Insights

[Application Insights](../../otro/conceptos-tecnicos.md#application-insights) is one of many services hosted on Microsoft Azure, and telemetry data is sent there to be analyzed and displayed. Logging is free, and if you choose the basic pricing plan of [Application Insights](../../otro/conceptos-tecnicos.md#application-insights), there will be no charge until the application has significant usage.

There are several ways to start monitoring and analyzing the performance of your applications:

- **At runtime**: instrument the web application on the server. Ideal for already deployed applications. Avoids any code updates.
- **At development time**: add [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) to the code. It allows you to customize telemetry collection and send more telemetry.
- **Instrument your web pages** for page views, AJAX, and other client-side telemetry data.
- **Analyze mobile app usage** through integration with Visual Studio App Center.
- **Availability testing**: ping your website regularly from our servers.

## Metric-Based Monitoring

Metric-based monitoring in [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) allows you to analyze the status of monitored applications, create effective dashboards, and configure alerts. There are two types of metrics:

- **Metric-based metrics** are translated into Kusto queries of stored events. They are added beforehand during collection, offering better performance in [query](../../otro/conceptos-tecnicos.md#query-consulta). They are a better option for dashboards and real-time alerts.
- **Standard metrics** are stored as pre-aggregated time series. They have more dimensions, making them a better option for data analysis and ad-hoc diagnostics.

### Metric-Based Metrics

Developers can use the SDK to manually send events or can use the automatic event collection from the automatic instrumentation. The back-end server of [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) stores all collected events as logs, and the [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) dashboards in the Azure Portal act as an analysis and diagnostic tool to visualize data based on event logs.

Using logs to preserve a complete set of events can add significant value to analysis and diagnostics. Collecting a complete set of events may be impractical (or even impossible) for applications that generate a large volume of telemetry. In those cases where the volume of events is too high, [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) implements several data telemetry volume reduction techniques, such as sampling and filtering, which reduce the number of collected and stored events.

### Pre-Aggregated Metrics

Pre-aggregated metrics are not stored as individual events with many properties. Instead, they are stored as pre-aggregated time series with only the key dimensions. As a result, new metrics offer faster performance in [query](../../otro/conceptos-tecnicos.md#query-consulta): data retrieval is much faster and requires less processing power. This makes possible new scenarios, such as near real-time alerts on metric dimensions, more responsive dashboards, and many more.

> **INFO: Metric-based metrics and pre-aggregated metrics coexist in [Application Insights](../../otro/conceptos-tecnicos.md#application-insights). To differentiate the two, in the [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) user experience, pre-aggregated metrics are now called “standard metrics (preview)”, while the name of the traditional event-based metrics has changed to “metric-based metrics”.**

The latest SDKs pre-aggregate metrics during collection. This applies to the metrics sent by default and to the custom metrics sent via GetMetric.

In the case of SDKs that do not implement pre-aggregation, the back-end server of [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) aggregates the events received via the [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) event collection endpoint to fill in the new metrics.

## Instrumenting an Application for Monitoring

[Application Insights](../../otro/conceptos-tecnicos.md#application-insights) is enabled through automatic instrumentation (agent) or by adding the [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) SDK to the application code.

### Automatic Instrumentation

It requires no developer investment and eliminates future overhead related to SDK updates. It is also the only way to instrument an application where you don't have access to the source code. It is the preferred instrumentation method.

### Enabling via SDK and Application Insights

You should only install the [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) SDK in the following circumstances:

- You need custom events and metrics.
- You need control over the telemetry flow.
- Automatic instrumentation is not available.

To use the SDK, install a small instrumentation package in the application and then instrument the web application, background components, and [JavaScript](../../otro/conceptos-tecnicos.md#javascript) in web pages. The instrumentation monitors the application and directs telemetry data to an [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) resource using a unique [token](../../otro/conceptos-tecnicos.md#token).

The [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) SDKs for .NET, .NET Core, Java, Node.js, and [JavaScript](../../otro/conceptos-tecnicos.md#javascript) natively support distributed tracing.

You can manually track any technology with a call to TrackDependency in TelemetryClient.

### Enabling via OpenCensus

OpenCensus is an open-source, provider-independent distribution of libraries that provides metric collection and distributed tracing for services. It also allows the open-source community to enable distributed tracing with technologies such as Redis, Memcached, or MongoDB.

## Selecting an Availability Test

After you have deployed the application or website, you can configure periodic tests to monitor availability and response time.

You can configure availability tests for any [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) or HTTPS endpoint that is accessible from the public Internet network. No changes are needed to the website you are testing. In fact, it doesn't even have to be your own website. You can test the availability of a [REST](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) API that your service depends on.

There are three types of availability tests:

- [URL Ping Test (Classic)](https://learn.microsoft.com/es-es/azure/azure-monitor/app/monitor-web-app-availability)
  : Validate if an endpoint responds and measure the performance associated with that response. You can also set custom success criteria along with more advanced features, such as analyzing dependent requests and allowing retries.
- [Standard Test (Preview)](https://learn.microsoft.com/es-es/azure/azure-monitor/app/availability-standard-tests)
  : It is similar to the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) ping test. It includes SSL certificate validity, proactive duration checking, [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) request verb (for example, `GET`, `HEAD`, or `POST`), custom headers, and custom data associated with the [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) request.
- [Custom TrackAvailability Test](https://learn.microsoft.com/es-es/azure/azure-monitor/app/availability-azure-functions)
  : If you decide to create a custom application to run availability tests, you can use the TrackAvailability() method to send results to [Application Insights](../../otro/conceptos-tecnicos.md#application-insights).

> **NOTA: Multi-step testing is the fourth type of availability test, but it is only available up to Visual Studio 2019. The custom TrackAvailability test is the long-term supported solution for test scenarios of [authentication](../../otro/conceptos-tecnicos.md#autenticacion) or multiple requests.**

> **IMPORTANTE: The URL ping test relies on the public Internet's [DNS](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) infrastructure to resolve the domain names of the tested endpoints. If you use [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) private, you must ensure that public DNS servers can resolve all domain names of the test. When this is not possible, you can use custom TrackAvailability tests instead.**

## Troubleshooting Application Performance Issues Using the Application Map

The application map helps you detect performance bottlenecks or active error areas in all components of a distributed application. Each node on the map represents an application component or its dependencies, and includes the maintenance KPI and alert status.

- Components are different from external "observed" dependencies, such as [SQL](../../otro/conceptos-tecnicos.md#sql-lenguaje-de-consulta-estructurado), Event Hubs, and others, to which your team or organization cannot access (code or telemetry).
- Components run on any number of [role](../../otro/conceptos-tecnicos.md#rol) instances, servers, or [container](../../otro/conceptos-tecnicos.md#container-contenedor).
- Components can be independent [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) instrumentation keys or different roles reporting to a single [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) instrumentation key. The preliminary map view shows components regardless of how they are configured.

You can view the full application topology across multiple levels of related application components. The components could be different [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) resources or different roles within a single resource.

If all components are roles within a single [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) resource, this detection step is not necessary.

![](https://learn.microsoft.com/es-es/training/wwl-azure/monitor-app-performance/media/application-map.png)

One of the main goals of the experience is to be able to visualize complex topologies with hundreds of components. Click on each component to see detailed related information and go to the performance and error prioritization evaluation experience for that component.

![](https://learn.microsoft.com/es-es/training/wwl-azure/monitor-app-performance/media/application-map-component.png)

The application map uses the [role](../../otro/conceptos-tecnicos.md#rol) name property in the cloud to identify components on the map. You can manually set or override the [role](../../otro/conceptos-tecnicos.md#rol) name in the cloud and change what is displayed in the Application Map.