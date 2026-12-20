---
title: "Contribución a proyecto de código abierto"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Open-Source"
description: "Cualquier usuario puede usar, modificar y compartir libremente software de código abierto. Con software de código abierto, cualquiera puede ver, modificar y distribuir un proyecto para cualquier propósito. La idea detrás del software de código abierto es que el uso compartido de código conduce a un software mejor y más confiable. Búsqueda de un proyecto de código abierto que necesite contribuciones Es posible que, al leer el archivo README de un proyecto, encuentre un vínculo roto o errores tipográficos. Es posible que haya observado que algo no funciona como se esperaba o que la documentación no está actualizada. Son oportunidades excelentes para ayudar y contribuir al proyecto."
---
Any user can use, modify, and freely share open source software. With open source software, anyone can view, modify, and distribute a project for any purpose. The idea behind open source software is that sharing code leads to better and more reliable software.

## Finding an open source project that needs contributions

When reading the README file of a project, you may find a broken link or typographical errors. You may have noticed that something isn't working as expected or that the documentation is outdated. These are excellent opportunities to help and contribute to the project.

> Tip
>
> An important suggestion: All types of contributions are valuable. Your level of experience or knowledge about the project doesn't matter here. Everyone has something to contribute. Be confident in yourself. The most important thing here is the willingness to help.

### Using GitHub Search

You can use the [GitHub](../../otro/conceptos-tecnicos.md#github) search to explore topics and related projects. Go to [GitHub search](https://github.com/search) and type the word corresponding to the topic.

### Getting familiar with an open source project

Most projects will have these documents at the top level of the repository:

- LICENSE: the project must contain an [open source license](https://choosealicense.com/). If the project doesn't have a license, it's not open source.
- README: this file is usually the project's welcome page. It typically provides information on how to start using the project. It's also common for it to contain information on how to interact with the community.
- CONTRIBUTING: as the name suggests (CONTRIBUTE), this document provides instructions on how to contribute to the project. It usually describes how the contribution process works and includes details on how to set up the development environment.
- CODE_OF_CONDUCT: the code of conduct establishes basic rules for community members. By doing so, it helps ensure the community is a safe and welcoming environment for everyone.

Communication channels:

- Issue tracker (Issue tracking): where users discuss issues and tasks related to the project. To find issues in [GitHub](../../otro/conceptos-tecnicos.md#github), you can go to the main page of the repository on [GitHub](../../otro/conceptos-tecnicos.md#github) and add `/issues` to the end of the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) (for example, <__I18N_URL_44__>
  ).
- Pull request (Pull request): this is where users debate and review changes to the project. You can find it on [GitHub](../../otro/conceptos-tecnicos.md#github) if you add `pulls` to the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the project (for example, <__I18N_URL_45__>
  ).
- Chat channels and forums (Chat channels and forums): some projects use chat channels (such as Slack, Gitter, and IRC) or forums (such as Discourse) to maintain conversations and discussions.

### Identifying tasks to work on

You may have already identified something to work on, such as fixing broken links or updating the documentation. A good way to find descriptive issues for beginners to help with is to visit the project's [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) `/contribute`.

You'll notice that most of the issues shown in the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) contribute page will have labels such as `good-first-issue`, `help wanted`, `beginner-friendly`, etc. Labels are usually used to provide high-level information about the issue and the type of help needed.

### Sponsoring a project

There are many ways to contribute to open source. You can support financially those who create and maintain the open source ecosystem through code, leadership, mentoring, design, and much more.

Open source is largely based on volunteer work. [GitHub](../../otro/conceptos-tecnicos.md#github) sponsors allow you to fund projects and users to help them maintain their open source work, while also providing them with the recognition they deserve.

If a project is valid for sponsorship through [GitHub](../../otro/conceptos-tecnicos.md#github) sponsors, you'll find a Sponsor (Sponsor) button on its main page.

You can select the sponsorship level and whether you want your contribution to be public.

## Contributing to an open source repository

When collaborating on an open source project, communication is a key factor in success. You may find it uncomfortable to communicate your proposed changes or improvements to other users. Often, this dialogue leads to discussions and may challenge your original vision.

Avoiding active communication with other people involved in an open source project risks your time by working on tasks that someone else is already working on. Alternatively, you may work on features or improvements that don't align with the project's values or recommended procedures. In any case, everyone's time is wasted. On the contrary, committing to active communication ensures that the work will be well received and make sense.

### Communicating your intention to maintainers

- If you want to work on an existing issue, check the **Assignees** (Assigned users) section to make sure no one is assigned. Also check the **Linked pull requests** (Linked pull requests) section. A linked pull request means someone is already working on it. Check the comments to see if someone has expressed interest in the issue. Post a comment on the issue to indicate that you're interested in working on it. This will inform users who may come later that someone is working on the issue.
- If you want to work on a new feature or an error that hasn't been reported yet in the issue tracker, create an issue. Make sure to follow the issue template if there's one, and clearly express your intention to work on the issue. If it's a new feature proposal or if the issue requires many changes, make sure to get approval from the maintainer before proceeding to the next step.

### Creating a pull request in a GitHub repository

The contribution will take the form of a pull request or PR.

- A title and description of the changes.
- One or more commits that constitute the changes you're proposing.
- Comments where all users can participate in discussing the changes.
- Code reviews where you can find detailed comments on the changes and, finally, confirm the suggestions.
- Status checks that come, for example, from automated tests that maintainers may have implemented. Status checks can have different purposes. For example, they can ensure that the changes follow the project's rules or that they don't break the code.

After creating a pull request, you can update it with new commits, comments, or code reviews. This process continues until the project maintainers approve and merge the pull request or reject the changes and close the pull request. When the pull request is merged, it means that the changes have been integrated into the project's codebase.

### Step-by-step creation of a pull request

1. Open the [GitHub](../../otro/conceptos-tecnicos.md#github) page of the project in which you want to contribute.
2. Select the Fork (Fork) button to create a copy of the repository in your [GitHub](../../otro/conceptos-tecnicos.md#github) account. This step is necessary, as by default you don't have the necessary permissions to make changes to a public repository unless it's your own copy. Forking the project creates a copy in which you can make changes.
3. Select Repositories in the profile menu of your account.
4. Select the forked repository.
5. Select the Code (Code) button to get information on how to "clone" the [Git](../../otro/conceptos-tecnicos.md#git) repository to your local machine.
6. Select the clipboard icon to copy the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the repository and then write in a terminal:

   ```
    git clone <REPOSITORY_URL>
   ```

This command will create a copy of the repository on your local machine.

You can also use [GitHub Desktop](https://desktop.github.com/)
if you prefer to use an application. Or you can use [GitHub Codespaces](https://github.com/features/codespaces)
if it's offered to you. If you're a user of Visual Studio Code, [GitHub](../../otro/conceptos-tecnicos.md#github) Codespaces will be familiar to you.

7. Once you've finished cloning the project, access the project folder:

   ```
    cd <PROJECT_FOLDER>
   ```
8. (Optional) Create a branch using the following command:

   ```
    git checkout -b <BRANCH_NAME>
   ```
9. Make the desired changes to the project and commit them:

   ```
    git add .
    git commit -m "<COMMIT_MESSAGE>"
   ```

These commands will add the changes to the "stage" to commit them and then create a commit with the specified message. Make sure to describe the changes precisely in the commit message. It's also advisable to check if the CONTRIBUTING file mentions any conventions for commit messages that you need to follow.

10. Push the changes to the remote repository using the following command:

    ```
    git push --set-upstream origin <BRANCH_NAME>
    ```

This command will create a branch in the upstream [GitHub](../../otro/conceptos-tecnicos.md#github) repository (the fork), which will include all the commits. If you haven't created a branch before, just write `git push`.

11. Open the forked project on [GitHub](../../otro/conceptos-tecnicos.md#github) and select the Compare & pull request (Compare & pull request) button in the suggestion box that appears.
12. Fill in the title and description, and select **Create pull request** (Create pull request).

If there's a template for the pull request description, take the time to fill in all the required information. You should also re-link to the related issue; to do this, mention its number via `#<ISSUE_NUMBER>`.

### Overcoming status checks

These status checks are automated checks that maintainers have implemented to ensure consistent quality of the project.

For your pull request to be accepted, you must pass all automated checks. If there's an error in any of them, select the Details (Details) button to get more information about the error and know what you need to do to fix it. If you're unsure what to do with a failing check, you can always use the comments to ask for instructions or help from the maintainers to fix it.

### Requesting instructions or reviews for pull requests

You may not be sure about some of the changes you've made and want to know the opinions of the maintainers. The best way to do this is to comment directly on the pull request. If you consider the changes to be a work in progress, you also have the option to create a draft pull request to request instructions or help from other collaborators.

When the project maintainers receive the pull request, they can respond to the conversation or review the changes directly.

- The changes are approved. Congratulations.
- The pull request needs some changes. Don't get discouraged. Carefully review the comments provided. If you make the requested changes, there's a good chance the pull request will be accepted. If you send new commits to the branch, the pull request will be automatically updated with the new changes.
- The reviewer has made some comments. Normally, this means more details about the changes or the underlying motivation are needed.

## Participating in the community

You'll often find frequent collaborators in the project in the comments section of issues and pull requests. Alternatively, you can select **Insights** (Insights) in the repository's navigation and then select **Contributors** (Contributors) to find other active community members. Visit their [GitHub](../../otro/conceptos-tecnicos.md#github) profiles. They sometimes suggest ways to get in touch with them.

You can also [follow organizations and companies on GitHub](https://docs.github.com/en/get-started/exploring-projects-on-github)
to stay in touch. Your personal dashboard shows the public activity of each company, user, or organization you're following.

You can also find people with similar interests by attending events or conferences on open source topics. Alternatively, when the project or ecosystem is large enough, you may meet people related to the project you're interested in. Look for files with recordings of past events, podcasts, newsletters, and email distribution lists.

### Reusability of code

Sometimes, the code and solutions can be reused across projects.

- Publish as an independent library (dependency).
- Reflect the project with added functionality.
- [Create a GitHub action](https://learn.microsoft.com/es-es/training/modules/github-actions-automate-tasks/)
  to allow other users to include it in their workflow.

The first option is probably the most suitable when the code is like a utility that could be used across web development projects. Reflecting or branching a project with the added code is useful when solving a restricted use case for a small subset of customers, or even a single customer. Remember that you'll have to keep the branch updated with the upstream repository if, for example, you want to benefit from security reviews.

[GitHub](../../otro/conceptos-tecnicos.md#github) Actions are packaged scripts that automate tasks in a software development workflow on [GitHub](../../otro/conceptos-tecnicos.md#github). There are two different types of actions: [container](__I16N_URL_26__) actions and [JavaScript](../../otro/conceptos-tecnicos.md#javascript) actions. You can send the action to the [GitHub](../../otro/conceptos-tecnicos.md#github) marketplace to make it visible. [GitHub Marketplace](https://docs.github.com/en/apps/publishing-apps-to-github-marketplace/github-marketplace-overview/about-github-marketplace-for-apps)
connects you with developers who want to extend and improve their [GitHub](../../otro/conceptos-tecnicos.md#github) workflows. Use this platform to publish actions and share applications with other users for free.