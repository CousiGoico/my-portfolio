---
title: "Kusto Query Language"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "KQL"
  - "Queries"
description: "Indice ¿Qué es KQL? Instrucciones de consulta de usuario Operaciones comunes Operaciones de agregación Operaciones de condición Operaciones de unión Visualizaciones geoespaciales ¿Qué es KQL? Kusto Query Language (KQL) es un lenguaje, usado principalmente dentro de Azure, que se suele utilizar para consultar telemetría, métricas y registros con una compatibilidad profunda con la búsqueda y el análisis de texto, operadores y funciones de series temporales, análisis y agregación, geoespaciales, búsquedas de similitud vectorial y muchas otras construcciones de lenguaje que proporcionan el lenguaje más óptimo para el análisis de datos. Permite explorar los datos y descubrir patrones, identificar anomalías y valores atípicos, crear modelos estadísticos, … Es un lenguaje sencillo pero eficaz para consultar datos estructurados, semiestructurados y no estructurados. Es expresivo, fácil de leer y comprender la intención de la consulta, y está optimizado para las experiencias de creación. La consulta utiliza entidades de esquema que se organizan en una jerarquía similar a SQL."
---
## Index

1. [What is KQL?](#que-es-kql)
2. [User Query Instructions](#instrucciones-de-consulta-de-usuario)
3. [Common Operators](#operadores-comunes)
4. [Aggregation Operators](#operadores-de-agregacion)
5. [Conditional Operators](#operadores-de-condicion)
6. [References](#referencias)

### What is KQL?

[Kusto Query Language](../../otro/conceptos-tecnicos.md#kql-kusto-query-language) ([KQL](../../otro/conceptos-tecnicos.md#kql-kusto-query-language)) is a language primarily used within Azure, commonly used to query telemetry, metrics, and logs with deep compatibility with text search and analysis, time series operators and functions, analysis and aggregation, geospatial, vector similarity search, and many other language constructs that provide the most optimal language for data analysis. It allows you to explore data and discover patterns, identify anomalies and outliers, create statistical models, etc. It is a simple but effective language for querying structured, semi-structured, and unstructured data. It is expressive, easy to read and understand the intention of the [query](../../otro/conceptos-tecnicos.md#query-consulta), and is optimized for creation experiences. The [query](../../otro/conceptos-tecnicos.md#query-consulta) uses schema entities organized in a hierarchy similar to [SQL](../../otro/conceptos-tecnicos.md#sql-lenguaje-de-consulta-estructurado).

#### What is a Kusto Query?

A [query](../../otro/conceptos-tecnicos.md#query-consulta) in Kusto is a read-only request to process data and return results. The request is expressed in plain text using a data flow model that is easy to read, create, and automate. Kusto queries consist of one or more [query](../../otro/conceptos-tecnicos.md#query-consulta) statements.

### User Query Instructions

#### Tabular Expression

This instruction typically appears last in the list of instructions, and both its input and output consist of tables or tabular datasets. Any two instructions must be separated by a semicolon.

- Syntax:
  Source **|** Operator1 **|** Operator2 **|** RenderInstruction
- Parameters:

  - Source: tabular data source.
  - Operator: tabular data operators, such as filters and projections.
  - RenderInstruction: representation of operators or instructions.
- Examples:

  ```
    StormEvents 
    | where State == "FLORIDA"
    | count
  ```

#### Let

A [let](https://learn.microsoft.com/es-es/kusto/query/let-statement?view=microsoft-fabric) instruction defines a link between a name and an expression.

- Syntax:
  **let** Name **=** Expression
  **let** Name **=** [view]([Parameters])
  { FunctionBody }
- Parameters:

  - Name: name of the variable of text type.
  - Expression: expression with a scalar or tabular result.
  - Parameters: function parameters.
  - FunctionBody: function body.
- Examples:

  ```
    let place = "Madrid";
    let cutoff = ago(62d); 

    let sum = (value1, value2) { value1 + value2 }
  ```

#### Set

A [set](https://learn.microsoft.com/es-es/kusto/query/set-statement?view=microsoft-fabric) instruction is used to set a [request property](https://learn.microsoft.com/es-es/kusto/api/rest/request-properties?view=microsoft-fabric) during the duration of the [query](../../otro/conceptos-tecnicos.md#query-consulta). A [query](../../otro/conceptos-tecnicos.md#query-consulta) can have more than one set instruction.

- Syntax:
  **set** OptionName [**=** OptionValue]
- Parameters:

  - OptionName: name of the request property.
  - OptionValue: value of the request property.
- Examples:

  ```
    set querytrace;
  ```

### Common Operators

#### Count

It is used to find the number of records in the table.

- Syntax:
  | **count**
- Examples:

  ```
    StormEvents 
    | count
  ```

#### Take

It is used to get a specific number of records.

- Syntax:
  | **take** num
- Parameters:

  - num: specific number of records to retrieve.
- Examples:

  ```
    StormEvents 
    | take 4
  ```

#### Project

It is used to select a specific subset of columns.

- Syntax:
  | **project** [column\_name]
- Parameters:

  - [column\_name]: list of the names of the columns you want to retrieve.
- Examples:

  ```
    StormEvents
    | take 5
    | project State, EventType, DamageProperty
  ```

#### Distinct

It is used to get distinct values of a column.

- Syntax:
  | **distinct** column\_name
- Parameters:

  - column\_name: name of the column from which you want distinct values.
- Examples:

  ```
    StormEvents
    | distinct EventType
  ```

#### Where

It is used to perform filters on the [query](../../otro/conceptos-tecnicos.md#query-consulta).

- Syntax:
  | **where** filter
- Parameters:

  - filter: criterion by which to filter the data.
- Examples:

  ```
    StormEvents
    | where State == 'TEXAS' and EventType == 'Flood'
  ```

#### sort by

It is used to sort the data by a list of columns.

- Syntax:
  | **sort by** [column\_name {asc|desc}]
- Parameters:

  - column\_name: name of the column by which you want to sort.
  - asc|desc: ascending or descending order by which you want to sort.
- Examples:

  ```
    StormEvents
    | where State == 'TEXAS' and EventType == 'Flood'
    | sort by DamageProperty asc
  ```

#### top

It is used to get the first n rows ordered by the specified column.

- Syntax:
  | **top** num\_reg **by** column\_name {asc|desc}
- Parameters:

  - num\_reg: number of records you want to retrieve.
  - column\_name: name of the column by which you want to sort.
  - asc|desc: ascending or descending order by which you want to sort.
- Examples:

  ```
    StormEvents
    | where State == 'TEXAS' and EventType == 'Flood'
    | top 5 by DamageProperty
    | project StartTime, EndTime, State, EventType, DamageProperty
  ```

#### calculated columns

The **project** and **extend** operators can create calculated columns.

- Syntax:
  | **project** column\_name = expression
- Parameters:

  - column\_name: name of the column you want to assign to the calculated column.
  - expression: expression or value calculation.
- Examples:

  ```
    StormEvents
    | where State == 'TEXAS' and EventType == 'Flood'
    | top 5 by DamageProperty desc
    | project Duration = EndTime - StartTime
  ```

### Aggregation Operators

#### summarize

The **summarize** operator performs grouping of rows based on the clause. Similar to a group by in [SQL](../../otro/conceptos-tecnicos.md#sql-lenguaje-de-consulta-estructurado).

- Syntax:
  | **summarize** common\_operator **by** column\_name
- Parameters:

  - common\_operator: common operator such as those mentioned earlier.
  - column\_name: name of the column you want to assign to the calculated column.
- Examples:

  ```
    StormEvents
    | summarize TotalStorms = count() by State
  ```

#### render

The **render** operator allows rendering the result in a graph or diagram.

- Syntax:
  | **render** graphic\_type
- Parameters:

  - graphic\_type: name of the graph or diagram that will represent the result.
- Examples:

  ```
    StormEvents
    | summarize TotalStorms = count() by State
    | render barchart
  ```

#### countif

The **countif()** operator allows counting rows based on a specific condition.

- Syntax:
  | **countif(expression)**
- Parameters:

  - expression: expression that will cause the record to be counted.
- Examples:

  ```
    StormEvents
    | summarize StormsWithCropDamage = countif(DamageCrops > 0) by State
    | top 5 by StormsWithCropDamage
  ```

#### bin

The **bin()** operator allows grouping numeric or time values and using them as an interval.

- Syntax:
  | **bin(column\_name, format)**
- Parameters:

  - column\_name: name of the column.
  - format: format that will result in the interval.
- Examples:

  ```
    StormEvents
    | where StartTime between (datetime(2007-01-01) .. datetime(2007-12-31)) 
        and DamageCrops > 0
    | summarize EventCount = count() by bin(StartTime, 7d)
  ```

#### max, min, average

The **min()**, **max()**, and **average()** operators allow calculating the minimum, maximum, and average of a column.

- Syntax:
  | **min(column\_name)**
  | **max(column\_name)**
  | **average(column\_name)**
- Parameters:

  - column\_name: name of the column.
- Examples:

  ```
    StormEvents
    | where DamageCrops > 0
    | summarize
        MaxCropDamage=max(DamageCrops), 
        MinCropDamage=min(DamageCrops), 
        AvgCropDamage=avg(DamageCrops)
        by EventType
    | sort by AvgCropDamage
  ```

#### sum

The **sum()** operator allows calculating the sum of the values in a column.

- Syntax:
  | **sum(column\_name)**
- Parameters:

  - column\_name: name of the column.
- Examples:

  ```
    StormEvents
    | where StartTime between (datetime(2007-01-01) .. datetime(2007-12-31)) 
        and DamageCrops > 0
    | summarize CropDamage = sum(DamageCrops) by bin(StartTime, 7d)
    | render timechart
  ```

#### round

The **round()** operator allows rounding a numeric value.

- Syntax:
  | **round(column\_name, num\_decimals)**
- Parameters:

  - column\_name: name of the column.
  - num\_decimals: number of decimals for rounding.
- Examples:

  ```
    StormEvents
    | summarize 
        TotalStormsInState = count(),
        StormsWithCropDamage = countif(DamageCrops > 0)
        by State
    | extend PercentWithCropDamage = 
        round((todouble(StormsWithCropDamage) / TotalStormsInState * 100), 2)
    | sort by StormsWithCropDamage
  ```

### Conditional Operators

#### iff

The **iff()** operator allows setting a condition for a calculated column.

- Syntax:
  | **if(condition, value\_if\_true, value\_if\_false)**
- Parameters:

  - condition: condition to perform.
  - value\_if\_true: value if the condition result is true.
  - value\_if\_false: value if the condition result is false.
- Examples:

  ```
    let windowStart = datetime(2007-07-01);
    let windowEnd = windowStart + 13d;
    StormEvents
    | where EventType in ("Tornado", "Flood", "Wildfire") 
    | extend bin = bin_at(startofday(StartTime), 1d, windowStart) // 1
    | extend endRange = iff(bin + 7d > windowEnd, windowEnd, 
                        iff(bin + 7d - 1d < windowStart, windowStart, 
                            iff(bin + 7d - 1d < bin, bin, bin + 7d - 1d))) // 2
    | extend range = range(bin, endRange, 1d) // 3
    | mv-expand range to typeof(datetime) // 4
    | summarize min(DamageProperty), max(DamageProperty), round(avg(DamageProperty)) by Timestamp=bin_at(range, 1d, windowStart), EventType // 5
    | where Timestamp >= windowStart + 7d; // 6
  ```

#### case

The **case()** operator allows returning the result expression corresponding to the first predicate satisfied.

- Syntax:
  | **case([predicate1, value\_if\_true], case\_else)**
- Parameters:

  - predicate1: first predicate to check.
  - value\_if\_true: value if the value matches the first predicate.
  - case\_else: if none of the predicates are satisfied, it will return this value.
- Examples:

  ```
    StormEvents
    | summarize InjuriesCount = sum(InjuriesDirect) by State
    | extend InjuriesBucket = case (
                                InjuriesCount > 50,
                                "Large",
                                InjuriesCount > 10,
                                "Medium",
                                InjuriesCount > 0,
                                "Small",
                                "No injuries"
                            )
    | sort by State asc
  ```

#### Union Operators

#### join

The **join** operator allows performing queries by joining multiple tables.

- Syntax:
  | **join** kind={innerunique|inner|leftouter|rightouter|fullouter|leftsemi|leftanti|anti|leftantisemi|rightsemi|rightanti|rightantisemi} column\_name on table\_name
- Parameters:

  - innerunique|inner|leftouter|rightouter|fullouter|leftsemi|leftanti|anti|leftantisemi|rightsemi|rightanti|rightantisemi: type of join. [Examples](https://learn.microsoft.com/gl-es/kusto/query/tutorials/join-data-from-multiple-tables?view=azure-data-explorer)
  - column\_name: name of the column.
  - table\_name: name of the table to join.
- Examples:

  ```
    StormEvents
    | summarize PropertyDamage = sum(DamageProperty) by State
    | join kind=innerunique PopulationData on State
    | project State, PropertyDamagePerCapita = PropertyDamage / Population
    | sort by PropertyDamagePerCapita
  ```

#### lookup

The **lookup** operator optimizes the performance of queries where a facts table is enriched with data from a dimensions table. To achieve the best performance, the system assumes by default that the left table is the larger facts table and the right table is the smaller dimensions table. It is the opposite of the assumption used by the **join** operator.

- Syntax:
  | **lookup** left\_table on right\_table
- Parameters:

  - left\_table: name of the large table.
  - right\_table: name of the small table.
- Examples:

  ```
    SalesFact
    | lookup Products on ProductKey
    | summarize TotalSales = count() by ProductCategoryName
    | order by TotalSales desc
  ```

#### Join

Joins can also be performed based on the results of the [query](../../otro/conceptos-tecnicos.md#query-consulta) of the same table.

- Syntax:
  | **join** kind={innerunique|inner|leftouter|rightouter|fullouter|leftsemi|leftanti|anti|leftantisemi|rightsemi|rightanti|rightantisemi} (subquery)
- Parameters:

  - subquery: subquery to join.
- Examples:

  ```
    StormEvents
    | where EventType == "Lightning"
    | distinct State
    | join kind=inner (
        StormEvents 
        | where EventType == "Avalanche"
        | distinct State
        )
        on State
    | project State
  ```

#### Geospatial Visualizations

#### Plot Points on a Map

```
    StormEvents
    | take 100
    | project BeginLon, BeginLat
    | render scatterchart with (kind = map)
```

#### Plot Multiple Point Series

```
    StormEvents
    | take 100
    | project BeginLon, BeginLat, EventType
    | render scatterchart with (kind = map)
```

#### Use GeoJSON Values to Plot Points on a Map

```
    StormEvents
    | project BeginLon, BeginLat
    | summarize by hash=geo_point_to_s2cell(BeginLon, BeginLat, 5)
    | project point = geo_s2cell_to_central_point(hash)
    | project lng = toreal(point.coordinates[0]), lat = toreal(point.coordinates[1])
    | render scatterchart with (kind = map)
```

#### Represent Data Points with Variable Sized Bubbles

```
    StormEvents
    | where EventType == "Tornado"
    | project BeginLon, BeginLat
    | where isnotnull(BeginLat) and isnotnull(BeginLon)
    | summarize count_summary=count() by hash = geo_point_to_s2cell(BeginLon, BeginLat, 4)
    | project geo_s2cell_to_central_point(hash), count_summary
    | extend Events = "count"
    | render piechart with (kind = map)
```

#### Show Points Within a Specific Area

```
    let southern_california = dynamic({
        "type": "Polygon",
        "coordinates": [[[-119.5, 34.5], [-115.5, 34.5], [-115.5, 32.5], [-119.5, 32.5], [-119.5, 34.5]]
        ]});
    StormEvents
    | where geo_point_in_polygon(BeginLon, BeginLat, southern_california)
    | project BeginLon, BeginLat
    | summarize count_summary = count() by hash = geo_point_to_s2cell(BeginLon, BeginLat, 8)
    | project geo_s2cell_to_central_point(hash), count_summary
    | extend Events = "count"
    | render piechart with (kind = map)
```

#### Show Points Near a LineString

```
    let roadToKeyWest = dynamic({
    "type":"linestring",
    "coordinates":[
            [
                -81.79595947265625,
                24.56461038017685
            ],
            [
                -81.595458984375,
                24.627044746156027
            ],
            [
                -81.52130126953125,
                24.666986385216273
            ],
            [
                -81.35650634765625,
                24.66449040712424
            ],
            [
                -81.32354736328125,
                24.647017162630366
            ],
            [
                -80.8099365234375,
                24.821639356846607
            ],
            [
                -80.62042236328125,
                24.93127614538456
            ],
            [
                -80.37872314453125,
                25.175116531621764
            ],
            [
                -80.42266845703124,
                25.19251511519153
            ],
            [
                -80.4803466796875,
                25.46063471847754
            ]
            ]});
    StormEvents
    | where isnotempty(BeginLat) and isnotempty(BeginLon)
    | project BeginLon, BeginLat, EventType
    | where geo_distance_point_to_line(BeginLon, BeginLat, roadToKeyWest) < 500
    | render scatterchart with (kind=map)
```

#### Show Points Near a Polygon

```
    let roadToKeyWest = dynamic({
    "type":"polygon",
    "coordinates":[
            [
                [
                -80.08209228515625,
                25.39117928167583
                ],
                [
                -80.4913330078125,
                25.517657429994035
                ],
                [
                -80.57922363281249,
                25.477992320574817
                ],
                [
                -82.188720703125,
                24.632038149596895
                ],
                [
                -82.1942138671875,
                24.53712939907993
                ],
                [
                -82.13104248046875,
                24.412140070651528
                ],
                [
                -81.81243896484375,
                24.43714786161562
                ],
                [
                -80.58746337890625,
                24.794214972389486
                ],
                [
                -80.08209228515625,
                25.39117928167583
                ]
            ]
            ]});
    StormEvents
    | where isnotempty(BeginLat) and isnotempty(BeginLon)
    | project BeginLon, BeginLat, EventType
    | where geo_distance_point_to_polygon(BeginLon, BeginLat, roadToKeyWest) < 500
    | render scatterchart with (kind=map)
```

#### Find Anomalies Based on Geospatial Data

```
    let stateOfInterest = "Texas";
    let statePolygon = materialize(
        US_States
        | extend name = tostring(features.properties.NAME)
        | where name == stateOfInterest
        | project geometry=features.geometry);
    let stateCoveringS2cells = statePolygon
        | project s2Cells = geo_polygon_to_s2cells(geometry, 9);
    StormEvents
    | extend s2Cell = geo_point_to_s2cell(BeginLon, BeginLat, 9)
    | where s2Cell in (stateCoveringS2cells)
    | where geo_point_in_polygon(BeginLon, BeginLat, toscalar(statePolygon))
    | make-series damage = avg(DamageProperty + DamageCrops) default = double(0.0) on StartTime step 7d
    | extend anomalies=series_decompose_anomalies(damage)
    | render anomalychart with (anomalycolumns=anomalies)
```

> Note
>
> To view the images of the results of the example queries, visit this [web](https://learn.microsoft.com/gl-es/kusto/query/tutorials/create-geospatial-visualizations?view=azure-data-explorer)
> .

## References

[Microsoft Learn](https://learn.microsoft.com/es-es/kusto/query/?view=microsoft-fabric)