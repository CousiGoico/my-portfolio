# C# 15 - New Features

**Author:** Javier Cousiño  
**Date:** 2026  
**Category:** [C#](../../otro/conceptos-tecnicos.md#c)  
**Version:** .NET 11

## Introduction

[C# 15](../../otro/conceptos-tecnicos.md#c-15) introduces innovative features such as union types, closed hierarchies, extension indexers, and a redesigned unsafe model. These features significantly improve the expressiveness and safety of the language.

## Table of Contents

1. [Union Types](#tipos-unión)
2. [Closed Hierarchies](#jerarquías-cerradas)
3. [Extension Indexers](#indexadores-de-extensión)
4. [Labeled break and continue](#break-y-continue-etiquetados)
5. [Arguments in collection expressions](#argumentos-en-expresiones-de-colección)
6. [Redesigned unsafe model](#modelo-unsafe-rediseñado)
7. [Non-virtual static interface members](#miembros-de-interfaz-estática-no-virtuales)
8. [Memory safety (preview)](#memory-safety-preview)

## Union Types

Union types allow you to specify exactly what types a value can contain, providing stronger type safety than `object` or interfaces.

```csharp
// Definir un tipo unión
public union Animal
{
    case Cat;
    case Dog;
    case Bird;
}

public class Cat
{
    public string Name { get; set; }
    public void Meow() => Console.WriteLine("Meow!");
}

public class Dog
{
    public string Name { get; set; }
    public void Bark() => Console.WriteLine("Woof!");
}

public class Bird
{
    public string Name { get; set; }
    public void Chirp() => Console.WriteLine("Tweet!");
}

// Uso
Animal pet = new Cat { Name = "Whiskers" };

// Pattern matching con tipos unión
string Describe(Animal animal) => animal switch
{
    Cat cat => $"Cat: {cat.Name}",
    Dog dog => $"Dog: {dog.Name}",
    Bird bird => $"Bird: {bird.Name}",
};
```

### Advantages over object

```csharp
// Con object - no hay garantía de tipo
public void ProcessValue(object value)
{
    // ¿Qué tipo puede ser? Podría ser cualquier cosa
    // Necesitas casting inseguro o comprobaciones
}

// Con tipos unión - garantía de tipo
public void ProcessValue(Animal animal)
{
    // Solo puede ser Cat, Dog o Bird
    // Pattern matching es seguro y exhaustivo
}
```

### Implicit Conversions

```csharp
public union Pet
{
    case Cat;
    case Dog;
}

Pet myPet = new Cat();      // Conversión implícita
myPet = new Dog();          // Conversión implícita

Cat myCat = (Cat)myPet;     // Casting explícito
```

## Closed Hierarchies

The modifier `closed` allows you to restrict the set of types that can derive from a class within the same assembly.

```csharp
// Clase cerrada - solo puede ser derivada en este assembly
public closed class Animal
{
    public virtual string Sound() => "";
}

// Estos tipos pueden derivar de Animal
public class Dog : Animal
{
    public override string Sound() => "Woof!";
}

public class Cat : Animal
{
    public override string Sound() => "Meow!";
}

// En otro assembly - error: no puedes derivar de una clase cerrada
// public class MyAnimal : Animal { }  // ERROR!

// Uso
public string GetSound(Animal animal) => animal switch
{
    Dog => "Woof!",
    Cat => "Meow!",
    // El compilador sabe que solo hay dos tipos posibles
};
```

### Benefits

- Fixed set of direct descendants at compile time
- Better compiler optimization
- More efficient pattern matching
- [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) that is safer and more controlled

## Extension Indexers

You can now declare indexers in extension blocks.

```csharp
public static class StringExtensions
{
    // Indexador de extensión
    public static char this[this string str, int index]
    {
        get => str[index];
    }
}

public static class DictionaryExtensions
{
    // Indexador de extensión para diccionario
    public static V GetOrDefault<K, V>(
        this Dictionary<K, V> dict, K key, V defaultValue)
    {
        return dict.TryGetValue(key, out var value) 
            ? value 
            : defaultValue;
    }
}

// Uso
string text = "Hello";
char ch = text[1];  // 'e' - usando indexador de extensión

var dict = new Dictionary<string, int>
{
    ["age"] = 30
};
int age = dict["age"];
int missing = dict.GetOrDefault("name", -1);  // -1
```

### Considerations

- Indexers are always instance members
- The extension block must include a named receiver parameter
- Syntax: `this[receiver_type receiver, params]`

## Labeled break and continue

You can label loops and switch targets, allowing `break` and `continue` directly in nested loops.

```csharp
// Antes - necesitabas banderas o goto
int result = -1;
bool found = false;

for (int i = 0; i < 10; i++)
{
    for (int j = 0; j < 10; j++)
    {
        if (array[i, j] == target)
        {
            result = array[i, j];
            found = true;
            break;
        }
    }
    if (found) break;
}

// Ahora - break etiquetado
int result = -1;

outerLoop: for (int i = 0; i < 10; i++)
{
    for (int j = 0; j < 10; j++)
    {
        if (array[i, j] == target)
        {
            result = array[i, j];
            break outerLoop;  // Sale del bucle externo
        }
    }
}

// Continue etiquetado
outerLoop: for (int i = 0; i < 10; i++)
{
    for (int j = 0; j < 10; j++)
    {
        if (shouldSkip[i, j])
            continue outerLoop;  // Siguiente iteración del bucle externo
            
        Process(array[i, j]);
    }
}
```

### Advantages

- More readable than boolean flags
- Safer than `goto`
- Clear intention of control flow
- Cleaner diffs

## Arguments in Collection Expressions

You can now pass arguments to a constructor or factory method via collection expression syntax.

```csharp
// Usar with(...) como primer elemento
List<string> names = [with(capacity: 100), "Alice", "Bob", "Charlie"];

// Especificar comparador
Dictionary<string, int> lookup = [
    with(StringComparer.OrdinalIgnoreCase),
    ["Name", 1],
    ["name", 2]
];

// Conjunto con capacidad inicial
HashSet<int> numbers = [with(capacity: 1000), 1, 2, 3, 4, 5];

// Constructor personalizado
public class MyCollection<T> : List<T>
{
    public MyCollection(int capacity) : base(capacity) { }
}

MyCollection<int> values = [with(50), 10, 20, 30];
```

## Redesigned Unsafe Model

[C# 15](../../otro/conceptos-tecnicos.md#c-15) redefines the `unsafe` model, moving from a syntax marker to a contract that the compiler cannot verify.

### Pointer Type Declarations

```csharp
// Antes - necesitabas un contexto unsafe
unsafe
{
    int* ptr = null;
    int** ptrPtr = null;
}

// Ahora - no necesitas unsafe para declarar tipos
int* ptr;           // Seguro declarar
int** ptrPtr;       // Seguro declarar

void* voidPtr;      // Seguro declarar
```

### Operations That Still Are Unsafe

```csharp
unsafe
{
    int x = 42;
    int* ptr = &x;      // Tomar dirección - seguro en C# 15
    
    // Estas operaciones REQUIEREN unsafe:
    int value = *ptr;   // Desreferenciar - UNSAFE
    ptr->SomeMethod();  // Acceso a miembros - UNSAFE
    int element = ptr[0];  // Acceso a elementos - UNSAFE
    
    // Expresión unsafe
    int deref = unsafe (*ptr);  // También válido
}
```

### Improved Unsafe Context

```csharp
// Unsafe explícito en expresión
public class SafeClass
{
    public int DereferencePointer(int* ptr)
    {
        // Expresión unsafe para una única operación
        return unsafe (*ptr);
    }
}

// Fixed statement - ahora más flexible
int[] array = { 1, 2, 3 };
fixed (int* ptr = array)
{
    // Código con puntero
    int value = *ptr;
}

// Stackalloc a puntero
Span<int> stack = stackalloc int[10];
int* ptr = unsafe (Span<int>)stack;
```

## Non-virtual Static Interface Members

Support for non-virtual static interface members in older runtimes.

```csharp
public interface INumeric<T>
{
    // Miembro estático virtual
    static abstract T operator +(T left, T right);
    
    // Miembro estático no virtual - nuevo en C# 15
    static T Zero => default;
    
    static string Name { get; }
}

public struct Complex : INumeric<Complex>
{
    public double Real, Imag;
    
    public static Complex operator +(Complex left, Complex right) =>
        new() { Real = left.Real + right.Real, Imag = left.Imag + right.Imag };
    
    public static string Name => "Complex";
}
```

## Memory Safety (Preview)

[C# 15](../../otro/conceptos-tecnicos.md#c-15) introduces memory safety features in preview.

```csharp
// Atributo de seguridad de memoria
[System.Runtime.CompilerServices.MemorySafe]
public unsafe class SafePointerWrapper
{
    private int* _ptr;
    
    public SafePointerWrapper(int* ptr)
    {
        _ptr = ptr;
    }
    
    public int GetValue()
    {
        return *_ptr;  // Compilador verifica seguridad
    }
}
```

## References

- [Microsoft Learn - C# 15](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15)
- [Explore new features in C# 15 - .NET Blog](https://devblogs.microsoft.com/dotnet/explore-csharp-15/)
- [Union Types Proposal](https://github.com/dotnet/csharplang/discussions/7050)
- [Closed Hierarchies](https://github.com/dotnet/csharplang/issues/8773)

**Tags:** [C#](../../otro/conceptos-tecnicos.md#c), .NET 11, Union Types, Unsafe, Pointers, Closed Hierarchies