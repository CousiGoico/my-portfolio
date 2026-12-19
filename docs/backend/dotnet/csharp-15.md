# C# 15 - Nuevas Funcionalidades

**Author:** Javier Cousiño  
**Date:** 2026  
**Category:** [C#](../../otro/conceptos-tecnicos.md#c)  
**Version:** .NET 11

## Introducción

[C# 15](../../otro/conceptos-tecnicos.md#c-15) introduce características innovadoras como tipos unión, jerarquías cerradas, indexadores de extensión y un modelo de unsafe rediseñado. Estas características mejoran significativamente la expresividad y seguridad del lenguaje.

## Índice

1. [Tipos unión (Union Types)](#tipos-unión)
2. [Jerarquías cerradas](#jerarquías-cerradas)
3. [Indexadores de extensión](#indexadores-de-extensión)
4. [Break y continue etiquetados](#break-y-continue-etiquetados)
5. [Argumentos en expresiones de colección](#argumentos-en-expresiones-de-colección)
6. [Modelo unsafe rediseñado](#modelo-unsafe-rediseñado)
7. [Miembros de interfaz estática no virtuales](#miembros-de-interfaz-estática-no-virtuales)
8. [Memory safety (preview)](#memory-safety-preview)

## Tipos Unión

Los tipos unión permiten especificar exactamente qué tipos puede contener un valor, proporcionando seguridad de tipos más fuerte que `object` o interfaces.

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

### Ventajas respecto a object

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

### Conversiones implícitas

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

## Jerarquías Cerradas

El modificador `closed` permite restringir el conjunto de tipos que pueden derivar de una clase dentro del mismo assembly.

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

### Beneficios

- Conjunto fijo de descendientes directos en tiempo de compilación
- Mejor optimización del compilador
- Pattern matching más eficiente
- [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) más segura y controlada

## Indexadores de Extensión

Ahora puedes declarar indexadores en bloques de extensión.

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

### Consideraciones

- Los indexadores siempre son miembros de instancia
- El bloque de extensión debe incluir un parámetro receptor nombrado
- Sintaxis: `this[receiver_type receiver, params]`

## Break y Continue Etiquetados

Puedes etiquetar bucles y objetivos de switch, permitiendo `break` y `continue` directos en bucles anidados.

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

### Ventajas

- Código más legible que banderas booleanas
- Más seguro que `goto`
- Intención clara de flujo de control
- Diffs más limpios

## Argumentos en Expresiones de Colección

Ahora puedes pasar argumentos al constructor o método factory mediante sintaxis de expresión de colección.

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

## Modelo Unsafe Rediseñado

[C# 15](../../otro/conceptos-tecnicos.md#c-15) redefine el modelo `unsafe` pasando de un marcador de sintaxis a un contrato que el compilador no puede verificar.

### Declaración de tipos de puntero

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

### Operaciones que siguen siendo unsafe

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

### Contexto unsafe mejorado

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

## Miembros de Interfaz Estática No Virtuales

Soporte para miembros de interfaz estática no virtuales en runtimes más antiguos.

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

[C# 15](../../otro/conceptos-tecnicos.md#c-15) introduce características de seguridad de memoria en vista previa.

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

## Referencias

- [Microsoft Learn - C# 15](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15)
- [Explore new features in C# 15 - .NET Blog](https://devblogs.microsoft.com/dotnet/explore-csharp-15/)
- [Union Types Proposal](https://github.com/dotnet/csharplang/discussions/7050)
- [Closed Hierarchies](https://github.com/dotnet/csharplang/issues/8773)

**Tags:** [C#](../../otro/conceptos-tecnicos.md#c), .NET 11, Union Types, Unsafe, Punteros, Jerarquías Cerradas
