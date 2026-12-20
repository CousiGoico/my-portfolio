# C# 13 - New Features

**Author:** Javier Cousiño  
**Date:** 2024  
**Category:** [C#](../../otro/conceptos-tecnicos.md#c)  
**Version:** .NET 9

## Introduction

[C# 13](../../otro/conceptos-tecnicos.md#c-13) focuses on flexibility and performance, introducing significant improvements in generic parameters, thread synchronization, and collections. This version continues the evolution of the language toward greater type safety and improved performance.

## Table of Contents

1. [Params with Collections](#params-con-colecciones)
2. [Improved Lock Type](#lock-type-mejorado)
3. [Ref Structs in Generics](#ref-structs-en-genéricos)
4. [Partial Properties](#propiedades-parciales)
5. [Ref and Unsafe in Iterators and Async](#ref-y-unsafe-en-iteradores-y-async)
6. [OverloadResolutionPriorityAttribute](#overloadresolutionpriorityattribute)
7. [Improvements in Natural Type Group Method](#mejoras-en-método-group-natural-type)
8. [Implicit Indexer Access](#implicit-indexer-access)
9. [New Escape Sequence \e](#nueva-secuencia-de-escape-e)

## Params with Collections

One of the most significant improvements in [C# 13](../../otro/conceptos-tecnicos.md#c-13) is the enhanced flexibility of the `params` parameters. Now you can use `params` with any recognized collection type.

### Supported Types

- `System.Span<T>`
- `System.ReadOnlySpan<T>`
- Types that implement `System.Collections.Generic.IEnumerable<T>` with a method `Add`
- Interfaces: `IEnumerable<T>`, `IReadOnlyCollection<T>`, `IReadOnlyList<T>`, `ICollection<T>`, `IList<T>`

### Example

```csharp
// Antes - solo array
public void AddItems(params int[] items)
{
    foreach (var item in items)
    {
        Console.WriteLine(item);
    }
}

// Ahora - puedes usar cualquier colección
public void AddItems(params ReadOnlySpan<int> items)
{
    foreach (var item in items)
    {
        Console.WriteLine(item);
    }
}

public void AddToList(params List<string> items)
{
    foreach (var item in items)
    {
        Console.WriteLine(item);
    }
}

// Uso
AddItems(1, 2, 3, 4, 5);
AddToList("a", "b", "c");
```

### Advantages

- Greater flexibility in method definition
- Better performance by avoiding unnecessary copies
- Less memory allocation
- More natural [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) for libraries

## Improved Lock Type

[C# 13](../../otro/conceptos-tecnicos.md#c-13) introduces a new type `System.Threading.Lock` that provides better thread synchronization than using an arbitrary `object` object.

### The Lock Type in .NET 9

```csharp
// Antes - usando object
private object _lockObject = new object();

public void CriticalSection()
{
    lock (_lockObject)
    {
        // Código sincronizado
    }
}

// Ahora - usando Lock
private Lock _lock = new Lock();

public void CriticalSection()
{
    lock (_lock)
    {
        // El compilador genera mejores llamadas
    }
}

// O usando EnterScope() explícitamente
public void CriticalSection()
{
    using (var scope = _lock.EnterScope())
    {
        // Código sincronizado
        // scope se dispone automáticamente
    }
}
```

### Advantages

- More efficient [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) than `Monitor.Enter/Exit`
- Better performance in contention scenarios
- Generates warnings if a `Lock` is treated as a normal object
- Will become the primary locking mechanism in [C#](../../otro/conceptos-tecnicos.md#c)

## Ref Structs in Generics

[C# 13](../../otro/conceptos-tecnicos.md#c-13) allows `ref struct` types to be used as type arguments in generics through an anti-restriction.

### Anti-restriction

```csharp
// Define una anti-restricción que permite ref structs
public class RefStructContainer<T> where T : allows ref struct
{
    private T _value;

    public RefStructContainer(T value)
    {
        _value = value;
    }

    public T GetValue() => _value;
}

// Ref struct de ejemplo
public ref struct MyRefStruct
{
    public int Value;
    public string Name;
}

// Uso
var container = new RefStructContainer<MyRefStruct>(
    new MyRefStruct { Value = 42, Name = "Test" }
);
```

### Rules

- By default, type parameters cannot be `ref struct`
- You need to explicitly specify the anti-restriction
- The compiler applies all security rules for ref
- Enables better reuse of generic code

## Partial Properties

You can now declare partial properties, which is useful for code generators.

```csharp
// Archivo 1: Definición parcial
public partial class Person
{
    // Declaración de propiedad parcial
    public partial string Name { get; set; }
    
    public partial int Age { get; set; }
}

// Archivo 2: Implementación parcial (generada)
public partial class Person
{
    // Implementación de las propiedades
    private string _name;
    private int _age;

    public partial string Name
    {
        get => _name;
        set => _name = value;
    }

    public partial int Age
    {
        get => _age;
        set => _age = value;
    }
}
```

### Use Cases

- Source generators
- Separating interfaces from implementations
- Allowing multiple files to contribute to a class

## Ref and Unsafe in Iterators and Async

[C# 13](../../otro/conceptos-tecnicos.md#c-13) allows declaring local variables `ref` in `async` methods and iterators.

```csharp
// En métodos async
public async Task ProcessAsync(int[] array)
{
    ref int first = ref array[0];
    
    // Puedes modificar a través de la referencia
    first = 100;
    
    await Task.Delay(100);
    
    // Nota: las variables ref no pueden cruzar límites await
}

// En iteradores
public IEnumerable<int> ProcessSequence(int[] array)
{
    ref int current = ref array[0];
    
    for (int i = 0; i < array.Length; i++)
    {
        current = array[i] * 2;
        yield return current;
        
        // Nota: ref no puede cruzar límites yield return
    }
}

// Con structs ref
public ref struct RefBuffer
{
    public Span<byte> Buffer;
}

public async Task UseRefStruct()
{
    RefBuffer buffer = new();
    
    // El compilador verifica que ref no cruza await
    await Task.Delay(0);
}
```

### Constraints

- `ref` variables cannot cross `await` boundaries
- `ref` variables cannot cross `yield return` boundaries
- All `yield return` and `await` must be in safe contexts

## OverloadResolutionPriorityAttribute

Library authors can use this attribute to indicate which overload is preferred.

```csharp
// Biblioteca nueva versión
public class StringParser
{
    // Versión mejorada y preferida
    [System.Diagnostics.CodeAnalysis.OverloadResolutionPriority(1)]
    public static bool TryParse(string input, out int result)
    {
        // Implementación mejorada
        return int.TryParse(input, out result);
    }

    // Versión antigua (menos preferida)
    [System.Diagnostics.CodeAnalysis.OverloadResolutionPriority(0)]
    public static bool TryParse(string input, NumberStyles style, out int result)
    {
        return int.TryParse(input, style, null, out result);
    }
}

// Uso - se prefiere la primera sobrecarga
StringParser.TryParse("42", out var number);
```

## Improvements in Natural Type Group Method

Improvements in how the compiler infers types for method group methods.

```csharp
public class Calculator
{
    public int Add(int a, int b) => a + b;
    public int Multiply(int a, int b) => a * b;
    
    public int Add(double a, double b) => (int)(a + b);
}

var calc = new Calculator();

// Mejor inferencia de tipos
var addDelegate = calc.Add;  // Se infiere Func<int, int, int> correctamente
var multiplyDelegate = calc.Multiply;

// Mejor resolución en contextos genéricos
List<Func<int, int, int>> operations = new()
{
    calc.Add,
    calc.Multiply
};
```

## Implicit Indexer Access

Implicit access to indexers in object initializers.

```csharp
public class Configuration
{
    private Dictionary<string, string> _settings = new();
    
    public string this[string key]
    {
        get => _settings[key];
        set => _settings[key] = value;
    }
}

// Uso
var config = new Configuration
{
    // Acceso implícito a través del indexador
    ["ConnectionString"] = "Server=localhost",
    ["Database"] = "MyDB",
    ["Timeout"] = "30"
};
```

## New Escape Sequence \e

New escape sequence for the ESC (Escape) character, useful for ANSI/VT100 codes.

```csharp
// Antes - había que usar \u001b
string cursor = "Move cursor: \u001b[H";
string color = "Red text: \u001b[31mRed\u001b[0m";

// Ahora - mucho más legible
string cursor = "Move cursor: \e[H";
string color = "Red text: \e[31mRed\e[0m";

// En la consola
Console.WriteLine("\e[32mTexto verde\e[0m");
Console.WriteLine("\e[1;33mTexto amarillo en negrita\e[0m");
Console.WriteLine("\e[41mFondo rojo\e[0m");

// Desplazar cursor
Console.WriteLine("\e[2J");  // Limpiar pantalla
Console.WriteLine("\e[H");   // Ir a la posición inicial
```

## References

- [Microsoft Learn - C# 13](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-13)
- [C# 13 Explore the latest preview features - .NET Blog](https://devblogs.microsoft.com/dotnet/csharp-13-explore-preview-features/)
- [System.Threading.Lock Documentation](https://learn.microsoft.com/en-us/dotnet/api/system.threading.lock)

**Tags:** [C#](../../otro/conceptos-tecnicos.md#c), .NET 9, Generics, Threading, Collections, Ref Structs