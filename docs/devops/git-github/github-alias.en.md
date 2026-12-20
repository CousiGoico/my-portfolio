---
title: "Alias"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github"
tags:
  - "GitHub"
  - "CLI"
description: "Los alias se pueden usar para crear atajos para comandos gh o para componer múltiples comandos. gh alias delete Definición Elimina el alias. Sintaxis gh alias delete {<alias> | --all} [flags] Argumentos – all: elimina todos los alias. Ejemplos gh alias delete --all gh alias import Definición Importa alias desde un fichero YAML. Los alias deben ser definidos como un mapa en el YAML, donde las claves representan los alias y los valores representan las expansiones."
---
Aliases can be used to create shortcuts for gh commands or to compose multiple commands.

## gh alias delete

#### Definition

Deletes the alias.

#### Syntax

```
    gh alias delete {<alias> | --all} [flags]
```

#### Arguments

– all: deletes all aliases.

#### Examples

```
    gh alias delete --all
```

## gh alias import

#### Definition

Imports aliases from a [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) file. Aliases must be defined as a map in the [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language), where the keys represent the aliases and the values represent the expansions.

```
    bugs: issue list --label=bug
    igrep: '!gh issue list --label="$1" | grep "$2"'
    features: |-
        issue list
        --label=enhancement
```

Use “-” to read aliases (in [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) format) from standard input.

> ***NOTE***: The output of the gh "alias list" command can be used to generate a [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) file containing your aliases, which you can use to import them from one machine to another. Run "gh help alias list" for more information.

#### Syntax

gh alias import [ | -] [flags]

#### Arguments

–clobber: overwrites an existing alias with the same name.

#### Examples

```
    gh alias import aliases.yml
```

## gh alias list

#### Definition

Shows all aliases configured for use.

#### Syntax

```
    gh alias list
```

#### Arguments

#### Examples

```
    gh alias list
```

## gh alias set

#### Definition

Defines a word that will be expanded to a gh command when invoked.

The expansion must specify additional arguments and flags. If the expansion includes markers such as “$1”, extra arguments must follow the alias to be inserted appropriately.

Use “-” as the expansion argument to read the expansion string from standard input.

If the expansion begins with “!” or if “–shell” is provided, the expansion is a shell expression that will be evaluated through the “sh” interpreter when the alias is invoked. This allows chaining multiple commands via piping and redirection.

#### Syntax

```
    gh alias set <alias> <expansion> [flags]
```

#### Arguments

–clober: overwrites the alias with the same name.

-s, –shell: defines an alias to be passed through the shell interpreter.

#### Examples

```
    gh alias set pv 'pr view' // gh pv -w 123

    gh alias set bugs 'issue list --label=bugs' // gh bugs

    gh alias set homework 'issue list --assignee @me' // gh homework
```