---
title: "Ruleset"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "Rules"
description: "gh ruleset Los conjuntos de reglas de repositorio son una forma de definir un conjunto de reglas que se aplican a un repositorio. Estos comandos le permiten ver información sobre ellos. Argumentos -R, –repo <[HOST/]OWNER/REPO>: selecciona otro repositorio usando el formato [HOST/]OWNER/REPO. gh ruleset check Definición Ver información sobre las reglas de GitHub que se aplican a una rama determinada. Se mostrarán las reglas que se aplicarían a una sucursal con ese nombre."
---
## gh ruleset

Repository rule sets are a way to define a set of rules that apply to a repository. These commands allow you to view information about them.

#### Arguments

-R, –repo <[HOST/]OWNER/REPO>: selects another repository using the format [HOST/]OWNER/REPO.

## gh ruleset check

#### Definition

View information about the [GitHub](../../otro/conceptos-tecnicos.md#github) rules that apply to a specific branch.

The rules that would apply to a branch with that name will be shown.

The –default flag can be used to view the rules that apply to the default branch of the repository.

#### Syntax

```
        gh ruleset check [<branch>] [flags]
```

#### Arguments

–default: checks the rules for the default branch.

-w, –web: opens the rules in the browser.

#### Examples

```
        gh ruleset check

        gh ruleset check my-branch --repo owner/repo

        gh ruleset view 23 --repo owner/repo
```

## gh ruleset list

#### Definition

Lists the [GitHub](../../otro/conceptos-tecnicos.md#github) rule sets for a repository or organization.

Your [token](../../otro/conceptos-tecnicos.md#token) must have the admin:org scope to use the –org flag, which can be granted by running “gh auth refresh -s admin:org”.

#### Syntax

```
        gh ruleset view 23 --repo owner/repo
```

#### Arguments

-L, –limit : maximum number of rules to list.

-o, –org : organization to show the rules for.

-p, –parents: include the rules from the parents.

-w, –web: opens the rules in the browser.

#### Examples

```
        gh ruleset list

        gh ruleset list --repo owner/repo --parents

        gh ruleset list --org org-name
```

## gh ruleset view

#### Definition

View information about a [GitHub](../../otro/conceptos-tecnicos.md#github) rule set.

If no identifier is provided, an interactive prompt will be used to choose the rule set you want to view.

#### Syntax

```
        gh ruleset view [<ruleset-id>] [flags]
```

#### Arguments

-o, –org : organization to show the rules for.

-p, –parents: include the rules from the parents.

-w, –web: opens the rules in the browser.

#### Examples

```
        gh ruleset view

        gh ruleset view --no-parents

        gh ruleset view 43

        gh ruleset view 23 --repo owner/repo

        gh ruleset view 23 --org my-org
```