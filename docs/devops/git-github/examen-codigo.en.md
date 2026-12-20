---
title: "Configuración del examen de código en GitHub"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Seguridad"
  - "Code-Scanning"
description: "¿Qué es el examen de código? El examen de código usa CodeQL para analizar el código de un repositorio GitHub en busca de vulnerabilidades de seguridad y errores de codificación. El examen de código está disponible para todos los repositorios públicos y para repositorios privados propiedad de organizaciones que tienen habilitado GitHub Advanced Security. Si el examen de código detecta una posible vulnerabilidad o error en el código, GitHub muestra una alerta en la pestaña Security (Seguridad) del repositorio. Después de corregir el código que desencadenó la alerta, GitHub cierra la alerta."
---
## What is Code Scanning?

Code scanning uses CodeQL to analyze the code in a repository [GitHub](../../otro/conceptos-tecnicos.md#github) for security vulnerabilities and coding errors. Code scanning is available for all public repositories and for private repositories owned by organizations that have [GitHub](../../otro/conceptos-tecnicos.md#github) Advanced Security enabled. If code scanning detects a potential vulnerability or error in the code, [GitHub](../../otro/conceptos-tecnicos.md#github) shows an alert in the Security (Security) tab of the repository. After fixing the code that triggered the alert, [GitHub](../../otro/conceptos-tecnicos.md#github) closes the alert.

You can use code scanning to search, evaluate, and prioritize fixes for existing issues in the code. Code scanning also prevents developers from introducing new problems. You can schedule scans for specific days and times, or trigger scans when a specific event occurs in the repository, such as a pull request.

### About Code Scanning with CodeQL

CodeQL is the code analysis engine developed by [GitHub](../../otro/conceptos-tecnicos.md#github) to automate security checks. You can analyze code using CodeQL and display the results as code scanning alerts. There are three main ways to configure CodeQL analysis for code scanning:

- Use the default configuration to quickly set up CodeQL analysis for code scanning in the repository. The default configuration controls the selection of languages to analyze, the set of queries to run, and the events that trigger scans, with the option to manually configure languages and query sets. This configuration runs the code scan as a [GitHub](../../otro/conceptos-tecnicos.md#github) Action.
- Use the advanced configuration to add the CodeQL workflow directly to the repository. Adding the CodeQL workflow directly to your repository generates a customizable workflow file that uses [**github/codeql-action**](https://github.com/github/codeql-action/) to run the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of CodeQL as a [GitHub](../../otro/conceptos-tecnicos.md#github) Action.
- Run the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of CodeQL directly on an external CI system and upload the results to [GitHub](../../otro/conceptos-tecnicos.md#github).

CodeQL treats code as data, which allows it to detect potential vulnerabilities in the code with more confidence compared to traditional static analyzers. A [database](../../otro/conceptos-tecnicos.md#database-base-de-datos) of CodeQL is generated to represent the code base, and then CodeQL queries are run on that [database](../../otro/conceptos-tecnicos.md#database-base-de-datos) to identify issues in the code base. The results of the queries are shown as code scanning alerts in [GitHub](../../otro/conceptos-tecnicos.md#github) when using CodeQL with code scanning.

CodeQL supports compiled and interpreted languages and can detect vulnerabilities and errors in code written in the following supported languages:

- C or C++
- [C#](../../otro/conceptos-tecnicos.md#c)
- Go
- Java/Kotlin
- [JavaScript](../../otro/conceptos-tecnicos.md#javascript)/[TypeScript](../../otro/conceptos-tecnicos.md#typescript)
- [Python](../../otro/conceptos-tecnicos.md#python)
- Ruby
- Swift

### Enabling CodeQL in the Repository with the Default Installer

If you have write permissions for a repository, you can configure code scanning for that repository.

Follow these steps to configure code scanning using the [GitHub](../../otro/conceptos-tecnicos.md#github) Actions workflow for CodeQL:

1. Go to the repository's main page.
2. Below the repository name, select **Security**.
3. Select **Configure code scanning**. If this option is not available, ask the organization owner or repository administrator to enable [GitHub](../../otro/conceptos-tecnicos.md#github) Advanced Security.
4. In the **Configure** dropdown menu, select **Default**.
5. Review the default options. If needed, select the **Edit** button in the bottom-left corner of the new window to customize how CodeQL runs. The *on:pull\_request* and *on:push* triggers are the defaults for code scanning and each is useful for different purposes. You'll learn more about these triggers in the Code Scanning Configuration unit.
6. Select **Enable CodeQL** once you're ready to activate code scanning.

### About Action Billing

Code scanning uses [GitHub](../../otro/conceptos-tecnicos.md#github) Actions and each run of a code scanning workflow consumes minutes for [GitHub](../../otro/conceptos-tecnicos.md#github) Actions. The use of [GitHub](../../otro/conceptos-tecnicos.md#github) Actions is free for both public repositories and self-hosted runners. For private repositories, each [GitHub](../../otro/conceptos-tecnicos.md#github) account receives a certain number of free minutes and storage, depending on the product used with the account. Any usage that exceeds these amounts is controlled through spending limits. If you are a customer billed monthly, your account will have a default spending limit of $0 USD, which prevents using additional minutes or storage for private repositories beyond the amounts included in your account. If you pay your account via invoice, your account will have an unlimited default spending limit. Minutes are reset each month, while storage usage is not.

## Enabling Code Scanning with Third-Party Tools

Instead of running code scanning on [GitHub](../../otro/conceptos-tecnicos.md#github), you can perform analysis elsewhere and then upload the results. Code scanning alerts that run externally are displayed in the same way as those that run on [GitHub](../../otro/conceptos-tecnicos.md#github). You can upload files in the Static Analysis Results Interchange Format (SARIF) generated outside of [GitHub](../../otro/conceptos-tecnicos.md#github) or with [GitHub](../../otro/conceptos-tecnicos.md#github) Actions to view third-party code scanning alerts in the repository.

### About SARIF File Uploads for Code Scanning

[GitHub](../../otro/conceptos-tecnicos.md#github) creates code scanning alerts in a repository using information from SARIF files. You can generate SARIF files with many static security testing tools, including CodeQL. The results must use SARIF version 2.1.0.

You can upload the results using the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) for code scanning, the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of CodeQL, or [GitHub](../../otro/conceptos-tecnicos.md#github) Actions. The best method of uploading will depend on how you generated the SARIF file.

### Code Scanning API

The [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) for code scanning lets you retrieve information about code scanning alerts, analyses, databases, and the default configuration settings of a repository. Additionally, you can update code scanning alerts and the default configuration. You can use the endpoints to create automated reports for code scanning alerts in an organization or to upload results of analyses generated by offline code scanning tools.

You can access the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) of [GitHub](../../otro/conceptos-tecnicos.md#github) via HTTPS from **<__I18N_URL_72__>**. All data is sent and received as [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript). The [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) uses custom media types to allow consumers to choose the format of the data they want to receive. The media types are specific to resources, which allows them to change independently and support formats that other resources do not.

There is a custom media type supported for the REST [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) of code scanning, *application/sarif+[json](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript)*.

You can use this media type with GET requests sent to the endpoint */analyses/{analysis\_id}*. When this media type is used with this operation, the response includes a subset of the actual data that was loaded for the specified analysis, instead of the summary of the analysis that is returned when using the default media type. The response also includes additional data, such as the properties *[github](../../otro/conceptos-tecnicos.md#github)/alertNumber* and *[github](../../otro/conceptos-tecnicos.md#github)/alertUrl*. The data format is SARIF, version 2.1.0.

```
    curl -L \
    -H "Accept: application/vnd.github+json" \
    -H "Authorization: Bearer <YOUR-TOKEN>" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    https://api.github.com/orgs/ORG/code-scanning/alerts
```

### CodeQL CLI

The [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of CodeQL is an independent product that you can use to analyze code. Its main purpose is to generate a [database](../../otro/conceptos-tecnicos.md#database-base-de-datos) representation of a code base, a [database](../../otro/conceptos-tecnicos.md#database-base-de-datos) of CodeQL. Once the [database](../../otro/conceptos-tecnicos.md#database-base-de-datos) is ready, you can query it interactively, or run a set of queries to generate a set of results in SARIF format and upload the results to [GitHub](../../otro/conceptos-tecnicos.md#github).com. The use of the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of CodeQL is free for public repositories that are maintained on [GitHub](../../otro/conceptos-tecnicos.md#github).com, and can be used for private repositories that are owned by customers with an Advanced Security license. Download the CodeQL bundle from <__I18N_URL_73__>
.

- Product of the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of CodeQL
- A compatible version of the queries and libraries of <__I18N_URL_74__>
- Precompiled versions of all the queries included in the bundle

You should always use the CodeQL bundle, because this ensures compatibility and also provides much better performance than a standalone download of the [CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) of CodeQL and restoring CodeQL queries.

### Code Scanning with GitHub Actions

To use [GitHub](../../otro/conceptos-tecnicos.md#github) Actions to upload a third-party SARIF file into a repository, you will need a [GitHub](../../otro/conceptos-tecnicos.md#github) Actions workflow. A [GitHub](../../otro/conceptos-tecnicos.md#github) Actions workflow is an automated process, composed of one or more jobs, configured as a *.yml* file. Workflows are stored in the directory *.[github](../../otro/conceptos-tecnicos.md#github)/workflows* of the repository.

The workflow uses the *upload-sarif* action, which is part of the repository *[github](../../otro/conceptos-tecnicos.md#github)/codeql-action*. This workflow includes input parameters that you can use to configure the upload. The main input parameter is *sarif-file*, which configures the file or directory of SARIF files that are to be uploaded. The path to the directory or file is relative to the root of the repository. The *upload-sarif* action can be configured to run when the *push* and *scheduled* events occur.

```
    name: 'Code Scanning : Upload SARIF'
    description: 'Upload the analysis results'
    author: 'GitHub'
    inputs:
    sarif_file:
        description: |
        The SARIF file or directory of SARIF files to be uploaded to GitHub code scanning.
        See https://docs.github.com/en/code-security/code-scanning/integrating-with-code-scanning/
        uploading-a-sarif-file-to-github#uploading-a-code-scanning-analysis-with-github-actions
        for information on the maximum number of results and maximum file size supported by code scanning.
        required: false
        default: '../results'
    checkout_path:
        description: "The path at which the analyzed repository was checked out. 
        Used to relativize any absolute paths in the uploaded SARIF file."
        required: false
        default: ${{ github.workspace }}
    token:
        default: ${{ github.token }}
    matrix:
        default: ${{ toJson(matrix) }}
    category:
        description: String used by Code Scanning for matching the analyses
        required: false
    wait-for-processing:
        description: If true, the Action will wait for the uploaded SARIF to be processed before completing.
        required: true
        default: "false"
    runs:
    using: 'node12'
    main: '../lib/upload-sarif-action.js'
```

Every time the results of a new code scan are uploaded, the results are processed and added as alerts to the repository. [GitHub](../../otro/conceptos-tecnicos.md#github) uses properties from the SARIF file to display alerts. SARIF files created by the CodeQL analysis workflow include these fingerprint data in the *partialFingerprints* field. If you upload a SARIF file using the *upload-sarif* action and these data are missing, [GitHub](../../otro/conceptos-tecnicos.md#github) attempts to fill in the *partialFingerprints* field from the source code files.

If the SARIF file does not include *partialFingerprints*, the *upload-sar, action* will automatically calculate the *partialFingerprints* field and attempt to avoid duplicate alerts. [GitHub](../../otro/conceptos-tecnicos.md#github) can create *partialFingerprints* only when the repository contains the SARIF file and the source code used in the static analysis.

SARIF uploading supports a maximum of 5000 results per upload. Results that exceed this limit are skipped. If a tool generates too many results, you should update the configuration to focus on the results of the most important rules or queries. For each upload, SARIF uploading supports a maximum file size of 10 MB for the compressed gzip SARIF file. Uploads that exceed this limit will be rejected. If the SARIF file is too large because it contains too many results, you should update the configuration to focus on the results of the most important rules or queries.

### Uploading SARIF Files Generated Outside the Repository

You can also create a workflow that uploads SARIF files after they are committed to the repository. This is useful when the SARIF file is generated as an artifact outside the repository.

```
    name: "Upload SARIF"

    // Run workflow each time code is pushed to your repository and on a schedule. 
    //The scheduled workflow runs every Thursday at 15:45 UTC.

    on:
    push:
    schedule:
        - cron: '45 15 * * 4'

    jobs:
    build:
        runs-on: ubuntu-latest
        permissions:
        security-events: write
    steps:
        # This step checks out a copy of your repository.
        - name: Checkout repository
        uses: actions/checkout@v2
        - name: Upload SARIF file
        uses: github/codeql-action/upload-sarif@v1
        with:
            # Path to SARIF file relative to the root of the repository
            sarif_file: results.sarif
```

### Uploading SARIF Files Generated as Part of a CI Workflow

If you generate the third-party SARIF file as part of a continuous integration (CI) workflow, you can add the *upload-sarif* action as a step after running the CI tests. If you don't already have a CI workflow, you can create one using a starter workflow in the repository *<__I18N_URL_75__>*.

```
    ```
    name: "ESLint analysis"

    // Run workflow each time code is pushed to your repository and on a schedule.
    // The scheduled workflow runs every Wednesday at 15:45 UTC.
    on:
    push:
    schedule:
        - cron: '45 15 * * 3'

    jobs:
    build:
        runs-on: ubuntu-latest
        permissions:
        security-events: write
        steps:
        - uses: actions/checkout@v2
        - name: Run npm install
            run: npm install
        // Runs the ESlint code analysis
        - name: Run ESLint
            // eslint exits 1 if it finds anything to report
            run: node_modules/.bin/eslint build docs lib script spec-main -f node_modules/@microsoft/eslint-formatter-sarif/sarif.js -o results.sarif || true
        // Uploads results.sarif to [GitHub](../../otro/conceptos-tecnicos.md#github) repository using the upload-sarif action
        - uses: [github](../../otro/conceptos-tecnicos.md#github)/codeql-action/upload-sarif@v1
            with:
            // Path to SARIF file relative to the root of the repository
            sarif_file: results.sarif
    ```
```

## Configuring Code Scanning

You can configure how [GitHub](../../otro/conceptos-tecnicos.md#github) examines the code in your project for vulnerabilities and errors. By choosing your own configuration, you save time and decide the best frequency for code scanning for your project. In this unit, you'll learn the basics of configuring code scanning. You'll also learn how to configure the frequency of analyses and schedule them to better fit your development and repository needs.

When you select the **Advanced** configuration option in [GitHub](../../otro/conceptos-tecnicos.md#github), a customizable workflow file is generated that you can commit directly to the repository. Normally, you don't need to edit this workflow. However, if necessary, you can customize part of the configuration.

### Changing the Default Code Scanning Analysis Configuration to Advanced

If you already have a repository configured to use code scanning using the default configuration method, you can switch to using the advanced configuration in the settings section. Go to the **Code Scanning in Settings > Security and Code Scanning** section, then select the three-dot overflow icon (…). In the dropdown menu, select **Switch to advanced** and then follow the instructions to disable CodeQL and re-enable it using the workflow file generated by the advanced configuration.

### Editing the Code Scanning Workflow

[GitHub](../../otro/conceptos-tecnicos.md#github) stores the workflow files in the directory .[github](../../otro/conceptos-tecnicos.md#github)/workflows of the repository. To find a workflow you've added, search for its file name.

Follow these steps to edit a workflow file:

1. To open the workflow editor, select the **Edit** icon in the top-right corner of the file view.
2. Make the changes.
3. After editing the file, select **Commit changes** and complete the Commit changes form. You can choose to commit directly to the current branch or create a branch and start a pull request.

### Configuring the Frequency

You can configure the CodeQL analysis workflow to examine the code according to a schedule or when specific events occur in a repository. You can also edit the workflow file to examine the code when someone submits a change and every time a pull request is created. Adjusting this frequency prevents developers from introducing new vulnerabilities and errors into the code. Scheduled code scanning informs you about the most recent vulnerabilities and errors detected by [GitHub](../../otro/conceptos-tecnicos.md#github), security researchers, and the community. Even when developers are not actively maintaining the repository.

#### Scanning on Push

By default, the CodeQL analysis workflow uses the *on:push* event to trigger a code scan on every push to the default branch of the repository and any protected branch. To trigger a code scan on a specified branch, the workflow must exist in that branch. If you examine the push, the results appear in the **Security** tab of the repository.

In addition, when a *on:push* scan returns a result that can be assigned to an open pull request, these alerts appear automatically in a pull request in the same place as other pull request alerts. The alerts are identified by comparing the existing analysis of the branch head with the analysis of the target branch.

#### Scanning on Pull Request

The default CodeQL analysis workflow uses the *pull\_request* event to trigger a code scan when pull requests are requested on the default branch. If a pull request comes from a private fork, the *pull\_request* event is only triggered if you have selected the option "Run workflows from pull requests from forks" in the repository settings. If you examine pull requests, the results appear as alerts in a pull request check.

If you use the *pull\_request* trigger, configured to examine the merge confirmation of the pull request instead of the main confirmation, it generates more effective and accurate results than examining the branch head on every push. However, if you use a CI/CD system that cannot be configured to trigger on pull requests, you can still use the *on:push* trigger to have the code scan assign the results for open pull requests on the branch and add the alerts as annotations in the pull request.

### Defining the Severity Levels That Cause a Pull Request Check Failure

By default, only alerts with the severity level **Error** or the security severity level **Critical** or **High** cause a pull request check failure. Pull request check errors do not stop a code scan, but they represent an obstacle when trying to merge the code. You can find the list of pull request check errors in the Code Scanning Alerts tab in the repository's Security section. In the repository settings, you can change the severity levels of alerts and security severity levels that cause a pull request check failure.

1. Go to the repository's main page. Under the repository name, select **Settings**.
2. In the left sidebar, select **Security and Code Scanning**.
3. In the **Code Scanning under Protection Rules** section, use the dropdown menu to select the severity level you would like to trigger a pull request check failure.

### Avoiding Unnecessary Code Scanning on Pull Requests

You might want to avoid triggering a code scan on specific pull requests destined for the default branch, regardless of the files that have been changed. To configure this, specify *on:pull\_request:paths-ignore* or *on:pull\_request:paths* in the code scanning workflow. For example, if the only changes in a pull request are made in files with the extensions *.md* or *.txt*, you can use the following *paths-ignore* array.

```
    on:
    push:
        branches: [main, protected]
    pull_request:
        branches: [main]
        paths-ignore:
            - '**/*.md'
            - '**/*.txt'
```

### Adjusting the Code Scanning Schedule

If you use the default CodeQL analysis workflow, the workflow analyzes the code in the repository once a week on a randomly generated day and time, in addition to scans triggered by events. To adjust this schedule, edit the *cron* value in the workflow.

The following example shows a CodeQL analysis workflow for a repository with a default branch named *main* and a protected branch named *protected*:

```
    on:
    push:
        branches: [main, protected]
    pull_request:
        branches: [main]
    schedule:
        - cron: '20 14 * * 1'
```