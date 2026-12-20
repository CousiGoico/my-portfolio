---
title: "Fundamentos RESTFul"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "dotnet"
tags:
  - ".NET"
  - "REST"
  - "API"
description: "Verbos HTTP Usa correctamente cada uno de los verbos HTTP. GET: solicitud de recursos. POST: creación de nuevos recursos. PUT: actualización de recursos en su totalidad. PATCH: actualiza parcialmente un recurso. DELETE: elimina un recurso. HEAD: consulta los metadatos de un recurso. CONNECT: consulta la conectividad. OPTIONS: consulta las opciones de una URL. TRACE: realize un tests de conexión con el recurso. Códigos HTTP 1XX: respuestas informativas. 2XX: peticiones correctas. 3XX: redirecciones. 4XX: errores de cliente. 5XX: errores de servidor. Versionado del servicio Es importante mantener un versionado de tu API, de tal manera, que tenga las siguientes cualidades:"
---
## HTTP Verbs [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto)

Use each of the HTTP verbs correctly.

- GET: request for resources.
- POST: creation of new resources.
- PUT: full update of resources.
- PATCH: partial update of a resource.
- DELETE: deletion of a resource.
- HEAD: [query](../../otro/conceptos-tecnicos.md#query-consulta) the metadata of a resource.
- CONNECT: [query](../../otro/conceptos-tecnicos.md#query-consulta) connectivity.
- OPTIONS: [query](../../otro/conceptos-tecnicos.md#query-consulta) the options of a [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme).
- TRACE: perform a connection test with the resource.

## HTTP Status Codes [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto)

- 1XX: informational responses.
- 2XX: successful requests.
- 3XX: redirections.
- 4XX: client errors.
- 5XX: server errors.

## API Versioning ([API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programación-de-aplicaciones))

It is important to maintain versioning for your [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programación-de-aplicaciones), so that it has the following qualities:

- Backward compatibility: this way, someone using an older version of your [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) won't break.
- Evolution and development: allows the development team to evolve or advance the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) without having to modify existing elements.
- Deprecation: you can officially and simply indicate that a method has become obsolete and unnecessary.

## Routes

In routes, use nouns and plural names in lowercase. Do not use verbs that determine the action, since that is the role of the verb.

Incorrect

```
    POST https://api.es/v1/createStudent
```

Correct

```
    POST https://api.es/v1/students
```

## Filtering and Pagination

Good practices indicate that both for filtering and pagination, you should use [query](../../otro/conceptos-tecnicos.md#query-consulta) strings (QueryStrings).

```
    GET https://api.es/students?first_name=Javier&sort=first_name&order=desc&offset=50&limit=50
```

## URL Patterns

- All resources

  ```
    GET /students
  ```
- Specific resource

  ```
    GET /students/{id}
  ```
- Get resources based on a higher level

  ```
    GET /teachers/{id}/students
  ```
- Create a new lower-level resource

  ```
    POST /teachers/{id}/students
  ```
- Update a lower-level resource

  ```
    PUT /teachers/{id}/students/{id_student}
  ```
- Delete a lower-level resource

  ```
    DELETE /teachers/{id}/students/{id_student}
  ```

## Security

- Limits: set limits on calls to the [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones).
- Gateways: gateways can be used for traffic control and analysis.
- HTTPS: secure and encrypted connection.
- [Authentication](../../otro/conceptos-tecnicos.md#autenticacion) and authorization: implementation of a security level to authenticate and authorize the call.

## References

[Medium](https://medium.com/@diego.coder/introducci%C3%B3n-a-las-apis-rest-6b3ad900acc9)
[CodingNetworks](https://codingnetworks.blog/es/que-es-un-api-rest-fundamentos-para-ingenieros-de-redes/)
[Medium](https://medium.com/codenx/understanding-the-lesser-known-http-methods-head-options-trace-and-connect-af4311e63781)
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)