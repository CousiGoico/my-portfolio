---
title: "Azure DevOps Configuration"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure-devops"
tags:
  - "Azure"
  - "DevOps"
  - "Configuracion"
description: "Los recursos se configuran en los siguientes niveles: Persona actual registrada Equipo Proyecto Organización Las opciones a configurar dependen del grupo de seguridad o rol administrativo. Configuración de usuario Los colaboradores individuales podrán: Establecer sus preferencias Habilitar características en versión preliminar Administrar sus favoritos y notificaciones Rol de administrador de equipo y administración de equipos Configuran los recursos del equipo, es decir, herramientas y paneles de Agile. Dichos usuarios deben ser administradores del equipo o administradores del proyecto en el que está dicho equipo."
---
Resources are configured at the following levels:

- Registered current user
- Team
- Project
- Organization

The options to configure depend on the security group or [role](../../otro/conceptos-tecnicos.md#rol).

## User Configuration

Individual contributors can:

- Set their preferences
- Enable preview features
- Manage their favorites and notifications

## Team Administrator and Team Management

They configure team resources, that is, tools and Agile dashboards. These users must be team administrators or project administrators for the team.

#### Tasks performed by the team administrator

- Team Profile
  - Add users to a specific project or team.
  - Add team administrators.
- Dashboards
  - Set work in progress levels.
  - Show errors on work in progress dashboards.
  - Set working days.
  - Configuration of area path settings.
  - Selection of active iteration paths (sprints).
  - Definition of work item templates.
  - Create dashboards.
  - Manage dashboard permissions.
- Notifications
  - Manage team-level notifications.

`Cuando se crea un equipo se crea a su vez un panel. Los permisos predeterminados permiten a los miembros del equipo crear y editar paneles para su equipo.`

## Project Administrator and Project Manager Role

They configure resources for a project and manage permissions at the project level. They can also configure team options.

#### Tasks performed by the project administrator

- General
  - Set the project description.
  - Change project visibility (public or private).
- Services
  - Enable or disable a service (Boards, Repos, Pipelines, Test Plans, Artifacts).
- Teams
  - Add another team and team members.
  - Add a team administrator.
- Security
  - Add a user to a project.
  - Add a team administrator.
  - Request an increase in permission levels.
  - Search for a project administrator.
  - Change project-level permissions.
  - Set object-level permissions.
  - Grant or restrict permissions to select tasks.
  - Set dashboard permissions.
  - Set Wiki permissions.
  - Set comment permissions.
  - Set build and release permissions.
- Notifications
  - Manage project-level notifications.
- Service Links
  - Configure service links.
- Dashboards
  - Set default dashboard permissions.
  - Define area path settings.
  - Define iteration or sprint paths.
- Build and Release (agent groups, version)
  - Manage agent queues and agent groups.
  - Manage service connections.
  - Manage groups and deployment groups.
  - Set retention policies.
- Repositories, code version control
  - Create additional [Git](../../otro/conceptos-tecnicos.md#git) repositories.
  - Set [Git](../../otro/conceptos-tecnicos.md#git) repository permissions.
  - Set TFVC repository permissions.
  - Manage branch policies.
  - Add Check-In policies for Team Foundation (TFVC) version control.
- Testing
  - Set test retention policies.
  - Manage test-related permissions at the project level.
  - Set area path-level test permissions.
- Wiki
  - Create a wiki for the project.
  - Publish a [Git](../../otro/conceptos-tecnicos.md#git) repository in a wiki.
  - Manage Readme and Wiki permissions.
- Extensions
  - Request a Marketplace extension.
- Team Configuration
  - Administration and configuration of team tools.
  - Manage notifications.
- [GitHub](../../otro/conceptos-tecnicos.md#github) Connections
  - Connect Azure Boards with [GitHub](../../otro/conceptos-tecnicos.md#github).
  - Install and configure Azure Boards app for [GitHub](../../otro/conceptos-tecnicos.md#github).
  - Link commits, pull requests, and issues from [GitHub](../../otro/conceptos-tecnicos.md#github) to work items.
- Service Connections
  - Manage service connections in Azure Pipelines

`Los colaboradores individuales y los administradores de proyectos pueden solicitar quese instale una extensión de Marketplace. Solo los miembros del grupo Administradoresde colecciones de proyectos pueden responder a estas solicitudes e instalar extensionesrealmente.`

## Project Collection Administrator and Project Collection Manager Role

They configure resources for all projects defined for an organization or collection. They perform all tasks for adding projects, managing projects, and managing permissions for the collection, a project, a team, or an item.

#### Tasks performed by the project collection administrator

- Preview Features
  - Administration and enabling of preview features.
- General Information
  - Add and manage organization information.
  - Billing configuration.
- Projects
  - Add and manage projects.
  - Add users to projects.
  - Save project data.
- Users
  - Add and manage users.
  - Add external users.
  - Remove users.
- Billing (all billing is managed through Azure)
  - Billing configuration.
  - Try Azure Test Plans for free.
  - Pay-per-user (basic).
  - Buy parallel work items.
  - Add a user to make purchases.
- Audit
  - Access, export, and filter audit logs.
  - Create audit flow.
- Global Notifications
  - Manage collection-level notifications.
- Usage
  - Monitor usage.
- Extensions
  - Install and manage Marketplace extensions.
  - Approve extensions.
  - Grant permissions to manage extensions.
  - Uninstall or disable extensions.
- Security: Policies
  - Manage application access policies.
  - Add external users.
  - Disable access request policy.
  - Restrict users from creating new organizations with Azure Active Directory policy.
  - Prevent team and project administrators from inviting new users.
  - Enable conditional access or Multi-Factor Authentication.
- Security: Permissions
  - Find the organization owner.
  - Find a project collection administrator.
  - Add administrators, set organization-level permissions.
  - Add Azure Active Directory groups.
  - Connect to Azure Active Directory.
  - Set permissions to manage extensions.
  - Manage conditional access.
- Dashboards: Process
  - Customize a project.
  - Add and manage processes.
- Pipelines: Build and Release
  - Set retention policies.
  - Set resource limits for pipelines.
  - Add and manage agent groups.
  - Add and manage deployment groups.
- Artifact Storage
  - Delete and recover packages in Azure Artifacts.
  - Consume artifact storage.