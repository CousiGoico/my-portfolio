---
title: "Customization"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Personalizacion"
description: "Contenido Archivo de mantenimiento de la comunidad Tipos de archivo admitidos Crear un repositorio para archivos predeterminados Perfiles de comunidad Usar la lista de verificación del perfil de comunidad README Acerca de los archivos README Código de conducta Agregar un código de conducta mediante una plantilla Agregar un código de conducta manualmente Recursos de soporte Licencia Incluir una licencia Política de seguridad Agregar una política de seguridad Configurar tu dirección de correo electrónico de confirmación Configuración del e-mail de confirmación Configuración del e-mail de Git Maneras de hacer tu perfil más accesible Referencias Archivo de mantenimiento de la comunidad Los archivos predeterminados de mantenimiento de la comunidad CONTRIBUTING.md constituyen un conjunto de archivos predefinidos que proporcionan instrucciones y plantillas para mantener un proyecto de código abierto correcto y colaborativo. Estos archivos te permiten automatizar y estandarizar varios aspectos del desarrollo y la interacción con la comunidad de tu proyecto, promoviendo la transparencia, los procedimientos recomendados y la colaboración."
---
## Content

- [Community Maintenance File](#archivo-de-mantenimiento-de-la-comunidad)
  - [Supported File Types](#tipos-de-archivo-admitidos)
  - [Create a Repository for Default Files](#crear-un-repositorio-para-archivos-predeterminados)
- [Community Profiles](#perfiles-de-comunidad)
  - [Use the Community Profile Checklist](#usar-la-lista-de-verificacion-del-perfil-de-comunidad)
- [README](#readme)
  - [About README Files](#acerca-de-los-archivos-readme)
- [Code of Conduct](#codigo-de-conducta)
  - [Add a Code of Conduct Using a Template](#agregar-un-codigo-de-conducta-mediante-una-plantilla)
  - [Add a Code of Conduct Manually](#agregar-un-codigo-de-conducta-manualmente)
- [Support Resources](#recursos-de-soporte)
- [License](#licencia)
  - [Include a License](#incluir-una-licencia)
- [Security Policy](#politica-de-seguridad)
  - [Add a Security Policy](#agregar-una-politica-de-seguridad)
  - [Configure Your Verification Email Address](#configurar-tu-direccion-de-correo-electronico-de-confirmacion)
    - [Verification Email Configuration](#configuracion-del-e-mail-de-confirmacion)
    - [Git Email Configuration](#configuracion-del-e-mail-de-git)
- [Ways to Make Your Profile More Accessible](#maneras-de-hacer-tu-perfil-mas-accesible)
- [References](#referencias)

## Community Maintenance File

The default community maintenance files `CONTRIBUTING.md` are a set of predefined files that provide instructions and templates for maintaining an open source project correctly and collaboratively. These files allow you to automate and standardize various aspects of development and interaction with your project's community, promoting transparency, best practices, and collaboration.

Anyone who creates a pull request or issue in a repository that does not have its own file `CONTRIBUTING.md` will see a link in the default repository file `CONTRIBUTING.md` of `.github`. However, if a repository has files in its own folder `.github/ISSUE_TEMPLATE`, including issue templates or a file `_config.yml`, the content of the default folder `.github/ISSUE_TEMPLATE` will not be used. This allows repository maintainers to override the default files with repository-specific templates or content.

> Note
>
> Storing files in the `.github` repository allows you to make changes to the defaults in one place. Additionally, these files will not appear in the file browser or the history of [Git](../../otro/conceptos-tecnicos.md#git) for individual repositories, and they are not included in their clones, packages, or downloads.

### Supported File Types

- CODE\_OF\_CONDUCT.md: defines the standard rules for participating in a community.
- CONTRIBUTING.md: indicates how people should contribute to the project.
- Discussion category forms: customize the templates available for community members to use when opening new discussions in the repository.
- FUNDING.yml: shows a sponsor button in the repository to increase the visibility of the open source project's funding options.
- GOVERNANCE.md: allows users to know how the project is governed.
- Issue and pull request templates and config.yml: customize and standardize the information you want contributors to include when opening issues and pull requests in the repository. If an issue template sets a label, that label must be created in the `.github` repository and all repositories where the template is used.
- SECURITY.md: provides instructions for reporting a security vulnerability in the project and a description with a hyperlink to the file.
- SUPPORT.md: allows users to know ways to get help with the project.

### Create a Repository for Default Files

1. In the top right corner of any page, select + and then click on `Nuevo repositorio`.
2. Use the dropdown menu `Propietario` and select the organization or personal account for which you want to create default files.
3. In the field `Nombre del repositorio`, write `.github`.
4. Optionally, in the field `Descripción`, type a description.
5. Make sure the repository status is set to `Público`. A default files repository cannot be private.
6. Select `Initialize this repository with a README` (Initialize this repository with a README file).
7. Click on `Create repository` (Create repository).
8. In the repository, create one of the supported community status files. Issue templates and their configuration file must be in a folder named `.github/ISSUE_TEMPLATE`. All other supported files can be in the root of the repository, the folder `.github`, or the folder `docs`.

## Community Profiles

Repository maintainers can review the community profile of their public repositories to know how they can help grow their community and support contributors. Contributors can view the community profile of a public repository to see if they want to contribute to the project.

### Use the Community Profile Checklist

You can use the community guidelines checklist to see if your project meets the recommended community guidelines to help people use and contribute to your project. If a project does not have one of the recommended files, you can click the Add button to draft and submit a file.

You can create a security policy to give instructions to people on how to report security vulnerabilities in your project.

For the templates to appear with a mark in the community profile checklist, issue templates must be in the folder `.github/ISSUE_TEMPLATE` and contain valid keys `name:` and `about:` in the TAML preamble text (in the case of issue templates defined in .md files) or valid keys `name:` and `description:` (in the case of issue forms defined in files `.yml`).

## README

### About README Files

A README file in a repository is usually used to communicate important information about your project. A README file, along with a repository license, a citation file, contribution instructions, and a code of conduct, communicates your project's expectations and helps you manage contributions.

A README file is usually the first thing a visitor will see when entering your repository. README files typically include information about:

- What the project does.
- Why the project is useful.
- How users can get started with the project.
- Where users can get help with your project.
- Who maintains and contributes to the project.

If you create a README file in the directory `.github`, at the root or in the directory `docs`, [GitHub](../../otro/conceptos-tecnicos.md#github) will expose it to visitors of your repository. If you have more than one README file, they will be displayed in the following order:

1. directory `.github`
2. project root directory
3. directory `docs`

If you add a README file to the root of a public repository with the same name as your username, that README will appear automatically on your profile page.

## Code of Conduct

A code of conduct defines the rules for participating in a community. It describes the procedures for handling issues among community members in your projects.

Before adopting a code of conduct for your project:

- Research different codes of conduct designed for open source projects. Choose one that reflects the standards of your community.
- Carefully consider whether you are willing to enforce it and can do so.

Your code of conduct will be available in any form, but the "Code of Conduct" will only be marked as complete in your repository's community profile if you use a template.

### Add a Code of Conduct Using a Template

[GitHub](../../otro/conceptos-tecnicos.md#github) offers templates for common codes of conduct to help you quickly add a code of conduct for your project.

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the repository's main page.
2. Above the file list, select the Add file dropdown menu and then click on `Create new file`.
3. In the file name field, write CODE\_OF\_CONDUCT.md.
4. Select Choose a code of conduct template.
5. On the left side of the page, select a code of conduct to preview and add to your project.
6. On the right side of the page, complete the fields to fill the selected code of conduct with the appropriate information.
7. Click on Review and submit.
8. Review the contents of the code of conduct in the text area.
9. Click on Confirm changes… .
10. In the "Commit message" field, write a short and meaningful message that describes the change you made to the file.
11. Below the commit message fields, decide whether you want to add your commit to the current branch or a new branch.
12. Click on Confirm changes or Propose changes.

### Add a Code of Conduct Manually

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the repository's main page.
2. Above the file list, select the Add file dropdown menu and then click on `Create new file`.
3. In the file name field, type the name and extension of the file.

   - To have the code of conduct appear as visible in the root directory of the repository, write CODE\_OF\_CONDUCT in the file name field.
   - To have the code of conduct appear as visible in the docs directory of the repository, write docs/CODE\_OF\_CONDUCT.
   - To have the code of conduct appear as visible in the .[github](../../otro/conceptos-tecnicos.md#github) directory of the repository, write .[github](../../otro/conceptos-tecnicos.md#github)/CODE\_OF\_CONDUCT.
4. In the new file, add your custom code of conduct.
5. Click on Confirm changes…
6. In the "Commit message" field, write a short and meaningful message that describes the change you made to the file.
7. Below the commit message fields, decide whether you want to add your commit to the current branch or a new branch.
8. Click on Confirm changes or Propose changes.

## Support Resources

To direct users to specific support resources, you can add a file `SUPPORT` to the root folder `docs` or `.github` of the repository.

## License

If you include a detectable license in your repository, people who visit your repository will see it at the top of the repository page. Open source licenses allow others to use, modify, and distribute the project in your repository.

### Include a License

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the repository's main page.
2. Above the file list, select the dropdown menu `Add file` and then click on + `Create new file`.
3. In the file name field, write `LICENSE` or `LICENSE.md` (all in uppercase).
4. In the file name, click on `Elegir una plantilla de licencia`.
5. On the left side of the page, in `Agregar una licencia a tu proyecto`, review the available licenses, then select a license from the list.
6. Click on `Review and submit`.
7. Click on __I18N
8. In the field of `Mensaje de confirmación`, write a short and meaningful commit message that describes the change you made to the file.
9. Below the commit message fields, decide whether you want to add your commit to the current branch or a new branch.
10. If you have more than one email address associated with your account on , click on the email address dropdown menu and select the one you want to use as the creator's email address for [Git](../../otro/conceptos-tecnicos.md#git).
11. Click on `Confirmar cambios` or `Proponer cambios`.

## Security Policy

If you want to provide others with instructions on how to report security vulnerabilities in the project, you can add a file `SECURITY.md` to the root, the documents `docs` or the folder `.github` of the repository.

When someone reports a security vulnerability in the project, they can use [GitHub](../../otro/conceptos-tecnicos.md#github) Security Advisories to disclose, fix, and publish information about it.

### Add a Security Policy

1. On [GitHub](../../otro/conceptos-tecnicos.md#github), navigate to the repository's main page.
2. In the repository name, click on `Seguridad`. If you cannot see the `Seguridad` tab, select the dropdown menu and then click on `Seguridad`.
3. In the left sidebar, in `Informes`, click on `Política`.
4. Click on `Iniciar configuración`.
5. In the new file `SECURITY.md`, add information about the supported versions of the project and how to report a vulnerability.
6. Click on Confirm changes… .
7. In the "Commit message" field, write a short and meaningful message that describes the change you made to the file.
8. If you have more than one email address associated with your account on , click on the email address dropdown menu and select the one you want to use as the creator's email address for [Git](../../otro/conceptos-tecnicos.md#git).
9. Below the commit message fields, decide whether you want to add your commit to the current branch or a new branch.
10. Click on Confirm changes or Propose changes.

### Disclose Vulnerability

It is an area where collaboration between vulnerability reporters, such as security researchers and project maintainers, is very important. Both parties should work together from the moment a potentially harmful security vulnerability is found, until the vulnerability is disclosed to the world, ideally with a patch available.

The initial report of a vulnerability is made privately, and the full details are only published once the maintainer has acknowledged the problem, and ideally made the remediations or a patch available, sometimes with a delay to allow more time for the patches to be installed.

#### Best Practices for Vulnerability Reporters

It is a good practice to report vulnerabilities privately to maintainers. As a vulnerability reporter, we recommend you avoid:

- Publicly disclosing the vulnerability without giving maintainers the opportunity to remediate it.
- Bypassing maintainers.
- Disclosing the vulnerability before a fixed version of the code is available.
- Waiting to be compensated for reporting an issue, where there is no public reward program.

#### Best Practices for Maintainers

Maintainers should disclose vulnerabilities in a timely manner. If there is a security vulnerability in your repository, we recommend:

- Treat the vulnerability as a security issue rather than a simple error, both in your response and in your disclosure.
- Acknowledge the receipt of the vulnerability report as quickly as possible, even if immediate resources for investigation are not available. This sends the message that you are quick to respond and act, and sets a positive tone for the rest of the interaction between you and the vulnerability reporter.
- Involve the vulnerability reporter when verifying the impact and validity of the report. It is likely that the vulnerability reporter has already spent time considering the vulnerability in a variety of scenarios, some of which may not have been considered by themselves.
- Remediate the issue in the way that best suits you, carefully considering any concerns and advice provided by the vulnerability reporter. Often, the vulnerability reporter will have knowledge of certain edge cases and remediation scenarios that are easy to miss without a security research background.
- Always acknowledge the vulnerability reporter when you credit the discovery.
- Try to publish a solution as soon as possible.
- Ensure that the broader ecosystem is aware of the problem and its remediation when you disclose the vulnerability. It is not uncommon to see cases where a security issue recognized in the development branch of a project is resolved, but the commit or the subsequent version is not explicitly marked as a security fix or release. This can cause problems with intermediate consumers.

### Configure Your Verification Email Address

[GitHub](../../otro/conceptos-tecnicos.md#github) uses your verification email address to associate those verifications with your [GitHub](../../otro/conceptos-tecnicos.md#github) account. You can choose the email address that will be associated with the verifications you upload from the command line and the web-based [Git](../../otro/conceptos-tecnicos.md#git) operations you perform.

> Note
>
> If you want to keep your email address private, you can use the noreply email address provided by [GitHub](../../otro/conceptos-tecnicos.md#github).

#### Verification Email Configuration

1. In the top right corner of any page on [GitHub](../../otro/conceptos-tecnicos.md#github), click on your profile photo and then on `Configuración`.
2. In the `Acceso` section of the sidebar, click on `Correos electrónicos`.
3. In `Agregar dirección de correo electrónico`, write your email address and click on `Agregar`.
4. Verify the email address.
5. In the dropdown menu `Dirección de correo electrónico principal`, select the address you want to associate with your web-based [Git](../../otro/conceptos-tecnicos.md#git) operations.

#### Git Email Configuration

1. Open [Git](../../otro/conceptos-tecnicos.md#git) Bash.
2. Configure an email address in [Git](../../otro/conceptos-tecnicos.md#git).

   ```
    git config --global user.email "YOUR_EMAIL"
   ```
3. Confirm that you have correctly set the email address in [Git](../../otro/conceptos-tecnicos.md#git):

   ```
    $ git config --global user.email
    email@example.com
   ```
4. Add the email address to your account on [GitHub](../../otro/conceptos-tecnicos.md#github), so that the verifications are attributed to you and appear in your contribution graph.

## Ways to Make Your Profile More Accessible

## References

[GitHub docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository)

[OpenSurce - Code of conduct](https://opensource.guide/code-of-conduct/)

[OpenSurce - Building communities](https://opensource.guide/building-community/)

[GitHub security](https://docs.github.com/es/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/about-coordinated-disclosure-of-security-vulnerabilities#about-reporting-and-disclosing-vulnerabilities-in-projects-on-github)

[OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html#commercial-and-open-source-software)

[GitHub - Blog](https://github.blog/developer-skills/github/5-tips-for-making-your-github-profile-page-accessible/)