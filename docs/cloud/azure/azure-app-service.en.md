# Azure App Service

**Author:** admin  
**Date:** 09/02/2024  
**Category:** Azure

## Deployment Slots

With Azure Portal, you can easily add **deployment slots** to a web app in [App Service](../../otro/conceptos-tecnicos.md#app-service). For example, you can create a **preview** deployment slot where you can insert code to test it in Azure. When you're satisfied with the code, it will be very easy to **swap** the preview deployment slot with the production slot. All of this is done with just a few mouse clicks in Azure Portal.

## Integration and Continuous Deployment Compatibility

Azure Portal provides ready-to-use integration and continuous deployment with Azure [DevOps](../../otro/conceptos-tecnicos.md#devops), [GitHub](../../otro/conceptos-tecnicos.md#github), Bitbucket, FTP, or a local [GIT](../../otro/conceptos-tecnicos.md#git) repository on the development team's machine. Connect your web app to any of the above sources, and [App Service](../../otro/conceptos-tecnicos.md#app-service) will take care of the rest by automatically synchronizing the code and future code changes in the web app. Additionally, with Azure [DevOps](../../otro/conceptos-tecnicos.md#devops), you can define your own build and deployment process that compiles the source code, runs the tests, creates a release, and finally deploys it to the web app every time you commit the code. All of this happens implicitly without any intervention.

## Built-in Support for Automatic Scaling

The web app integrates the capability to scale up or down vertically, or scale horizontally. Depending on the usage of the web app, you can scale up or down vertically if you increase or decrease the resources of the underlying machine that hosts the web app. Resources can be the number of CPU cores or the amount of available RAM.

On the other hand, horizontal scaling is the capability to increase the number of machine instances that run the web app.

## Operating Systems

If you are deploying the app as code, many of the runtime environment stacks available are limited to one operating system or another. After choosing a runtime stack, the toggle button will indicate whether you can choose an operating system. If the target runtime stack is available on both operating systems, select the one you use to develop and test the app.

If the app is packaged as a [Docker](../../otro/conceptos-tecnicos.md#docker) image, choose the operating system on which the image was designed to run.

### Application Insights

When you select **Windows**, the **Monitoring** tab is activated, where you have the option to enable **[Application Insights](../../otro/conceptos-tecnicos.md#application-insights)**. When you enable this feature, the app will be configured to automatically send detailed performance telemetry to the [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) monitoring service without any code changes. [Application Insights](../../otro/conceptos-tecnicos.md#application-insights) can also be used from apps hosted on Linux, but this no-code option is only available on Windows.

## App Service Plans

An **[App Service](../../otro/conceptos-tecnicos.md#app-service)** plan is a set of virtual server resources that run [App Service](../../otro/conceptos-tecnicos.md#app-service) applications. The **size** of a plan (which is sometimes referred to as the **SKU** or **pricing plan**) determines the performance characteristics of the virtual servers that run the applications assigned to the plan and the [App Service](../../otro/conceptos-tecnicos.md#app-service) features these applications have access to. All [App Service](../../otro/conceptos-tecnicos.md#app-service) web apps you create must be assigned to a single [App Service](../../otro/conceptos-tecnicos.md#app-service) plan that runs them.

A single [App Service](../../otro/conceptos-tecnicos.md#app-service) plan can host multiple [App Service](../../otro/conceptos-tecnicos.md#app-service) web apps. In most cases, the number of apps that can run in a single plan is limited by the performance characteristics of the apps and the resource limitations of the plan.

### Billing

[App Service](../../otro/conceptos-tecnicos.md#app-service) plans are the billing unit for [App Service](../../otro/conceptos-tecnicos.md#app-service). The size of each [App Service](../../otro/conceptos-tecnicos.md#app-service) plan in your subscription, along with the bandwidth resources used by the apps deployed in those plans, determines the price you pay. The number of web apps deployed in [App Service](../../otro/conceptos-tecnicos.md#app-service) plans has no effect on the invoice.

You can use any of the available Azure management tools to create an [App Service](../../otro/conceptos-tecnicos.md#app-service) plan. When creating a web app through Azure Portal, the wizard will help you create a plan at the same time if you don't already have one.

**Tags:** Azure, [App Service](../../otro/conceptos-tecnicos.md#app-service), [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube), Deployment, Scaling