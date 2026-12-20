---
title: "Introducción a GitHub Copilot"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Copilot"
  - "AI"
description: "GitHub Copilot, el programador de pares de IA La adición de características de inteligencia artificial a las herramientas de desarrollo que usa y adora le ayuda a colaborar, desarrollar, probar y enviar sus productos de forma más rápida y eficaz que nunca. GitHub Copilot es un servicio que proporciona un programador de pares de IA que funciona con todos los lenguajes de programación populares. GitHub y Microsoft encontraron que los desarrolladores experimentan un aumento significativo de la productividad cuando usan GitHub Copilot para trabajar en proyectos y tareas reales."
---
## GitHub Copilot, the AI Pair Programmer

The addition of AI features to the development tools you use and love helps you collaborate, develop, test, and ship your products more quickly and effectively than ever. GitHub Copilot is a service that provides an AI pair programmer that works with all popular programming languages.

GitHub and Microsoft found that developers experience a significant increase in productivity when using GitHub Copilot for working on real projects and tasks.

- 46% of new code now written by AI
- Developers' overall productivity is 55% faster
- 74% of developers feel more focused on fulfilling their work

Microsoft developed GitHub Copilot in collaboration with OpenAI. GitHub Copilot uses the OpenAI Codex technology. OpenAI Codex has a broad knowledge of how people use code and is more capable than GPT-3 in code generation. OpenAI Codex is more capable, in part, because it was trained on a dataset that included a greater concentration of public source code.

GitHub Copilot is available as an extension for VS Code, Visual Studio, Vim/Neovim, and the JetBrains IDE suite.

### GitHub Copilot Features

GitHub Copilot started a new era of software development as an AI pair programmer that keeps developers in the flow through comments and auto-complete code.

#### Copilot for Chat

The chat interface focuses on developer scenarios and is natively integrated with VS Code and Visual Studio. It is deeply embedded in the IDE and recognizes what code a developer has written and what error messages appear. A developer can get detailed analysis and explanations of what code blocks are designed for, generate unit tests, and even get proposed corrections for errors.

#### Copilot for Pull Request Labels

The OpenAI GPT-4 model adds compatibility in GitHub Copilot for labels with AI technology in pull request descriptions through a GitHub application that organization administrators and individual repository owners can install. GitHub Copilot automatically fills in these labels based on the changed code. Developers can then review or modify the suggested descriptions.

#### Copilot for CLI

The command-line interface (CLI) of GitHub Copilot can compose commands and loops, and can initiate hidden find markers to satisfy the query.

### Subscription Plans

#### GitHub Copilot Business

Allows control over who can use GitHub Copilot in the company. After granting access to an organization, its administrators can grant access to users and teams. It is open to all developers, teams, organizations, and enterprises.

- Code completions
- Chat in IDEs and mobile devices
- Security vulnerability filtering
- Code reference
- Filter for public code
- Intellectual property indemnification
- Enterprise-level security, security, and privacy

#### GitHub Copilot Enterprise

It is available for organizations through GitHub Enterprise Cloud.

- Get started quickly in the codebase.
- Search and compile documentation.
- Get suggestions based on internal and private code.
- Review pull requests quickly.

Includes everything in GitHub Copilot Business, plus a layer of customization for organizations. It provides integration in GitHub as a chat interface, so developers can talk about their codebase. It also provides action buttons throughout the platform. It can index an organization's codebase to gain a deeper understanding and for more tailored suggestions. It offers access to GitHub Copilot customization to adjust private models for code completion.

## Interacting with Copilot

### Inline Suggestions

The inserted suggestions are the most immediate form of Copilot assistance. As you write, Copilot analyzes the code and context to offer real-time code completions.

- To accept a suggestion, press the *Tab* key or the *>* (right arrow) key.
- To reject a suggestion, keep writing or press the *Esc* key.

Inserted suggestions are especially useful when working on repetitive tasks or needing quick reusable code.

```
    def calculate_average(numbers):
    # Start typing here and watch Copilot suggest the function body
```

### Command Palette

The command palette provides quick access to Copilot's various functions, allowing you to perform complex tasks with just a few keystrokes.

1. Open the command palette by selecting Ctrl+Shift+P (Windows or Linux) or Cmd+Shift+P (Mac).
2. Type Copilot to see the available commands.
3. Select actions like "Explain this" or "Generate unit tests" to get help.

### Copilot Chat

It is an interactive feature that allows you to communicate with Copilot using natural language. You can ask questions or request code snippets, and Copilot provides responses based on the input.

1. Open the Copilot chat panel in the IDE.
2. Type questions or requests in natural language and then evaluate the response from Copilot.

### Inline Chat

The online chat enables context-specific conversations with Copilot directly in the code editor. You can use this feature to request code modifications or explanations without changing context.

1. Place the cursor where you need help.
2. Use the keyboard shortcut Ctrl+I (Windows or Linux) or Cmd+I (Mac) to open the inline chat.
3. Ask questions or request specific changes to that code location.

### Code Comments

Copilot uses natural language processing to convert comments into code. You can describe the functionality you want in a comment. When you select the Enter key, Copilot generates code based on the description.

```
    # Function to reverse a string
    def reverse_string(s):
        # Copilot suggests the function body here
```

With GitHub Copilot:

```
    // Function to reverse a string
    def reverse_string(s):
        return s[::-1]
```

### Multiple Suggestions

For complex code snippets, Copilot can offer several alternatives.

1. When Copilot offers a suggestion, look for the bulb icon.
2. Select the icon or use *Alt+]* (Windows/Linux) or *Option+]* (Mac) to navigate through alternatives.

### Explanations

Understanding existing code is fundamental, especially in large projects. You can use the "Explain this" feature to get explanations of code snippets.

1. Select a block of code.
2. Right-click on the code block and select "Copilot: Explain this" from the context menu.
3. Read the explanation that Copilot provides for the selected code.

### Automated Test Generation

Unit tests are essential for ensuring the quality and reliability of code. Copilot can save you time and effort by generating unit tests for your functions or classes.

1. Select a function or class.
2. Use the command palette to choose "Copilot: Generate unit tests."
3. Review the test cases that Copilot suggests for the code.

Automated test generation helps you maintain code integrity and detect errors early in the development process.

Note that Copilot learns from the context. Keeping the code well-structured and commented helps Copilot provide more accurate and relevant assistance. The more you interact with Copilot, the better it becomes at understanding your coding style and preferences.

## Installation, Setup, and Troubleshooting GitHub Copilot

### Registering for GitHub Copilot

It is necessary to configure a free trial or subscription for your account. Select the profile picture of GitHub and then select **Settings**. Copilot is in the left menu under Code, **planning**, and **automation**. You then need to install an extension for your preferred environment. GitHub Copilot supports GitHub.com (which does not require any extension), VS Code, Visual Studio, the JetBrains IDEs, and Neovim as a discreet extension.

### Configuring GitHub Copilot in VS Code

#### Adding the VS Code Extension for GitHub Copilot

1. In the Visual Studio Marketplace, go to the page for the GitHub Copilot extension and select Install.
2. A pop-up dialog asks you to open VS Code. Select Open (Open).
3. In VS Code, in the Extensions tab: GitHub Copilot, select Install.
4. If you haven't previously authorized VS Code on your GitHub account, you will be prompted to log in to GitHub in VS Code. Select Log in to GitHub.

#### Enabling or Disabling GitHub Copilot in VS Code

1. In the bottom panel of the VS Code window, select the status icon and then select Enable or Disable.
2. When disabling GitHub Copilot, VS Code asks if you want to disable completions globally or for the language of the file you are currently editing.

- To disable GitHub Copilot completions globally, select Disable Completions.
- To disable GitHub Copilot completions for a specified language, select Disable Completions for LANGUAGE.

#### Enabling or Disabling Inline Suggestions in VS Code

1. In the File menu, select **Preferences** > **Settings**.
2. In the left panel of the Settings tab, select **Extensions** and then select **GitHub Copilot**.
3. In **Editor: Enable Automatic Completions**, select or clear the checkbox to enable or disable inline suggestions.

### Troubleshooting GitHub Copilot in VS Code

In VS Code, log files are useful for diagnosing connection issues. The GitHub Copilot extension stores log files in the standard log location for VS Code extensions. You can find the log files by opening the command palette and then typing **Developer: Open Log File** or **Developer: Open Extension Logs Folder**.

Errors may not be logged in the usual locations. If you find errors and nothing is in the logs, you can try viewing the logs of the process that runs VS Code and the extension. This process allows you to see Electron logs. To find these logs, select **Help > Toggle Developer Tools** in VS Code.

Network restrictions, firewalls, or proxies can cause issues when connecting to GitHub Copilot. If an issue occurs, follow these steps to open a new editor with relevant information that you can inspect or share with the support team:

1. Open the VS Code command palette and then do the following:

- For Mac, use Shift+Command+P.
- For Windows or Linux, use Ctrl+Shift+P.

2. Type Diagnostics and then select GitHub Copilot: Collect Diagnostics List.