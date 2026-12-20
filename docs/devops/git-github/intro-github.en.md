---
title: "Introducción a GitHub"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
description: "Proporciona una plataforma para desarrolladores con tecnología de inteligencia artificial para compilar, escalar y entregar software seguro. ¿Qué es GitHub? Es una plataforma basada en la nube que usa Git, simplifica el proceso de colaborar en proyectos y proporciona un sitio web, herramientas de línea de comandos y un flujo global que permite a los desarrolladores y usuarios trabajar juntos. Colaboración La colaboración es la base de todo lo que hace GitHub. GitHub tiene un conjunto de herramientas sin fisuras que permiten colaborar sin esfuerzo."
---
Provides a platform for developers with AI technology to build, scale, and deliver secure software.

## What is GitHub?

<!-- Imagen pendiente: GitHub.png -->

It is a cloud-based platform that uses [Git](../../otro/conceptos-tecnicos.md#git), simplifies the process of collaborating on projects, and provides a website, command-line tools, and a global workflow that allows developers and users to work together.

### Collaboration

Collaboration is the foundation of everything [GitHub](../../otro/conceptos-tecnicos.md#github) does. [GitHub](../../otro/conceptos-tecnicos.md#github) has a set of seamless tools that allow collaboration effortlessly.

Repositories, issues, pull requests, and other tools help developers, project managers, operations leaders, and other users within the same company. They allow them to work together more quickly, reduce approval times, and deliver faster.

### Productivity

It is accelerated by the automation provided by the [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise platform. With integrated CI/CD (continuous integration and continuous delivery) tools directly in the workflow. This gives developers more time to create innovative solutions.

### Security

The [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise platform includes native and first-party security features that minimize security risks with an integrated security solution. At the same time, it can take advantage of general security information and Dependabot.

### Scale

The [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise platform focuses on the developer experience. It has the scale needed to offer industry-changing perspectives, collaboration capabilities for transformative efficiency, tools to increase productivity, security at every step, and artificial intelligence to push everything to new heights on a single integrated platform.

## Introduction to Repositories

### What is a repository?

A repository contains all the files of your project and the revision history of each of them. You can use repositories to manage your work, track changes, store the revision history, and work with other people.

### Creating a repository

1. In the top-right corner of any page, use the dropdown menu and select New repository.
2. Use the Owner dropdown menu to select the account that you want to be the owner of the repository.
3. Type the name of your repository, and an optional description.
4. Choose the visibility of the repository.
   - Public repositories are accessible to everyone on the Internet.
   - Private repositories can only be accessed by you, people you explicitly share access with, and, in the case of organization repositories, certain members of the organization.
5. Select Create repository and congratulations! You've just created a repository.

### Adding a file to the repository

1. On [GitHub](../../otro/conceptos-tecnicos.md#github).com, go to the repository's main page.
2. In your repository, go to the folder where you want to create a file by selecting the Create new file or Upload existing file link.
3. Once added, above the list of files, select the Add file dropdown menu ᐁ. Then select Create new file.
4. In the name field, type the name and extension of the file. To create subdirectories, write the directory separator /.
5. In the file content text box, write the content for the file.
6. To review the new content, above the file content, select Preview.
7. Select Commit changes (Confirm changes).
8. In the Commit message field, write a brief and meaningful message that describes the change made to the file. You can attribute the change to more than one author in the same message.
9. If you have more than one email address associated with your account on [GitHub](../../otro/conceptos-tecnicos.md#github).com, select the email address dropdown menu. Then, select the email address you want to use as the author of [Git](../../otro/conceptos-tecnicos.md#git). Only verified email addresses appear in the dropdown menu. If you have enabled email privacy, then [username]@users.noreply.[github](../../otro/conceptos-tecnicos.md#github).com is the default author email for the commit.
10. Below the Commit message fields, decide whether you want to add the commit to the current branch or a new branch. If your current branch is the default branch, you will need to choose to create a new branch for your commit and then create a pull request.
11. Select Commit changes or Propose changes.

### What are gists?

Gists are a simplified way to share code snippets with other people.

Each gist is a [Git](../../otro/conceptos-tecnicos.md#git) repository that can be forked and cloned, and can be public or secret. Public gists are publicly displayed, where new ones can be viewed as they are created. Secret gists cannot be searched, but they are not completely private. If you send the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of a secret gist to a friend, they will be able to see it.

### What are wikis?

Each repository includes a section for hosting documentation, called a wiki. Although a README file quickly indicates what the project can do, you can use a wiki to provide additional documentation.

## Components of the GitHub Flow

### What are branches?

Branches are an essential part because it is where we can make changes without affecting the entire project we are working on.

A branch is a safe place to experiment with new features or fixes. If you make a mistake, you can revert your changes or add more changes to fix it. The changes will not be updated in the default branch until you merge the branch.

### What are commits or changes?

A commit is a change in one or more files of a branch. Every time a commit is created, it is assigned a unique identifier and is tracked, along with the time and collaborator. Commits provide a clear audit trail for all people who review the history of a file or an item, such as an issue or a pull request.

The main states of a file in a [Git](../../otro/conceptos-tecnicos.md#git) repository are Untracked and Tracked.

- Untracked: the initial state of a file when it is not yet part of the [Git](__I13__) repository. [Git](__I14__) does not know of its existence.
- Tracked: a tracked file is one that [Git](__I15__) actively monitors. It can be in one of the following sub-states:

  - Unmodified: the file is being tracked, but it has not been modified since the last commit.
  - Modified: the file has been changed since the last commit, but these changes have not yet been staged for the next commit.
  - Staged: the file has been modified and the changes have been added to the staging area (also known as the index). These changes are ready to be committed.
  - Committed: the file is in the [repository database](__I16__). It represents the most recent confirmed version of the file.

### What are pull requests or merge requests?

It is a mechanism that serves to indicate that the commits of a branch are ready to be merged into another.

The team member who submits the pull request usually asks one or more reviewers to check the code and approve the merge. These reviewers can comment on the changes, add others, or use the pull request to perform a more thorough analysis.

Once the changes have been approved, the source branch of the pull request is merged into the base branch.

### The GitHub Flow

<!-- Imagen pendiente: GitHubFlow.png -->

The [GitHub](../../otro/conceptos-tecnicos.md#github) flow can be defined as a lightweight workflow that allows safe experimentation.

1. Start by creating a branch so that the changes, features, and fixes you create do not affect the main branch.
2. Make the changes. It is recommended to implement changes in the feature branch before merging them into the main branch.
3. Create a pull request to ask for feedback from collaborators. The review of pull requests is so valuable that some repositories require an approval review before these can be merged.
4. Review and implement the feedback from your collaborators.
5. Once the changes are ready, it is time to approve the pull request and merge it into the main branch.
6. You can delete the branch. Deleting the branch indicates that the work on the branch is complete and prevents you or other users from accidentally using old branches.

## GitHub is a collaborative platform

### Issues

[GitHub](../../otro/conceptos-tecnicos.md#github) Issues were created to track ideas, comments, tasks, or errors to work on [GitHub](../../otro/conceptos-tecnicos.md#github). Issues can be created in various ways, so you can choose the method most convenient for your workflow. Ways to create an issue:

- An item from a task list.
- A note in a project.
- A comment on an issue or a pull request.
- A specific line of code.
- A [query](../../otro/conceptos-tecnicos.md#query-consulta) of a [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme).

#### Creating a proposal from a repository

1. Go to the repository's main page.
2. Below the repository name, select Issues.
3. Select New issue.
4. If the repository uses issue templates, next to the type of issue you want to open, select Start. If the type of issue you want to open is not included in the available options, select Open an issue in blank.
5. In the Add title field, write the title of the issue.
6. In the Add description field, describe the issue.
7. If you are a project maintainer, you can assign the issue to someone, add it to a project board, associate it with a milestone, or apply a label.
8. When you're done, select Submit new issue.

### Discussions

Discussions are for conversations that should be accessible to all users and that are not related to code. Discussions enable open and fluid conversations in a public forum.

#### Enabling discussions in the repository

Repository owners and users with write access can enable [GitHub](../../otro/conceptos-tecnicos.md#github) Discussions for a community in their public and private repositories. The visibility of a discussion inherits from the repository in which the discussion is created.

1. Go to the repository's main page.
2. In the repository name, select Settings.
3. Scroll down to the Features section, and under Discussions, select Discussion settings.
4. In Start a new discussion, edit the template to align with the resources and tone you want to establish for the community.
5. Select Start discussion.

#### Creating a new discussion

Any authenticated user who can view a repository can create a discussion in that repository.

1. Go to the repository's main page or the organization where you want to start a discussion.
2. In the repository or organization name, select Discussions.
3. Select New discussion.
4. Select a discussion category by selecting Start. All discussions must be created in a category. For repository discussions, people with maintainer or administrator permissions in the repository define the categories for discussions in that repository.

Each category must have a unique name, an emoji pairing, and a detailed description indicating its purpose.

<!-- Imagen pendiente: CategoriasEmojiDiscusionGitHub.png -->

1. In Discussion title, write a title for the discussion, and in Write, write the body of the discussion.
2. Select Start discussion.

## Managing the GitHub Platform

### Managing notifications and subscriptions

You can opt to receive continuous updates on specific activities on [GitHub](../../otro/conceptos-tecnicos.md#github).com through a subscription. Notifications are the updates you receive about the specific activity to which the user has subscribed.

#### Subscription options

- A conversation about a specific issue, pull request, or gist.
- CI activities, such as the status of workflow runs in repositories configured with [GitHub](../../otro/conceptos-tecnicos.md#github) Actions.
- Repository issues, pull requests, versions, security alerts, or discussions (if enabled).
- All activity of a repository.

### What are GitHub Pages

You can use [GitHub](../../otro/conceptos-tecnicos.md#github) Pages to promote and host a website about yourself, your organization, or your project directly from a [GitHub](../../otro/conceptos-tecnicos.md#github).com repository.

[GitHub](../../otro/conceptos-tecnicos.md#github) Pages is a static site hosting service that takes HTML, CSS, and [JavaScript](../../otro/conceptos-tecnicos.md#javascript) files directly from a [GitHub](../../otro/conceptos-tecnicos.md#github).com repository. Optionally, you can run the files through a build process and publish a website. Edit and introduce the changes, and your project will be available to the public in a visually organized manner.