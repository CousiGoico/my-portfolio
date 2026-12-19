# C# 14 - Nuevas Funcionalidades

**Author:** Javier Cousiño  
**Date:** 2025  
**Category:** [C#](../../otro/conceptos-tecnicos.md#c)  
**Version:** .NET 10

## Introducción

[C# 14](../../otro/conceptos-tecnicos.md#c-14) se enfoca en reducir la fricción sintáctica para tareas cotidianas, permitiendo que te concentres en la lógica de dominio en lugar de ceremonia. Las características buscan eliminar boilerplate, simplificar declaraciones lambda, mejorar tipos parciales y hacer más expresiva la función `nameof`.

## Índice

1. [Miembros de extensión](#miembros-de-extensión)
2. [Keyword field](#keyword-field)
3. [Lambda con modificadores](#lambda-con-modificadores)
4. [Asignación null-condicional](#asignación-null-condicional)
5. [Nameof con genéricos no vinculados](#nameof-con-genéricos-no-vinculados)
6. [Span y ReadOnlySpan mejorados](#span-y-readonlyspan-mejorados)
7. [Eventos y constructores parciales](#eventos-y-constructores-parciales)
8. [Operadores de asignación compuesta](#operadores-de-asignación-compuesta)

## Miembros de Extensión

La característica más importante de [C# 14](../../otro/conceptos-tecnicos.md#c-14): ahora puedes declarar propiedades de extensión, operadores de extensión y miembros estáticos de extensión.

### Propiedades de extensión

```csharp
// Extender un tipo existente con una propiedad
public static class StringExtensions
{
    public static string FirstCharUpper(this string str)
    {
        get => str.Length > 0 
            ? char.ToUpper(str[0]) + str[1..] 
            : str;
    }
}

// Uso
string text = "hello";
string capitalized = text.FirstCharUpper;  // "Hello"
```

### Operadores de extensión

```csharp
public static class PointExtensions
{
    // Operador de extensión
    public static Point operator +(Point a, this Point b)
    {
        return new Point(a.X + b.X, a.Y + b.Y);
    }
    
    public static Point operator *(int scalar, this Point p)
    {
        return new Point(p.X * scalar, p.Y * scalar);
    }
}

public struct Point
{
    public int X, Y;
    public Point(int x, int y) => (X, Y) = (x, y);
}

// Uso
var p1 = new Point(1, 2);
var p2 = new Point(3, 4);
var p3 = p1 + p2;  // (4, 6)
var p4 = 2 * p1;   // (2, 4)
```

### Miembros estáticos de extensión

```csharp
public static class DateTimeExtensions
{
    // Miembro estático de extensión
    public static DateTime operator checked +(
        this DateTime d, TimeSpan t)
    {
        return d.Add(t);
    }
    
    public static DateTime Now 
        => DateTime.UtcNow;
}

// Acceso como si fuera miembro estático
var now = DateTime.Now;
```

## Keyword field

El [token](../../otro/conceptos-tecnicos.md#token) `field` te permite escribir un cuerpo de propiedad sin declarar un campo de respaldo explícito. El compilador sintetiza automáticamente el campo.

### Propiedades simples

```csharp
// Antes - necesitabas un campo privado
private string _name;
public string Name
{
    get => _name;
    set => _name = value;
}

// Ahora - el compilador crea el campo automáticamente
public string Name
{
    get => field;
    set => field = value;
}

// O simplemente
public string Name { get; set; }
```

### Lógica personalizada

```csharp
public class Person
{
    private int _age;
    
    // Validación con field keyword
    public int Age
    {
        get => field;
        set => field = value >= 0 ? value : 0;
    }
    
    public decimal Salary
    {
        get => field;
        set => field = Math.Max(0, value);
    }
}
```

### Ventajas

- Evita crear campos privados nómina
- Mantiene las clases visualmente más ligeras
- Los diffs en control de versiones son más pequeños
- Mejor para generated o source-generated types

## Lambda con Modificadores

Ahora puedes aplicar modificadores como `ref`, `const`, y `unsafe` a parámetros simples de lambda.

```csharp
// Parámetro ref en lambda
var numbers = new List<int> { 1, 2, 3 };
var increment = (ref int x) => x++;

// Uso
for (int i = 0; i < numbers.Count; i++)
{
    increment(ref numbers[i]);
}
// numbers es ahora [2, 3, 4]

// Parámetro const
var validateLength = (const string text) =>
{
    return text.Length > 0;
};

// Parámetro unsafe
unsafe
{
    var dereference = (unsafe int* ptr) => *ptr;
}
```

## Asignación Null-Condicional

Los operadores null-condicionales `?.` y `?[]` ahora pueden usarse en el lado izquierdo de asignaciones.

```csharp
public class Customer
{
    public string Name { get; set; }
    public Dictionary<string, string> Attributes { get; set; }
}

// Antes - necesitabas una comprobación explícita
Customer customer = GetCustomer();
if (customer?.Name != null)
{
    customer.Name = "New Name";
}

// Ahora - asignación null-condicional
customer?.Name = "New Name";

// También funciona con índices
var attributes = new Dictionary<string, string>();
customer?.Attributes?["Key"] = "Value";

// Con operadores compuestos
customer?.Attributes?["Count"] += 1;
```

### Reglas

- El operador `?` impide la asignación si el receptor es nulo
- Funciona con `+=`, `-=`, `*=` y otros operadores compuestos
- NO funciona con `++` y `--`

## Nameof con Genéricos No Vinculados

Ahora `nameof` acepta tipos genéricos no vinculados.

```csharp
// Antes - solo tipos vinculados (cerrados)
nameof(List<int>)      // "List"
nameof(Dictionary<string, int>)  // "Dictionary"

// Ahora - también tipos no vinculados (abiertos)
nameof(List<>)         // "List"
nameof(Dictionary<,>)  // "Dictionary"

// Útil en reflección genérica
public class GenericHelper
{
    public static string GetGenericName<T>()
    {
        // Obtener el nombre base sin especificar argumentos
        return nameof(List<>);  // "List"
    }
    
    public static void LogGenericType<T1, T2>()
    {
        Console.WriteLine($"Type: {nameof(Dictionary<,>)}");
    }
}
```

## Span y ReadOnlySpan Mejorados

[C# 14](../../otro/conceptos-tecnicos.md#c-14) introduce soporte de primera clase para `Span<T>` y `ReadOnlySpan<T>` con nuevas conversiones implícitas.

```csharp
// Conversiones implícitas mejoradas
int[] array = { 1, 2, 3 };
Span<int> span = array;              // Ya existía
ReadOnlySpan<int> rospan = array;    // Ya existía

// Nueva: conversiones entre Span y ReadOnlySpan
Span<int> s = new Span<int>(array);
ReadOnlySpan<int> ros = s;           // Conversión mejorada

// Mejor composición con otras conversiones
public void ProcessData(ReadOnlySpan<byte> data) { }

byte[] buffer = new byte[256];
ProcessData(buffer);                 // Mejor inferencia

// Span como receptor de métodos de extensión
"hello".AsSpan().IndexOf('l');
```

### Ventajas

- Código más natural con tipos Span
- Mejor [inferencia](../../otro/conceptos-tecnicos.md#inferencia) de tipos genéricos
- Menos temporales, menos comprobaciones de límites
- Mejor rendimiento en operaciones críticas

## Eventos y Constructores Parciales

Ahora puedes declarar eventos y constructores parciales, permitiendo que múltiples archivos contribuyan.

```csharp
// Archivo 1: Definición parcial
public partial class EventBus
{
    // Evento parcial
    public partial event EventHandler OnDataReceived;
    
    // Constructor parcial
    public partial EventBus();
}

// Archivo 2: Implementación parcial (generada)
public partial class EventBus
{
    // Implementación del evento
    public partial event EventHandler OnDataReceived
    {
        add { /* agregar lógica */ }
        remove { /* remover lógica */ }
    }
    
    // Implementación del constructor
    public partial EventBus()
    {
        // Inicialización
    }
}
```

### Casos de uso

- Generadores de código (source generators)
- Múltiples archivos contribuyendo a una clase
- Separar interfaz de implementación

## Operadores de Asignación Compuesta

Puedes declarar operadores de asignación compuesta (`+=`, `-=`, etc.) explícitamente.

```csharp
public struct Vector
{
    public double X, Y;
    
    public Vector(double x, double y) => (X, Y) = (x, y);
    
    // Operador + estándar
    public static Vector operator +(Vector a, Vector b) =>
        new(a.X + b.X, a.Y + b.Y);
    
    // Operador de asignación compuesta explícito
    public static Vector operator +=(Vector a, Vector b) =>
        a + b;
    
    public static Vector operator *=(Vector a, double scalar) =>
        new(a.X * scalar, a.Y * scalar);
}

// Uso
var v1 = new Vector(1, 2);
var v2 = new Vector(3, 4);
v1 += v2;              // Llama a operator +=
v1 *= 2;               // Llama a operator *=
```

### Beneficios

- Despacho directo al operador
- Evita temporales innecesarios
- Mejor inlining en el [framework](../../otro/conceptos-tecnicos.md#framework)
- APIs más idiomáticas para bibliotecas numéricas

## Referencias

- [Microsoft Learn - C# 14](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14)
- [Introducing C# 14 - .NET Blog](https://devblogs.microsoft.com/dotnet/introducing-csharp-14/)
- [Extension Members Specification](https://github.com/dotnet/csharplang/blob/main/proposals/csharp-14.0/extension-members.md)

**Tags:** [C#](../../otro/conceptos-tecnicos.md#c), .NET 10, Extensiones, Lambda, Span, Partial Types
