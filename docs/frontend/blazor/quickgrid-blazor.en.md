# QuickGrid Blazor

**Author:** admin  
**Date:** 05/04/2024  
**Category:** Web

## Introduction

[QuickGrid](../../otro/conceptos-tecnicos.md#quickgrid) is a Razor component that allows us to quickly display a grid. This component is officially supported for .NET version 8.

## Installation

To install it in our project, we will need to install the NuGet package **Microsoft.AspNet.Components.[QuickGrid](../../otro/conceptos-tecnicos.md#quickgrid)** using one of the following methods:

### Adding a NuGet Package:

```bash
dotnet add package Microsoft.AspNetCore.Components.QuickGrid
```

### From Visual Studio

Open the NuGet Package Manager and search for the following package: **Microsoft.AspNetCore.Components.[QuickGrid](../../otro/conceptos-tecnicos.md#quickgrid)**.

## Code

To use the component, once installed, we will need to use the following example code:

```razor
<QuickGrid Items="@people">
    <PropertyColumn Property="@(p => p.PersonId)" Sortable="true" />
    <PropertyColumn Property="@(p => p.Name)" Sortable="true" />
    <PropertyColumn Property="@(p => p.BirthDate)" Format="yyyy-MM-dd" Sortable="true" />
</QuickGrid>

@code {
    record Person(int PersonId, string Name, DateOnly BirthDate);

    IQueryable<Person> people = new[]
    {
        new Person(10895, "Jean Martin", new DateOnly(1985, 3, 16)),
        new Person(10944, "António Langa", new DateOnly(1991, 12, 1)),
        new Person(11203, "Julie Smith", new DateOnly(1958, 10, 10)),
        new Person(11205, "Nur Sari", new DateOnly(1922, 4, 27)),
        new Person(11898, "Jose Hernandez", new DateOnly(2011, 5, 3)),
        new Person(12130, "Kenji Sato", new DateOnly(2004, 1, 9)),
    }.AsQueryable();
}
```

## Column Parameters

- **Title**: column title.
- **Class**: CSS class for the column.
- **Align**: column alignment (left/center/right).
- **HeaderTemplate**: template for the header.
- **ColumnOptions**: Razor fragment as a popup when clicking on the column's options.
- **Sortable**: indicates if the column is sortable.
- **IsDefaultSortColumn**: indicates if this will be the default sorted column.
- **InitialSortDirection**: indicates the initial sort direction.
- **PlaceholderTemplate**: Razor fragment that appears while the grid is loading.

## References

- [Microsoft Learn](https://learn.microsoft.com/es-es/aspnet/core/blazor/components/quickgrid?view=aspnetcore-8.0)
- [QuickGrid for Blazor](__I18N
- [GitHub](https://github.com/dotnet/aspnetcore/blob/main/src/Components/test/testassets/BasicTestApp/QuickGridTest/SampleQuickGridComponent.razor)

**Tags:** .NET, Asp.Net Core, [Blazor](../../otro/conceptos-tecnicos.md#blazor), Microsoft, Netcore, [QuickGrid](../../otro/conceptos-tecnicos.md#quickgrid)