# KQL - Kusto Query Language

**Author:** Javier Cousiño  
**Date:** 04/10/2024  
**Category:** Azure

## Índice

1. [¿Qué es KQL?](#qué-es-kql)
2. [Instrucciones de consulta de usuario](#instrucciones-de-consulta-de-usuario)
3. [Operaciones comunes](#operaciones-comunes)
4. [Operaciones de agregación](#operaciones-de-agregación)
5. [Operaciones de condición](#operaciones-de-condición)
6. [Operaciones de unión](#operaciones-de-unión)
7. [Visualizaciones geoespaciales](#visualizaciones-geoespaciales)

## ¿Qué es KQL?

Kusto Query Language (KQL) es un lenguaje, usado principalmente dentro de Azure, que se suele utilizar para consultar telemetría, métricas y registros con una compatibilidad profunda con la búsqueda y el análisis de texto, operadores y funciones de series temporales, análisis y agregación, geoespaciales, búsquedas de similitud vectorial y muchas otras construcciones de lenguaje que proporcionan el lenguaje más óptimo para el análisis de datos. Permite explorar los datos y descubrir patrones, identificar anomalías y valores atípicos, crear modelos estadísticos, etc. Es un lenguaje sencillo pero eficaz para consultar datos estructurados, semiestructurados y no estructurados. Es expresivo, fácil de leer y comprender la intención de la consulta, y está optimizado para las experiencias de creación. La consulta utiliza entidades de esquema que se organizan en una jerarquía similar a SQL.

### ¿Qué es una consulta de Kusto?

Una consulta de Kusto es una solicitud de solo lectura para procesar datos y devolver resultados. La solicitud se expresa en texto sin formato, utilizando un modelo de flujo de datos que es fácil de leer, crear y automatizar. Las consultas de Kusto se componen de una o varias instrucciones de consulta.

## Instrucciones de consulta de usuario

### Expresión tabular

Esta instrucción suele aparecer en último lugar en la lista de instrucciones, y tanto su entrada como su salida constan de tablas o conjuntos de datos tabulares. Dos instrucciones cualesquiera deben estar separadas por un punto y coma.

**Sintaxis:**
```
Source | Operator1 | Operator2 | RenderInstruction
```

**Parámetros:**
- Source: fuente de datos tabular.
- Operator: operadores de datos tabulares, como filtros y proyecciones.
- RenderInstruction: representación de operadores o instrucciones.

**Ejemplos:**
```kusto
StormEvents
| where State == "FLORIDA"
| count
```

### Let

Una instrucción [let](https://learn.microsoft.com/es-es/kusto/query/let-statement?view=microsoft-fabric) define un enlace entre un nombre y una expresión.

**Sintaxis:**
```
let Name = Expression
let Name = [view](Parameters) { FunctionBody }
```

**Parámetros:**
- Name: nombre de la variable de tipo texto.
- Expression: expresión con un resultado escalar o tabular.
- Parameters: parámetros de la función.
- FunctionBody: cuerpo de la función.

**Ejemplos:**
```kusto
let place = "Madrid";
let cutoff = ago(62d);

let sum = (value1, value2) { value1 + value2 }
```

### Set

Una instrucción [set](https://learn.microsoft.com/es-es/kusto/query/set-statement?view=microsoft-fabric) se utiliza para establecer una [propiedad de solicitud](https://learn.microsoft.com/es-es/kusto/api/rest/request-properties?view=microsoft-fabric) durante la duración de la consulta. En una consulta puede haber más de una instrucción set.

**Sintaxis:**
```
set OptionName [= OptionValue]
```

**Parámetros:**
- OptionName: nombre de la propiedad de solicitud.
- OptionValue: Valor de la propiedad de solicitud.

**Ejemplos:**
```kusto
set querytrace;
```

## Operaciones comunes

### Count

Se usa para encontrar el número de registros en la tabla.

**Sintaxis:**
```kusto
| count
```

**Ejemplos:**
```kusto
StormEvents
| count
```

### Take

Se usa para obtener un número determinado de registros.

**Sintaxis:**
```kusto
| take num
```

**Parámetros:**
- num: número determinado de registros que se desea obtener.

**Ejemplos:**
```kusto
StormEvents
| take 4
```

### Project

Se usa para seleccionar un subconjunto específico de columnas.

**Sintaxis:**
```kusto
| project [column_name]
```

**Parámetros:**
- [column_name]: lista de los nombres de las columnas que deseas obtener.

**Ejemplos:**
```kusto
StormEvents
| take 5
| project State, EventType, DamageProperty
```

### Distinct

Se usa para obtener los diferentes valores de una columna.

**Sintaxis:**
```kusto
| distinct column_name
```

**Parámetros:**
- column_name: nombre de la columna de la que deseas que no se repitan los valores.

**Ejemplos:**
```kusto
StormEvents
| distinct EventType
```

### Where

Se usa para realizar filtros en la consulta.

**Sintaxis:**
```kusto
| where filter
```

**Parámetros:**
- filter: criterio por el que realizar el filtro de datos.

**Ejemplos:**
```kusto
StormEvents
| where State == 'TEXAS' and EventType == 'Flood'
```

### Sort by

Se usa para ordenar los datos por una lista de columnas.

**Sintaxis:**
```kusto
| sort by [column_name {asc|desc}]
```

**Parámetros:**
- column_name: nombre de la columna por la que se desea ordenar.
- asc|desc: orden ascendente o descendente por el que se desea ordenar.

**Ejemplos:**
```kusto
StormEvents
| where State == 'TEXAS' and EventType == 'Flood'
| sort by DamageProperty asc
```

### Top

Se usa para obtener las primeras n filas ordenadas por la columna indicada.

**Sintaxis:**
```kusto
| top num_reg by column_name {asc|desc}
```

**Parámetros:**
- num_reg: número de registros que se desea obtener.
- column_name: nombre de la columna por la que se desea ordenar.
- asc|desc: orden ascendente o descendente por el que se desea ordenar.

**Ejemplos:**
```kusto
StormEvents
| where State == 'TEXAS' and EventType == 'Flood'
| top 5 by DamageProperty
| project StartTime, EndTime, State, EventType, DamageProperty
```

### Columnas calculadas

Los operadores **project** y **extend** pueden crear columnas calculadas.

**Sintaxis:**
```kusto
| project column_name = expression
```

**Parámetros:**
- column_name: nombre de la columna que se desea dar a la columna calculada.
- expression: expresión o cálculo de valor.

**Ejemplos:**
```kusto
StormEvents
| where State == 'TEXAS' and EventType == 'Flood'
| top 5 by DamageProperty desc
| project Duration = EndTime - StartTime
```

## Operaciones de agregación

### Summarize

El operador **summarize** realiza agrupaciones de las filas en función de la cláusula. Similar a un group by en SQL.

**Sintaxis:**
```kusto
| summarize common_operator by column_name
```

**Parámetros:**
- common_operator: operador común como los anteriormente mencionados.
- column_name: nombre de la columna que se desea dar a la columna calculada.

**Ejemplos:**
```kusto
StormEvents
| summarize TotalStorms = count() by State
```

### Render

El operador **render** permite renderizar el resultado en un gráfico o diagrama.

**Sintaxis:**
```kusto
| render graphic_type
```

**Parámetros:**
- graphic_type: nombre del gráfico o diagrama que representará el resultado.

**Ejemplos:**
```kusto
StormEvents
| summarize TotalStorms = count() by State
| render barchart
```

### Countif

El operador **countif()** permite contar las filas en función de una condición específica.

**Sintaxis:**
```kusto
| countif(expression)
```

**Parámetros:**
- expression: expresión que hará se cuente dicho registro.

**Ejemplos:**
```kusto
StormEvents
| summarize StormsWithCropDamage = countif(DamageCrops > 0) by State
| top 5 by StormsWithCropDamage
```

### Bin

El operador **bin()** permite agregar valores numéricos o de tiempo y utilizarlos como un intervalo.

**Sintaxis:**
```kusto
| bin(column_name, format)
```

**Parámetros:**
- column_name: nombre de la columna.
- format: formato que dará lugar al intervalo.

**Ejemplos:**
```kusto
StormEvents
| where StartTime between (datetime(2007-01-01) .. datetime(2007-12-31))
    and DamageCrops > 0
| summarize EventCount = count() by bin(StartTime, 7d)
```

### Max, Min, Average

Los operadores **min()**, **max()** y **avg()** permiten calcular el valor mínimo, máximo y media de una columna.

**Sintaxis:**
```kusto
| min(column_name)
| max(column_name)
| avg(column_name)
```

**Parámetros:**
- column_name: nombre de la columna.

**Ejemplos:**
```kusto
StormEvents
| where DamageCrops > 0
| summarize
    MaxCropDamage=max(DamageCrops),
    MinCropDamage=min(DamageCrops),
    AvgCropDamage=avg(DamageCrops)
    by EventType
| sort by AvgCropDamage
```

### Sum

El operador **sum()** permite calcular la suma de los valores de una columna.

**Sintaxis:**
```kusto
| sum(column_name)
```

**Parámetros:**
- column_name: nombre de la columna.

**Ejemplos:**
```kusto
StormEvents
| where StartTime between (datetime(2007-01-01) .. datetime(2007-12-31))
    and DamageCrops > 0
| summarize CropDamage = sum(DamageCrops) by bin(StartTime, 7d)
| render timechart
```

### Round

El operador **round()** permite redondear un valor numérico.

**Sintaxis:**
```kusto
| round(column_name, num_decimals)
```

**Parámetros:**
- column_name: nombre de la columna.
- num_decimals: número de decimales del redondeo.

**Ejemplos:**
```kusto
StormEvents
| summarize
    TotalStormsInState = count(),
    StormsWithCropDamage = countif(DamageCrops > 0)
    by State
| extend PercentWithCropDamage =
    round((todouble(StormsWithCropDamage) / TotalStormsInState * 100), 2)
| sort by StormsWithCropDamage
```

## Operaciones de condición

### IFF

El operador **iff()** permite establecer una condición para una columna calculada.

**Sintaxis:**
```kusto
| if(condition, value_if_true, value_if_false)
```

**Parámetros:**
- condition: condición a realizar.
- value_if_true: valor si el resultado de la condición es verdadera.
- value_if_false: valor si el resultado de la condición es falsa.

**Ejemplos:**
```kusto
let windowStart = datetime(2007-07-01);
let windowEnd = windowStart + 13d;
StormEvents
| where EventType in ("Tornado", "Flood", "Wildfire")
| extend bin = bin_at(startofday(StartTime), 1d, windowStart)
| extend endRange = iff(bin + 7d > windowEnd, windowEnd,
                    iff(bin + 7d - 1d < windowStart, windowStart,
                        iff(bin + 7d - 1d < bin, bin, bin + 7d - 1d)))
| extend range = range(bin, endRange, 1d)
| mv-expand range to typeof(datetime)
| summarize min(DamageProperty), max(DamageProperty), round(avg(DamageProperty)) by Timestamp=bin_at(range, 1d, windowStart), EventType
| where Timestamp >= windowStart + 7d;
```

### Case

El operador **case()** permite devolver la expresión de resultado correspondiente al primer predicado satisfecho.

**Sintaxis:**
```kusto
| case([predicate1, value_if_true], case_else)
```

**Parámetros:**
- predicate1: primer predicado a comprobar.
- value_if_true: valor si el valor coincide con el primer predicado.
- case_else: sino se cumple ningún predicado, devolverá este valor.

**Ejemplos:**
```kusto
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

## Operaciones de unión

### Join

El operador **join** permite realizar consultas uniendo varias tablas.

**Sintaxis:**
```kusto
| join kind={innerunique|inner|leftouter|rightouter|fullouter|leftsemi|leftanti|anti|leftantisemi|rightsemi|rightanti|rightantisemi} column_name on table_name
```

**Parámetros:**
- innerunique|inner|leftouter|...: tipo de unión. [Ejemplos](https://learn.microsoft.com/gl-es/kusto/query/tutorials/join-data-from-multiple-tables?view=azure-data-explorer)
- column_name: nombre de la columna.
- table_name: nombre de la tabla a unir.

**Ejemplos:**
```kusto
StormEvents
| summarize PropertyDamage = sum(DamageProperty) by State
| join kind=innerunique PopulationData on State
| project State, PropertyDamagePerCapita = PropertyDamage / Population
| sort by PropertyDamagePerCapita
```

### Lookup

El operador **lookup** optimiza el rendimiento de las consultas en las que una tabla de hechos se enriquece con datos de una tabla de dimensiones. Para obtener el mejor rendimiento, el sistema asume de forma predeterminada que la tabla de la izquierda es la tabla de hechos más grande y la tabla de la derecha es la tabla de dimensiones más pequeñas. Es lo contrario de la suposición que usa el operador **join**.

**Sintaxis:**
```kusto
| lookup left_table on right_table
```

**Parámetros:**
- left_table: nombre de la tabla grande.
- right_table: nombre de la tabla pequeña.

**Ejemplos:**
```kusto
SalesFact
| lookup Products on ProductKey
| summarize TotalSales = count() by ProductCategoryName
| order by TotalSales desc
```

### Join (con subconsultas)

Las combinaciones también se pueden realizar en función de los resultados de la consulta de la misma tabla.

**Sintaxis:**
```kusto
| join kind={innerunique|inner|leftouter|rightouter|fullouter|leftsemi|leftanti|anti|leftantisemi|rightsemi|rightanti|rightantisemi} (subquery)
```

**Parámetros:**
- subquery: subconsulta a unir.

**Ejemplos:**
```kusto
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

## Visualizaciones geoespaciales

### Trazar puntos en un mapa

```kusto
StormEvents
| take 100
| project BeginLon, BeginLat
| render scatterchart with (kind = map)
```

### Trazar varias series de puntos

```kusto
StormEvents
| take 100
| project BeginLon, BeginLat, EventType
| render scatterchart with (kind = map)
```

### Usar valores GeoJSON para trazar puntos en un mapa

```kusto
StormEvents
| project BeginLon, BeginLat
| summarize by hash=geo_point_to_s2cell(BeginLon, BeginLat, 5)
| project point = geo_s2cell_to_central_point(hash)
| project lng = toreal(point.coordinates[0]), lat = toreal(point.coordinates[1])
| render scatterchart with (kind = map)
```

### Representar puntos de datos con burbujas de tamaño variable

```kusto
StormEvents
| where EventType == "Tornado"
| project BeginLon, BeginLat
| where isnotnull(BeginLat) and isnotnull(BeginLon)
| summarize count_summary=count() by hash = geo_point_to_s2cell(BeginLon, BeginLat, 4)
| project geo_s2cell_to_central_point(hash), count_summary
| extend Events = "count"
| render piechart with (kind = map)
```

### Mostrar puntos dentro de un área específica

```kusto
let southern_california = dynamic({
    "type": "Polygon",
    "coordinates": [[[-119.5, 34.5], [-115.5, 34.5], [-115.5, 32.5], [-119.5, 32.5], [-119.5, 34.5]]]});
StormEvents
| where geo_point_in_polygon(BeginLon, BeginLat, southern_california)
| project BeginLon, BeginLat
| summarize count_summary = count() by hash = geo_point_to_s2cell(BeginLon, BeginLat, 8)
| project geo_s2cell_to_central_point(hash), count_summary
| extend Events = "count"
| render piechart with (kind = map)
```

## Referencias

[Microsoft Learn - Kusto Query Language](https://learn.microsoft.com/es-es/kusto/query/)

**Tags:** Azure, KQL, Kusto, Query Language, Data Analysis
