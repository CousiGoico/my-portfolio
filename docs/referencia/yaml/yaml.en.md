---
title: "YAML - Fundamentos y sintaxis"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "yml"
tags:
  - "YAML"
  - "YML"
  - "Configuracion"
  - "DevOps"
description: "Indice ¿Qué es YAML? Características básicas Tipos de datos Estructuras de datos Comentarios Casos de uso Buenas prácticas Referencias ¿Qué es YAML? YAML (acrónimo recursivo de YAML Ain’t Markup Language) es un formato de serialización de datos legible por humanos. Se utiliza ampliamente en ficheros de configuración, en pipelines de CI/CD y en herramientas de infraestructura como código. Los archivos YAML tienen extensión .yaml o .yml y son ampliamente usados en herramientas como Docker, Kubernetes, GitHub Actions, Azure DevOps, Ansible, entre muchas otras."
---
## Index

1. [What is YAML?](#que-es-yaml)
2. [Basic Features](#caracteristicas-basicas)
3. [Data Types](#tipos-de-datos)
4. [Data Structures](#estructuras-de-datos)
5. [Comments](#comentarios)
6. [Use Cases](#casos-de-uso)
7. [Best Practices](#buenas-practicas)
8. [References](#referencias)

### What is YAML?

**[YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language)** (recursive acronym for *[YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) Ain't Markup Language*) is a human-readable data serialization format. It is widely used in configuration files, CI/CD pipelines, and in tools such as [infrastructure as code](../../otro/conceptos-tecnicos.md#infraestructura-como-codigo-iac).

[YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) files have extensions `.yaml` or `.yml` and are widely used in tools such as [Docker](../../otro/conceptos-tecnicos.md#docker), [Kubernetes](../../otro/conceptos-tecnicos.md#kubernetes), [GitHub](../../otro/conceptos-tecnicos.md#github) Actions, Azure [DevOps](../../otro/conceptos-tecnicos.md#devops), Ansible, among many others.

### Basic Features

- The extension can be `.yaml` or `.yml`.
- Comments are added with the character `#`.
- Keys and values are separated with the character `:`.
- Arrays are indicated with the characters `[` and `]` or with hyphens `-`.
- Text strings are enclosed in double quotes `"cadena"`, although in many cases they are optional.
- **Indentation** is fundamental: spaces (never tabs) are used to indicate hierarchy.

### Data Types

#### Strings (Text)

```
    # Sin comillas (válido cuando no hay caracteres especiales)
    nombre: Javier

    # Con comillas dobles
    nombre: "Javier Cousiño"

    # Con comillas simples
    mensaje: 'Hola, mundo!'

    # Cadena multilínea (conserva saltos de línea)
    descripcion: |
      Primera línea.
      Segunda línea.
      Tercera línea.

    # Cadena multilínea (pliega saltos de línea)
    descripcion: >
      Esta es una cadena
      que ocupa varias líneas
      pero se une en una sola.
```

#### Numbers

```
    # Entero
    edad: 30

    # Decimal
    precio: 19.99

    # Notación científica
    grande: 1.5e+6

    # Hexadecimal
    color: 0xFF0000
```

#### Booleans

```
    # Verdadero
    activo: true
    habilitado: yes
    encendido: on

    # Falso
    activo: false
    habilitado: no
    encendido: off
```

#### Null

```
    valor: null
    otro: ~
```

### Data Structures

#### Maps (objects/dictionaries)

A map associates keys with values:

```
    persona:
      nombre: Javier
      apellido: Cousiño
      edad: 38
      email: "javier@ejemplo.com"
```

#### Arrays (lists)

##### Block notation

```
    lenguajes:
      - C#
      - JavaScript
      - Python
      - Go
```

##### Inline notation (flow)

```
    lenguajes: [C#, JavaScript, Python, Go]
```

#### Arrays of objects

```
    empleados:
      - nombre: Ana
        puesto: Desarrolladora
        antiguedad: 3
      - nombre: Carlos
        puesto: DevOps
        antiguedad: 5
      - nombre: Marta
        puesto: QA
        antiguedad: 2
```

#### Nested maps

```
    base_datos:
      servidor:
        host: localhost
        puerto: 5432
      credenciales:
        usuario: admin
        contrasena: "secreto"
      opciones:
        pool_conexiones: 10
        timeout: 30
```

#### Combination of maps and arrays

```
    microservicios:
      - nombre: api-gateway
        puerto: 8080
        replicas: 3
        variables_entorno:
          - JWT_SECRET: "mi-secreto"
          - LOG_LEVEL: info
      - nombre: user-service
        puerto: 8081
        replicas: 2
```

### Comments

Comments in [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) start with `#` and can appear on any line:

```
    # Este es un comentario de bloque
    nombre: Javier  # Este es un comentario en línea

    # Configuración de la base de datos
    base_datos:
      host: localhost  # Cambiar en producción
      puerto: 5432
```

### Use Cases

#### Docker Compose

```
    version: '3.8'
    services:
      web:
        image: nginx:latest
        ports:
          - "80:80"
        volumes:
          - ./html:/usr/share/nginx/html
      db:
        image: postgres:15
        environment:
          POSTGRES_DB: mibd
          POSTGRES_USER: usuario
          POSTGRES_PASSWORD: contraseña
```

#### Kubernetes (Deployment)

```
    apiVersion: apps/v1
    kind: Deployment
    metadata:
      name: mi-aplicacion
    spec:
      replicas: 3
      selector:
        matchLabels:
          app: mi-aplicacion
      template:
        metadata:
          labels:
            app: mi-aplicacion
        spec:
          containers:
            - name: mi-aplicacion
              image: mi-imagen:1.0
              ports:
                - containerPort: 8080
```

#### GitHub Actions

```
    name: CI
    on:
      push:
        branches: [main]
    jobs:
      build:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
          - name: Compilar
            run: dotnet build
```

### Best Practices

- Always use **spaces** for indentation, never tabs.
- Maintain a **consistent indentation** (2 or 4 spaces).
- Use quotes for values that contain special characters (`:` `,` `[` `]` `{` `}` `#` `&` `*` `?` `|` `-` `<` `>` `=` `!` `%` `@` `` ` ``).
- Add comments to explain non-obvious configurations.
- Validate [YAML](../../otro/conceptos-tecnicos.md#yaml-yaml-aint-markup-language) files with tools such as [YAML Lint](https://www.yamllint.com/) before using them in production.
- Avoid anchors and aliases if they are not necessary, as they can make reading more difficult.

### References

- [Official YAML Specification](https://yaml.org/spec/)
- [YAML Lint - Online Validator](https://www.yamllint.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Kubernetes Documentation](https://kubernetes.io/es/docs/concepts/overview/)
- [GitHub Actions Syntax](https://docs.github.com/es/actions/writing-workflows/workflow-syntax-for-github-actions)