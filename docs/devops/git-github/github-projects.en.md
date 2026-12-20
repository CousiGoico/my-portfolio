---
title: "Gestiona tu trabajo con GitHub Projects"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "github-foundations"
tags:
  - "GitHub"
  - "Projects"
description: "Projects en comparación con Projects (clásico) Projects en comparación con Projects (clásico) Proyectos Projects(clásico) Tablas y paneles Paneles, listas, diseño de escala de tiempo Boards Data Ordena, clasifica y agrupa elementos por campos personalizados, como texto, número, fecha, iteración y selección única Columnas y tarjetas Información detallada Crea objetos visuales para ayudar a comprender el trabajo mediante gráficos históricos y actuales con proyectos Barra de progreso Automatización Usa los valores preestablecidos de GraphQL API, Acciones y Columna para administrar el proyecto Configura los valores preestablecidos de columna para cuando se agregan, editan o cierran problemas y solicitudes de incorporación de cambios (PR) Listas completas de mejoras de Projects Tablas y paneles Planeación y seguimiento del trabajo en una vista de tabla o panel Clasificación, ordenación y agrupación dentro de una tabla mediante cualquier campo personalizado Creación de problemas de borrador con descripciones detalladas y metadatos Materialización de cualquier perspectiva con filtrado tokenizado y vistas guardadas Personalización de tarjetas y agrupación en paneles de Projects Actualizaciones de Projects en tiempo real e indicadores de presencia de usuario Data Definición de campos personalizados del tipo: texto, número, fecha, iteración y selección única Configuración de iteraciones con intervalos de fechas flexibles y saltos para representar los sprints, ciclos u hoja de ruta trimestral Visualización de solicitudes de incorporación de cambios vinculadas y revisores en las vistas de tabla y panel Conclusión Creación y configuración de gráficos de barras, columnas, líneas y áreas apiladas personalizados Uso de funciones de agregación como sum, count, average, min y max para obtener la información adecuada Conservación de gráficos y uso compartido de estos con una dirección URL para que todos los usuarios estén al tanto Automatización GraphQL ProjectsV2 API Ámbitos del proyecto de aplicación de GitHub Eventos de webhooks para actualizaciones de metadatos de elementos de proyectos Acción de GitHub para automatizar la adición de problemas a Projects Creación de un proyecto Creación de un proyecto de nivel de organización En la esquina superior derecha de GitHub.com, seleccione la foto del perfil y después, seleccione Sus organizaciones. Desplácese hacia abajo para seleccionar la organización del nuevo Proyecto. Vaya desde la pestañaInformación general a la pestaña Proyectos. Seleccione el botón verde etiquetado Nuevo proyecto. Un elemento emergente le pide que seleccione una plantilla o empiece desde cero. Vamos a elegir la opción Iniciar desde cero y seleccionar Tabla. Seleccione el botón verde Crear proyecto. Establecer el nombre, la descripción y el ARCHIVO LÉAME del proyecto Vaya al proyecto recién creado para editar el nombre, la descripción y el ARCHIVO LÉAME del proyecto. En la parte superior derecha de la página, seleccione los tres puntos para abrir el menú y seleccione Configuración. Nombre del proyecto es donde se edita el nombre del proyecto. Descripción breve le permite agregar algunas palabras sobre el proyecto. README le permite agregar información a su equipo para comprender por qué ha creado este Proyecto y lo que espera lograr con él. Una vez finalizado, seleccione Guardar cambios. Adición de problemas y solicitudes de incorporación de cambios al Proyecto Adición de un problema existente y una solicitud de incorporación de cambios Copie la dirección URL de un problema o una solicitud de incorporación de cambios existentes. Coloque el cursor en la fila inferior del proyecto junto al + y pegue la dirección URL del problema o la solicitud de incorporación de cambios. Presione Entrar y el problema o la solicitud de incorporación de cambios aparece como una tarea en el proyecto. Buscar un problema existente y una solicitud de incorporación de cambios Escriba # para buscar repositorios. Puede teclear la parte del nombre de repositorio para reducir sus opciones. Seleccione el repositorio donde se encuentra la solicitud de incorporación de cambios o el problema, que solicita buscar problemas y solicitudes de incorporación de cambios. Comience a escribir el título del problema o la solicitud de incorporación de cambios para encontrar el que desee. Seleccione la propuesta o solicitud de cambios. Incorporación masiva de problemas y solicitudes de incorporación de cambios Seleccione + en la fila inferior del proyecto. Seleccione Agregar elemento desde el repositorio. Para cambiar el repositorio, seleccione la lista desplegable y elija un repositorio. A continuación, se rellenan los problemas y las solicitudes de incorporación de cambios. Puede seleccionar todos o seleccionar esos problemas o las solicitudes de incorporación de cambios que quiera incluir. Una vez que esté listo para agregar los problemas y las solicitudes de incorporación de cambios al proyecto, seleccione el botón verde titulado Agregar elementos seleccionados en la esquina inferior derecha. Cómo organizar el proyecto Creación de un campo para realizar un seguimiento y agrupar por prioridad En la vista de tabla, en el encabezado de campo situado más a la derecha, seleccione +. Seleccione Nuevo campo. Escriba el nombre del campo. En este caso, es Prioridad. Seleccione la lista desplegable Tipo de campo. Para crear su propia clasificación para el nuevo campo, seleccione la opción Único. En el cuadro de texto Opciones, empiece a agregar los distintos niveles de prioridad. Puede etiquetarlos como Urgente, Alta, Media y Baja. Seleccione Guardar. Ahora que tiene configurada la clasificación de prioridad, debe clasificar los problemas y las solicitudes de incorporación de cambios en función de la prioridad. Para realizar una clasificación, seleccione el problema o la solicitud de incorporación de cambios que desea clasificar en la fila de campo titulada Prioridad. Ahora, en el campo desplegable, seleccione la prioridad que quiere elegir para esta incidencia o solicitud de cambios concreta."
---
## Projects Compared to Projects (Classic)

### Projects Compared to Projects (Classic)

|  | Projects | Projects (Classic) |
| --- | --- | --- |
| Tables and Panels | Panels, lists, time scale design | Boards |
| Data | Sort, classify, and group items by custom fields such as text, number, date, iteration, and single select | Columns and cards |
| Detailed Information | Create visual objects to help understand work through historical and current charts with projects | Progress bar |
| Automation | Use pre-defined GraphQL [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones), Actions, and Columns to manage the project | Configure pre-defined column values when issues, pull requests (PRs), and merge requests are added, edited, or closed |

### Full List of Projects Improvements

#### Tables and Panels

- Plan and track work in a table or panel view
- Sort, classify, and group within a table using any custom field
- Create draft issues with detailed descriptions and metadata
- Materialize any perspective with tokenized filtering and saved views
- Customize cards and group them in Projects panels
- Real-time Projects updates and user presence indicators

#### Data

- Define custom fields of type: text, number, date, iteration, and single select
- Configure iterations with flexible date ranges and intervals to represent sprints, cycles, or quarterly roadmaps
- Visualize linked pull requests and reviewers in table and panel views

#### Conclusion

- Create and configure custom bar, column, line, and stacked area charts
- Use aggregation functions such as sum, count, average, min, and max to obtain the right information
- Preserve charts and share them with a [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) so all users are informed

#### Automation

- GraphQL ProjectsV2 [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)
- Application project scopes of [GitHub](../../otro/conceptos-tecnicos.md#github)
- Webhook events for metadata updates on project items
- [GitHub](../../otro/conceptos-tecnicos.md#github) Action to automate the addition of issues to Projects

## Creating a Project

### Creating an Organization-Level Project

1. In the top-right corner of [GitHub](../../otro/conceptos-tecnicos.md#github).com, select your profile photo and then select Your organizations.
2. Scroll down to select the organization for the new Project.
3. Go from the General tab to the Projects tab.
4. Select the green button labeled New project.
5. A pop-up asks you to select a template or start from scratch. Let's choose the Start from scratch option and select Table.
6. Select the green Create project button.

### Setting the Name, Description, and README File of the Project

1. Go to the newly created project to edit the name, description, and README file of the project.
2. In the top-right corner of the page, select the three dots to open the menu and select Settings.
3. Project name is where you edit the project name.
4. Brief description allows you to add a few words about the project.
5. README allows you to add information for your team to understand why you created this Project and what you hope to achieve with it. Once finished, select Save changes.

### Adding Issues and Pull Requests to the Project

#### Adding an Existing Issue and Pull Request

1. Copy the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of an existing issue or pull request.
2. Place the cursor in the bottom row of the project next to the + and paste the [URL](../../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) of the issue or pull request.
3. Press Enter and the issue or pull request appears as a task in the project.

#### Searching for an Existing Issue and Pull Request

1. Type # to search repositories. You can type part of the repository name to reduce your options.
2. Select the repository where the pull request or issue is located, which you are searching for issues and pull requests.
3. Start typing the title of the issue or pull request to find the one you want.
4. Select the proposal or change request.

#### Bulk Adding Issues and Pull Requests

1. Select + in the bottom row of the project.
2. Select Add item from the repository.
3. To change the repository, select the dropdown and choose a repository. The issues and pull requests will then be populated.
4. You can select all or select the specific issues or pull requests you want to include.
5. Once you're ready to add the issues and pull requests to the project, select the green button titled Add selected items in the bottom-right corner.

## How to Organize the Project

### Creating a Field to Track and Group by Priority

1. In the table view, in the field header located farthest to the right, select +.
2. Select New field.
3. Enter the field name. In this case, it is Priority.
4. Select the dropdown for Field type.
5. To create your own classification for the new field, select the Unique option.
6. In the Options text box, start adding the different priority levels. You can label them as Urgent, High, Medium, and Low.
7. Select Save.

Now that you have set up the priority classification, you need to classify the issues and pull requests based on priority. To do this classification, select the issue or pull request you want to classify in the field row titled Priority. Now, in the dropdown field, select the priority you want to choose for this specific issue or change request.

Group the issues and pull requests by priority to make it easier to focus on urgent and high-priority items.

1. Select the downward arrow located next to the name of the currently open view.
2. Select the Group by option.
3. Select Priority.

### Adding an Iteration Field

1. To add an iteration field, go to the table view of the project.
2. In the field header located farthest to the right, select +.
3. Select New field.
4. Add a field name, such as Project Phase or Sprint.
5. In Field type, select Iteration.
6. Choose a start date.
7. Change the duration of each iteration by entering a new number and select the dropdown for days or weeks as indicated below.
8. Select Save and create.

### Creating a Board View

1. In the currently open view, select the downward arrow.
2. In Design, select Panel. When changing the design, the project shows an indicator to display the modified view.
3. Select the Save button located in the top-right corner of the panel.
4. You can change the view name by double-clicking the view tab and selecting outside the tab to save it automatically.
5. Note that these steps can also be performed by selecting New view to the right of existing views.

## How to Organize and Automate the Project

### Controlling Project Visibility

You have the ability to control whether the project is public or private. When the project is public, all Internet users can see it. When the project is private, only users with at least read access can see it.

1. Go to the project.
2. In the top-right corner, select the three dots in the top menu and choose Settings.
3. Scroll down to the Danger Zone and, in Visibility, select Private or Public from the dropdown list.

### Managing Project Access

Project access depends on whether it is an organization-level project or a personal or user-level project. Access management is similar between the two levels.

Organization-level project administrators can manage access for the entire organization, for teams, for organization members, and for external collaborators. User-level project administrators can invite individual collaborators and manage their access.

### Organization-Level Project

- No access: Only the organization owners and users who have been granted individual access can see the project. Organization owners are also project administrators.
- Read: All organization users can see the project. Organization owners are also project administrators.
- Write: All organization users can see and edit the project. Organization owners are also project administrators.
- Administrator: All organization users are project administrators.

### Personal or User-Level Project

- Read: The person can see the project.
- Write: The person can see and edit the project.
- Administrator: The person can see, edit, and add new collaborators to the project.

### Inviting Collaborators and Changing Roles

1. Go to the project.
2. In the top-right corner, select the three dots to open the menu and choose Settings.
3. In the left navigation bar, select Manage access.
4. Once on the page, you can:
   - Invite users and teams by searching in the Invite collaborators search bar.
   - Change their [role](../../otro/conceptos-tecnicos.md#rol) or remove them in Manage access.

### Adding a Project to a Team

1. In the top-right corner of [GitHub](../../otro/conceptos-tecnicos.md#github).com, select your profile photo and choose Your organizations.
2. Select the organization name.
3. Go to the Teams tab and select the name of the team to which you want to grant access.
4. Select Projects and choose Link a project.
5. Start typing the name of the project you want to add and then select the project from the list of matches.

### Adding a Project to a Repository

You can list relevant projects in a repository so that the team can access the information they need to stay up to date. However, you can only list projects if the same user or organization owns both the projects and the repository. For repository members to see a project listed in these repositories, they must have visibility of the project.

1. Go to the repository's main page.
2. Select the Projects tab and choose Link a project.
3. Search for projects that belong to the same user or organization as the repository owner.
4. Select a project to display it in the repository.

### Closing and Deleting Projects

Closing a project allows you to remove it from the project list, but the content and the ability to reopen it later are preserved. This option is recommended to keep the data.

Deleting a project permanently removes it from the platform along with saved views, custom fields, associated values, conclusion data, and registered issues.

1. Go to the project.
2. In the top-right corner, select the three dots to open the menu and choose Settings.
3. Scroll down to the Danger Zone section and select Close project or Delete project.
   - Selecting Delete project prompts you to read the warnings and then enter the project name in the text box.

## Insights and Automation with Projects

### Insights and How They Can Be Useful

Insights with projects allow you to view, create, and customize charts that use elements added to your Project as data sources. When creating a chart, you set the filters, the chart type, and the information displayed. The chart is available to anyone who can view the project. You can generate two types of charts: current charts and historical charts.

#### Current Charts

You can create current charts to visualize the items in the project. You can create charts to show the number of items assigned to each person, or the number of issues assigned to each upcoming iteration.

You can use filters to manipulate the data used to create the chart. You can create a chart that shows the amount of pending work, but limit those results to specific labels or assigned users.

#### Historical Charts

Historical charts are available with [GitHub](../../otro/conceptos-tecnicos.md#github) Team and [GitHub](__I1
</think>

## Insights and How They Can Be Useful

Insights with projects allow you to view, create, and customize charts that use elements added to your Project as data sources. When creating a chart, you set the filters, the chart type, and the information displayed. The chart is available to anyone who can view the project. You can generate two types of charts: current charts and historical charts.

#### Current Charts

You can create current charts to visualize the items in the project. You can create charts to show the number of items assigned to each person, or the number of issues assigned to each upcoming iteration.

You can use filters to manipulate the data used to create the chart. You can create a chart that shows the amount of pending work, but limit those results to specific labels or assigned users.

#### Historical Charts

Historical charts are available with [GitHub](../../otro/conceptos-tecnicos.md#github) Team and [GitHub](../../otro/conceptos-tecnicos.md#github) Enterprise [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube) for organizations. Historical charts are time-based charts that allow you to view trends and progress of the project. You can see the number of items over time grouped by status and other fields. The default Burn up chart shows the status of items over time, allowing you to visualize progress and detect patterns.

### Creating and Customizing Charts

Creating the chart:

1. Go to the project.
2. In the top-right corner, select the line chart button. When you hover over the button, the label Insights appears.
3. In the left menu, select New chart.
4. Filter by keyword or field to change the data used to create the chart.
5. To the right of the filter text box, select Save.

Customizing the chart:

1. In the left menu, select the chart you want to configure.
2. On the right side of the page, select Configure, and a panel will open.
3. Select the Design dropdown menu to change the type of chart you want to use.
4. Select the X-axis dropdown menu and choose the field you want to use.
5. Optionally, select Group by to group items on your X-axis. Choose the field you want to use or None to disable grouping.

### Automation with Projects

- Integrated automated workflows
- GraphQL [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)
- [GitHub](../../otro/conceptos-tecnicos.md#github) Actions with workflows

The easiest way to automate your project is through integrated workflows. GraphQL and Actions give you more control over customizing automation.

#### Configuring Integrated Workflows

Your project takes newly created issues or pull requests and automatically places them in your project with the status To Do.

1. In the top-right corner of your project, select the three-dot menu and choose Workflows.
2. In the left column, under Default Workflows, select Item added to the project.
3. Select the Edit button to make changes to the workflow.
4. In the **When an item is added to the project** section, make sure both issues and pull requests are selected.
5. In the **Set value** section, select **Status: To Do**.
6. Select **Save and activate the workflow**.

#### [GitHub](../../otro/conceptos-tecnicos.md#github) Actions with Workflows

[GitHub](../../otro/conceptos-tecnicos.md#github) Actions allow the most customization for automating your projects. You can use [GitHub](../../otro/conceptos-tecnicos.md#github) Actions to automate project management tasks by creating workflows. Each workflow contains a series of tasks that are performed automatically every time the workflow runs. An example workflow is triggered when an issue is created, adds a label, leaves a comment, and moves the issue to a project board.

Creating an issue triggers a workflow that adds a label, leaves a comment, and moves the issue to a project board.

#### GraphQL API

If you use GraphQL on [GitHub](../../otro/conceptos-tecnicos.md#github), you can use an [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) to automate your project.