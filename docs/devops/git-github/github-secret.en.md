---
title: "Secret"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "Seguridad"
  - "Secretos"
description: "Los secretos pueden estar establecidos a nivel de repositorio u organización para posteriormente usarlos en GitHub Actions. Los secretos de usuario, organización y repositorios pueden ser establecidos para usarlos en Codespaces. Los secretos de entorno pueden ser usados también en GitHub actions. gh secret delete Definición Elimina un secreto en uno de los siguientes niveles: repositorio (por defecto): disponible para Actions o Dependabot en un repositorio. entorno: disponible para Actions en un entorno de despliegue en un repositorio."
---
Secrets can be set at the repository or organization level to be used later in [GitHub](../../otro/conceptos-tecnicos.md#github) Actions. User, organization, and repository secrets can be set to be used in Codespaces. Environment secrets can also be used in [GitHub](../../otro/conceptos-tecnicos.md#github) actions.

## gh secret delete

#### Definition

Deletes a secret at one of the following levels:

- repository (default): available for Actions or Dependabot in a repository.
- environment: available for Actions in a deployment environment in a repository.
- organization: available for Actions or Dependabot or Codespaces with an organization.
- user: available for Codespaces for your user.

#### Arguments

-a, –app: deletes the secret for a specific application {actions|codespaces|dependabot}.

-e, –env: deletes the secret for an environment.

-o, –org: deletes the secret for an organization.

-u, –user: deletes a secret for your user.

-R, –repo <[HOST/]OWNER/REPO>: selects another repository using the format [HOST/]OWNER/REPO.

#### Examples

```
        gh delete secret xxx
```

## gh secret list

#### Definition

Lists secrets at one of the following levels:

- repository (default): available for Actions or Dependabot in a repository.
- environment: available for Actions in a deployment environment in a repository.
- organization: available for Actions or Dependabot or Codespaces with an organization.
- user: available for Codespaces for your user.

#### Arguments

-a, –app: lists secrets for a specific application {actions|codespaces|dependabot}.

-e, –env: lists secrets for an environment.

-o, –org: lists secrets for an organization.

-u, –user: lists secrets for your user.

-R, –repo <[HOST/]OWNER/REPO>: selects another repository using the format [HOST/]OWNER/REPO.

#### Examples

```
    gh secret list
```

## gh secret set

#### Definition

Sets a value for a secret at one of the following levels:

- repository (default): available for Actions or Dependabot in a repository.
- environment: available for Actions in a deployment environment in a repository.
- organization: available for Actions or Dependabot or Codespaces with an organization.
- user: available for Codespaces for your user.

> ***NOTE:*** Organization and user secrets can optionally be restricted to a single repository.

> ***NOTE:*** Local secret values are encrypted before being sent to [GitHub](../../otro/conceptos-tecnicos.md#github).

#### Arguments

-a, –app: sets the application for a secret {actions|codespaces|dependabot}.

-b, –body: the value of the secret.

-e, –env: sets the secret for a deployment environment.

-f, –env-file: loads names and secret values from a dotenv-formatted file.

–no-store: prints the encrypted (base64) value stored in [GitHub](../../otro/conceptos-tecnicos.md#github).

-o, –org: sets the secret for an organization.

-r, –repos: list of repositories that can access user or organization secrets.

-u, –user: sets the secret for a user.

-v, –visibility: sets the visibility of an organization secret {all|private|selected}.

-R, –repo <[HOST/]OWNER/REPO>: selects another repository using the format [HOST/]OWNER/REPO.

#### Examples

```
        gh secret set MYSECRET

        gh secret set MYSECRET --body "$ENV_VALUE"

        gh secret set MYSECRET < myfile.txt
```