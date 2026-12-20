---
title: "Administrar programa de InnerSource mediante Github"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "InnerSource"
description: "Cómo administrar un programa de InnerSource eficaz ¿Qué es Inner Source? Cualquier persona puede usar, modificar y compartir software de código abierto libremente. InnerSource es un procedimiento que consiste en aplicar patrones de código abierto a proyectos con un público limitado. Ventajas de InnerSource Fomenta la transparencia. El acceso al código fuente de los proyectos de otras empresas puede ayudar a los desarrolladores a ser más productivos a la hora de trabajar en sus propios proyectos. El acceso a problemas de equipos, solicitudes de incorporación de cambios y planes de proyecto también les proporciona mejores datos para entender la velocidad y la dirección del proyecto."
---
## How to Manage an Effective InnerSource Program

### What is InnerSource?

Anyone can use, modify, and share open source software freely. InnerSource is a process that involves applying open source patterns to projects with a limited audience.

#### Advantages of InnerSource

Promotes transparency. Access to the source code of projects from other companies can help developers be more productive when working on their own projects. Access to issues, pull requests, and project plans also provides better data for understanding the speed and direction of the project.

Reduces friction. In an InnerSource program, you have a channel through which you can propose the changes you need. If those changes cannot be merged for any reason, the consuming team has the option to fork the project to meet their needs.

Standardizes procedures. Building an InnerSource program is an excellent opportunity to adopt standard conventions that can be used across all development teams, even if they do not follow the same procedures.

### Setting Up an InnerSource Program on GitHub

#### Setting Up Repository Permissions and Visibility

You can configure GitHub repositories with three levels of visibility.

- Public repositories, visible to anyone. Use this visibility for projects that are truly open source and offer access to users inside and outside the organization.
- Internal repositories, visible only to members of the organization that owns them. Use this visibility for InnerSource projects.
- Private repositories, visible only to the owner and the teams or users that they add. Use this visibility for projects that should only be accessible to specific users and groups.

Configure permissions by user or team.

- Read level is recommended for collaborators who do not work on the code but want to see the project or talk about it.
- Priority evaluation level is recommended for collaborators who need to proactively manage issues and pull requests without write access.
- Write level is recommended for collaborators who actively insert changes into the project.
- Maintenance level is recommended for project leads who need to manage the repository without access to confidential or destructive actions.
- Administration level is recommended for users who need full access to the project, including confidential and destructive actions such as managing security or deleting a repository.

#### Creating Discoverable Repositories

As an InnerSource program grows, it is plausible that the number of repositories will scale significantly. It is recommended that teams think about what to do to make it easier for other users to search for their repositories and work with them.

- Use a descriptive repository name, such as `warehouse-api` or `supply-chain-web`.
- Include a concise description. A phrase or two should be enough for potential users to know if the project fits their needs.
- [License the repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) so that customers know how they can use, change, and distribute the software.
- Include a file `README.md` in the repository. [GitHub](../../otro/conceptos-tecnicos.md#github) uses this file as a landing page when users visit the repository.

#### Adding a README File

A README file communicates the project's expectations and helps you manage contributions.

- Articulate the purpose and vision of the project so potential consumers understand if it fits their needs.
- Offer visual aids, such as screenshots or code examples, to illustrate the project in action.
- Include links to a demo or production version of the application for review;
- Set expectations regarding prerequisites and implementation procedures.
- Include references to the projects you depend on. These references are a good way to promote the work of others;
- Use Markdown to guide readers through content with the correct format.

If you place the README file in the root directory of the repository or in the hidden directory `.github` or `docs`, [GitHub](../../otro/conceptos-tecnicos.md#github) recognizes and automatically exposes the README file to repository visitors. If a repository contains more than one README file, the file that is displayed is chosen in the following order: the directory `.github`, then the root directory of the repository, and finally the directory `docs`.

[Examples of README Files](https://github.com/matiassingers/awesome-readme)

#### Managing Projects on GitHub

The influx of users and contributions can require a lot of administrative work. Depending on the project, it may be necessary to spend a considerable amount of time just to manage the expectations of participants in the same project.

To proactively address this issue, [GitHub](../../otro/conceptos-tecnicos.md#github) looks for a file `CONTRIBUTING.md` at the root (`/docs` or `/.github`) of a repository. Use this file to explain the project's contribution guidelines. The exact details may vary, but it is a good idea to allow potential collaborators to know what conventions the project follows.

If there is a CONTRIBUTING.md file, [GitHub](../../otro/conceptos-tecnicos.md#github) presents a link to it when users create issues or pull requests to encourage them to follow it.

[Examples of CONTRIBUTING.md Files](https://github.com/mntnr/awesome-contributing)

> Tip
>
> You may consider [adding a CODEOWNERS file](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
> to the repository to define the users or teams responsible for reviewing code changes.

#### Creating Issue and Pull Request Templates

[GitHub](../../otro/conceptos-tecnicos.md#github) supports templates for new issues and pull requests. Use these templates to provide the initial description text for a new issue or pull request.

If the project has .[github](../../otro/conceptos-tecnicos.md#github)/ISSUE\_TEMPLATE.md, every time a user starts the process of creating an issue, they see this content. Instead of constantly referring to the mandatory details of a CONTRIBUTING.md file, you can fill out the issue as a form using the template text.

[Great GitHub Issue and Pull Request Templates](https://github.com/devspace/awesome-github-templates)

#### Defining Workflows

For projects that encourage external contributions, make sure to specify which workflow the project follows. The workflow should include details on where and how branches for bugs and features should be used. It should also include how to open change requests and any other details that external users of the repository should know before inserting code.

[GitHub Workflow](https://guides.github.com/introduction/flow/)

You should communicate a strategy for managing versions and deployments. These parts of the workflow affect daily branching and merging, so it is important to communicate them to collaborators.

[Git Branching Strategy](https://learn.microsoft.com/es-es/azure/devops/repos/git/git-branching-guidance)

#### Measuring the Success of a Program

Any team that ventures into InnerSource should think about the types of metrics they want to track to measure the success of their program. Consider adding metrics that show how external participation improved the quality of the project.

Metrics are difficult, especially when it comes to measuring the value and impact of individual and collective contributions. If used poorly, metrics can damage corporate culture, existing processes, and harm the collective opinion of the organization or leadership team. When thinking about measuring the adoption of InnerSource, keep the following guidelines on metrics in mind:

- Measure the process, not the results
  - Code review response time
  - Pull request size
  - Work in progress
  - Time to open
- Measure in goals, not absolute values
- Measure teams, not individuals
  - Number of unique collaborators in a project
  - Number of projects that reuse code
  - Number of @mentions between teams