# C# 13 - Nuevas Funcionalidades

**Author:** Javier Cousiño  
**Date:** 2024  
**Category:** [C#](../../otro/conceptos-tecnicos.md#c)  
**Version:** .NET 9

## Introducción

[C# 13](../../otro/conceptos-tecnicos.md#c-13) se enfoca en flexibilidad y rendimiento, introduciendo mejoras significativas en parámetros genéricos, sincronización de threads y colecciones. Esta versión continúa la evolución del lenguaje hacia una mayor seguridad de tipos y mejor rendimiento.

## Índice

1. [Params con colecciones](#params-con-colecciones)
2. [Lock type mejorado](#lock-type-mejorado)
3. [Ref structs en genéricos](#ref-structs-en-genéricos)
4. [Propiedades parciales](#propiedades-parciales)
5. [Ref y unsafe en iteradores y async](#ref-y-unsafe-en-iteradores-y-async)
6. [OverloadResolutionPriorityAttribute](#overloadresolutionpriorityattribute)
7. [Mejoras en método group natural type](#mejoras-en-método-group-natural-type)
8. [Implicit indexer access](#implicit-indexer-access)
9. [Nueva secuencia de escape \e](#nueva-secuencia-de-escape-e)

## Params con Colecciones

Una de las mejoras más significativas en [C# 13](../../otro/conceptos-tecnicos.md#c-13) es la flexibilidad mejorada de los parámetros `params`. Ahora puedes usar `params` con cualquier tipo de colección reconocido.

### Tipos soportados

- `System.Span<T>`
- `System.ReadOnlySpan<T>`
- Tipos que implementan `System.Collections.Generic.IEnumerable<T>` con un método `Add`
- Interfaces: `IEnumerable<T>`, `IReadOnlyCollection<T>`, `IReadOnlyList<T>`, `ICollection<T>`, `IList<T>`

### Ejemplo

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

### Ventajas

- Mayor flexibilidad en la definición de métodos
- Mejor rendimiento evitando copias innecesarias
- Menos asignaciones de memoria
- [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) más naturales para bibliotecas

## Lock Type Mejorado

[C# 13](../../otro/conceptos-tecnicos.md#c-13) introduce un nuevo tipo `System.Threading.Lock` que proporciona mejor sincronización de threads que usar un objeto `object` arbitrario.

### El tipo Lock en .NET 9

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

### Ventajas

- [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) más eficiente que `Monitor.Enter/Exit`
- Mejor rendimiento en situaciones de contención
- Generará warnings si se trata un `Lock` como objeto normal
- Espera convertirse en el mecanismo principal de bloqueo en [C#](../../otro/conceptos-tecnicos.md#c)

## Ref Structs en Genéricos

[C# 13](../../otro/conceptos-tecnicos.md#c-13) permite que tipos `ref struct` se usen como argumentos de tipo en genéricos mediante una anti-restricción.

### Anti-restricción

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

### Reglas

- Por defecto, los parámetros de tipo NO pueden ser `ref struct`
- Necesitas especificar explícitamente la anti-restricción
- El compilador aplica todas las reglas de seguridad de ref
- Permite mejor reutilización de código genérico

## Propiedades Parciales

Ahora puedes declarar propiedades parciales, útil para generadores de código.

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

### Casos de uso

- Generadores de código fuente (source generators)
- Separar interfaces de implementaciones
- Permitir que varios archivos contribuyan a una clase

## Ref y Unsafe en Iteradores y Async

[C# 13](../../otro/conceptos-tecnicos.md#c-13) permite declarar variables locales `ref` en métodos `async` e iteradores.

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

### Restricciones

- Las variables `ref` no pueden cruzar límites `await`
- Las variables `ref` no pueden cruzar límites `yield return`
- Todos los `yield return` y `await` deben estar en contextos seguros

## OverloadResolutionPriorityAttribute

Los autores de bibliotecas pueden usar este atributo para indicar qué sobrecarga es preferida.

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

## Mejoras en Método Group Natural Type

Mejoras en cómo el compilador infiere tipos de grupos de métodos.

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

Acceso implícito a indexadores en inicializadores de objetos.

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

## Nueva Secuencia de Escape \e

Nueva secuencia de escape para el carácter ESC (Escape), útil para códigos ANSI/VT100.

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

## Referencias

- [Microsoft Learn - C# 13](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-13)
- [C# 13 Explore the latest preview features - .NET Blog](https://devblogs.microsoft.com/dotnet/csharp-13-explore-preview-features/)
- [System.Threading.Lock Documentation](https://learn.microsoft.com/en-us/dotnet/api/system.threading.lock)

**Tags:** [C#](../../otro/conceptos-tecnicos.md#c), .NET 9, Genéricos, Threading, Collections, Ref Structs
