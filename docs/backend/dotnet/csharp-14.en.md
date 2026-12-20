# C# 14 - New Features

**Author:** Javier Cousiño  
**Date:** 2025  
**Category:** [C#](../../otro/conceptos-tecnicos.md#c)  
**Version:** .NET 10

## Introduction

[C# 14](../../otro/conceptos-tecnicos.md#c-14) focuses on reducing syntactic friction for everyday tasks, allowing you to focus on domain logic rather than ceremony. The features aim to eliminate boilerplate, simplify lambda expressions, improve partial types, and make the function `nameof` more expressive.

## Table of Contents

1. [Extension Members](#extension-members)
2. [Keyword Field](#keyword-field)
3. [Lambda with Modifiers](#lambda-with-modifiers)
4. [Null-Conditional Assignment](#null-conditional-assignment)
5. [nameof with Unconstrained Generics](#nameof-with-unconstrained-generics)
6. [Improved Span and ReadOnlySpan](#improved-span-and-readonlyspan)
7. [Events and Partial Constructors](#events-and-partial-constructors)
8. [Compound Assignment Operators](#compound-assignment-operators)

## Extension Members

The most important feature of [C# 14](../../otro/conceptos-tecnicos.md#c-14): you can now declare extension properties, extension operators, and extension static members.

### Extension Properties

```csharp
// Extend an existing type with a property
public static class StringExtensions
{
    public static string FirstCharUpper(this string str)
    {
        get => str.Length > 0 
            ? char.ToUpper(str[0]) + str[1..] 
            : str;
    }
}

// Usage
string text = "hello";
string capitalized = text.FirstCharUpper;  // "Hello"
```

### Extension Operators

```csharp
public static class PointExtensions
{
    // Extension operator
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

// Usage
var p1 = new Point(1, 2);
var p2 = new Point(3, 4);
var p3 = p1 + p2;  // (4, 6)
var p4 = 2 * p1;   // (2, 4)
```

### Extension Static Members

```csharp
public static class DateTimeExtensions
{
    // Extension static member
    public static DateTime operator checked +(
        this DateTime d, TimeSpan t)
    {
        return d.Add(t);
    }
    
    public static DateTime Now 
        => DateTime.UtcNow;
}

// Accessed as a static member
var now = DateTime.Now;
```

## Keyword Field

The [token](../../otro/conceptos-tecnicos.md#token) `field` allows you to write a property body without explicitly declaring a backing field. The compiler automatically synthesizes the field.

### Simple Properties

```csharp
// Before - a private field was required
private string _name;
public string Name
{
    get => _name;
    set => _name = value;
}

// Now - the compiler creates the backing field automatically
public string Name
{
    get => field;
    set => field = value;
}

// Or simply
public string Name { get; set; }
```

### Custom Logic

```csharp
public class Person
{
    private int _age;
    
    // Validation with the field keyword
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

### Advantages

- Avoids creating private backing fields
- Keeps classes visually lighter
- Version control diffs are smaller
- Better for generated or source-generated types

## Lambda with Modifiers

You can now apply modifiers like `ref`, `const`, and `unsafe` to simple lambda parameters.

```csharp
// ref parameter in a lambda
var numbers = new List<int> { 1, 2, 3 };
var increment = (ref int x) => x++;

// Usage
for (int i = 0; i < numbers.Count; i++)
{
    increment(ref numbers[i]);
}
// numbers is now [2, 3, 4]

// const parameter
var validateLength = (const string text) =>
{
    return text.Length > 0;
};

// unsafe parameter
unsafe
{
    var dereference = (unsafe int* ptr) => *ptr;
}
```

## Null-Conditional Assignment

The null-conditional operators `?.` and `?[]` can now be used on the left side of assignments.

```csharp
public class Customer
{
    public string Name { get; set; }
    public Dictionary<string, string> Attributes { get; set; }
}

// Before - an explicit check was required
Customer customer = GetCustomer();
if (customer?.Name != null)
{
    customer.Name = "New Name";
}

// Now - null-conditional assignment
customer?.Name = "New Name";

// It also works with indexes
var attributes = new Dictionary<string, string>();
customer?.Attributes?["Key"] = "Value";

// With compound operators
customer?.Attributes?["Count"] += 1;
```

### Rules

- The operator `?` prevents assignment if the receiver is null
- Works with `+=`, `-=`, `*=`, and other compound operators
- Does not work with `++` and `--`

## nameof with Unconstrained Generics

Now `nameof` accepts unconstrained generic types.

```csharp
// Before - only closed (bound) types
nameof(List<int>)      // "List"
nameof(Dictionary<string, int>)  // "Dictionary"

// Now - also open (unbound) types
nameof(List<>)         // "List"
nameof(Dictionary<,>)  // "Dictionary"

// Useful for generic reflection
public class GenericHelper
{
    public static string GetGenericName<T>()
    {
        // Get the base name without specifying arguments
        return nameof(List<>);  // "List"
    }
    
    public static void LogGenericType<T1, T2>()
    {
        Console.WriteLine($"Type: {nameof(Dictionary<,>)}");
    }
}
```

## Improved Span and ReadOnlySpan

[C# 14](../../otro/conceptos-tecnicos.md#c-14) introduces first-class support for `Span<T>` and `ReadOnlySpan<T>` with new implicit conversions.

```csharp
// Improved implicit conversions
int[] array = { 1, 2, 3 };
Span<int> span = array;              // Already existed
ReadOnlySpan<int> rospan = array;    // Already existed

// New: conversions between Span and ReadOnlySpan
Span<int> s = new Span<int>(array);
ReadOnlySpan<int> ros = s;           // Improved conversion

// Better composition with other conversions
public void ProcessData(ReadOnlySpan<byte> data) { }

byte[] buffer = new byte[256];
ProcessData(buffer);                 // Better inference

// Span as the receiver of extension methods
"hello".AsSpan().IndexOf('l');
```

### Advantages

- More natural code with Span types
- Better [inference](../../otro/conceptos-tecnicos.md#inferencia) of generic types
- Fewer temporaries, fewer boundary checks
- Better performance in critical operations

## Events and Partial Constructors

You can now declare partial events and partial constructors, allowing multiple files to contribute.

```csharp
// File 1: Partial definition
public partial class EventBus
{
    // Partial event
    public partial event EventHandler OnDataReceived;
    
    // Partial constructor
    public partial EventBus();
}

// File 2: Partial implementation (generated)
public partial class EventBus
{
    // Event implementation
    public partial event EventHandler OnDataReceived
    {
        add { /* add logic */ }
        remove { /* remove logic */ }
    }
    
    // Constructor implementation
    public partial EventBus()
    {
        // Initialization
    }
}
```

### Use Cases

- Code generators (source generators)
- Multiple files contributing to a class
- Separating interface from implementation

## Compound Assignment Operators

You can explicitly declare compound assignment operators (`+=`, `-=`, etc.).

```csharp
public struct Vector
{
    public double X, Y;
    
    public Vector(double x, double y) => (X, Y) = (x, y);
    
    // Standard + operator
    public static Vector operator +(Vector a, Vector b) =>
        new(a.X + b.X, a.Y + b.Y);
    
    // Explicit compound assignment operator
    public static Vector operator +=(Vector a, Vector b) =>
        a + b;
    
    public static Vector operator *=(Vector a, double scalar) =>
        new(a.X * scalar, a.Y * scalar);
}

// Usage
var v1 = new Vector(1, 2);
var v2 = new Vector(3, 4);
v1 += v2;              // Calls operator +=
v1 *= 2;               // Calls operator *=
```

### Benefits

- Direct dispatch to the operator
- Avoids unnecessary temporaries
- Better inlining in the [framework](../../otro/conceptos-tecnicos.md#framework)
- More idiomatic APIs for numeric libraries

## References

- [Microsoft Learn - C# 14](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14)
- [Introducing C# 14 - .NET Blog](https://devblogs.microsoft.com/dotnet/introducing-csharp-14/)
- [Extension Members Specification](https://github.com/dotnet/csharplang/blob/main/proposals/csharp-14.0/extension-members.md)

**Tags:** [C#](../../otro/conceptos-tecnicos.md#c), .NET 10, Extensions, Lambda, Span, Partial Types