---
title: "Microsoft Entra"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Seguridad"
  - "Identidad"
description: "Tipos Las entidades de servicio pueden ser de dos tipos: Aplicación: es la representación local o la instancia de aplicación de un objeto de aplicación global en un único inquilino o directorio. Se crea en cada inquilino donde se usa la aplicación y hace referencia al objeto de aplicación único global. Define lo que la aplicación puede hacer en el inquilino específico, quién puede acceder a la aplicación y a qué recursos tiene acceso la aplicación. Identidad administrada: representa una identidad administrada. Proporciona una identidad que usan las aplicaciones al conectarse a los recursos que admiten la autenticación de Microsoft Entra. Se les puede conceder acceso y permisos, pero no se pueden actualizar ni modificar directamente. Heredada: puede tener credenciales, nombres de entidad de servicio, direcciones URL de respuesta y otras propiedades. No tiene registro de aplicación asociado. Sólo se puede usar en el inquilino en el que se creó. PERMISOS Permisos delegados: el usuario o un administrador dan su consentimiento para los permisos que la aplicación requiere. A la aplicación se le delega el permiso para actuar como el usuario que inició sesión al realizar llamadas al recurso de destino. Acceso exclusivo de aplicación: los susan las aplicaciones que se ejecutan sin la presencia de un usuario. Sólo los puede otorgar un adminsitrador. CONSENTIMIENTOS Consentimiento del usuario estático: debe especificar todos los permisos que necesita en la configuración de la aplicación. Si no tiene consentimiento, Microsoft Entra pedirá al usuario que proporcione su consentimiento en ese momento. Una aplicación tiene que solicitar todos los permisos que podría necesitar tras el primer inicio de sesión. La aplicación tiene que conocer por adelantado los recursos a los que va a tener acceso. Consentimiento del usuario incremental y dinámico: puede solicitar un conjunto mínimo de permisos por adelantado y solicitar más con el tiempo, a medida que el cliente use características de aplicación adicionales. El consentimiento incremental o dinámico solo se aplica a los permisos delegados y no a los permisos de acceso exclusivo. Consentimiento del administrador: garantiza que los administradores dispone de algunos controles adicionales antes de autorizar a las aplicaciones o a los usuarios el acceso a datos con privilegios eleveados de la organización. Cosnentimiento de usuario individual: una aplicación puede solicitar los permisos que necesita mediante el parámetro de consulta del ámbito. El parámetro scope es una lista separada por espacios que incluye los permisos delegados que la app solicita. Cada permiso se indica anexando el valor del permiso al identificador del recurso. Graphics"
---
## Types

Service principal entities can be of two types:

- Application: it is the local representation or instance of a global application object in a single tenant or directory. It is created in each tenant where the application is used and refers to the global unique application object. It defines what the application can do in the specific tenant, who can access the application, and what resources the application has access to.
- Managed identity: represents a managed identity. It provides an identity that applications use when connecting to resources that support [authentication](../../otro/conceptos-tecnicos.md#autenticacion) from [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra). It can be granted access and permissions, but cannot be updated or modified directly.
- Inherited: can have credentials, service principal names, response [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) addresses, and other properties. It does not have an associated application registration. It can only be used in the tenant where it was created.

## Permissions

- Delegated permissions: the user or an administrator grants consent for the permissions the application requires. The application is delegated the permission to act as the signed-in user when making calls to the target resource.
- Application-only access: used by applications that run without the presence of a user. Only an administrator can grant this.

## Consents

- Static user consent: you must specify all the permissions the application needs in the application's configuration. If no consent is provided, [Microsoft Entra](../../otro/conceptos-tecnicos.md#microsoft-entra) will prompt the user to provide consent at that moment.
  - An application must request all the permissions it might need after the first sign-in.
  - The application must know in advance the resources it will have access to.
- Incremental and dynamic user consent: you can request a minimal set of permissions upfront and request more over time as the client uses additional application features. Incremental or dynamic consent only applies to delegated permissions and not to application-only permissions.
- Admin consent: ensures that administrators have some additional controls before authorizing applications or users access to elevated organizational data.
- Individual user consent: an application can request the permissions it needs through the [scope](../../otro/conceptos-tecnicos.md#query-consulta) query parameter. The scope parameter is a space-separated list that includes the delegated permissions the app requests. Each permission is indicated by appending the permission value to the resource identifier.

## Graphics

> Note: The images for this article are pending addition to the repository.