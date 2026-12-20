---
title: "C# 12 - Nuevas funcionalidades"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "dotnet"
tags:
  - ".NET"
  - "C#"
description: "Nuevas funcionalidades Constructores primarios Te permite crear propiedades en una clase desde la línea de construcción de un objeto. Código convencional: public class Student { #region Properties public int Id {get;set;} public string Name {get;set;} public string Surname {get;set;} public DateTime Birthdate {get;set;} #endregion #region Builds public Student() {} public Student(string name, string surname, DateTime birthdate) { this.Name = name; this.Surname = surname; this.Birthdate = birthdate; } public Student(int id, string name, string surname, DateTime birthdate){ this.Id = id; this.Name = name; this.Surname = surname; this.Birthdate = birthdate; } #endregion #region Methods public override string ToString() { return $\"{this.Name} {this.Surname}\"; } #endregion } ... // En otro lugar del programa var alumno = new Student(); var alumno = new Student(\"Javier\", \"Cousiño\", new DateTime(1986, 1, 5)); var alumno = new Student(24, \"Javier\", \"Cousiño\", new DateTime(1986, 1, 5)); Con los constructores primarios, quedaría tal que así:"
---
## New Features

### Primary Constructors

This allows you to create properties in a class from the object construction line.

Conventional code:

```
    public class Student {

        #region Properties

        public int Id {get;set;}
        public string Name {get;set;}
        public string Surname {get;set;}
        public DateTime Birthdate {get;set;}

        #endregion

        #region Builds

        public Student() {}

        public Student(string name, string surname, DateTime birthdate) {
            this.Name = name;
            this.Surname = surname;
            this.Birthdate = birthdate;
        }

        public Student(int id, string name, string surname, DateTime birthdate){
            this.Id = id;
            this.Name = name;
            this.Surname = surname;
            this.Birthdate = birthdate;
        } 

        #endregion

        #region Methods

        public override string ToString() {
            return $"{this.Name} {this.Surname}";
        }

        #endregion

    }

    ... // En otro lugar del programa

    var alumno = new Student();
    var alumno = new Student("Javier", "Cousiño", new DateTime(1986, 1, 5));
    var alumno = new Student(24, "Javier", "Cousiño", new DateTime(1986, 1, 5));
```

With primary constructors, it would look like this:

```
    public class Student(int id, string name, string surname, DateTime birthdate)
    {
        public int Id => id;
        public string Name => name;
        public string Surname => surname;
        public DateTime Birthdate => birthdate;
        public override string ToString() => $"{this.Name} {this.Surname}";
    }
```

We can also use this primary constructor from other constructors.

```
    public Student():this(31, "Javier", "Cousiño", new DateTime(1986, 1, 5));
```

### Collection Expressions

These are a new syntax for easily declaring all types of collections.

Before:

```
string[] weekDays = new string[] {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday" };
List<decimals> temperatures = new () { 31.4, 26.5, 14.9 };
```

With collection expressions, we would have the following code:

```
string[] weekDays =["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
List<decimals> temperatures = [31.4, 26.5, 14.9];
```

### Data Type Aliases (usings)

With this new feature, you will be able to assign an alias to a data type.

Example:

```
    using DailyValues = List<string, int>;

    DailyValues values = new DailyValues();
    values.Add("Monday", 25);
    values.Add("Thursday", 19);
```

### Optional Values in Lambdas

Now you can set optional values to the arguments of lambda functions:

```
    var completePhone = (string phone, string prefix = "+34") => $"{prefix} {phone}";
```

### New *ref readonly* Modifier

Now you can use this new modifier to indicate that the parameter will be passed by reference and cannot be modified.

```
    public decimal Calc (int a, ref readonly int b) {
        return a + b;
    }
```

### InlineArray

This attribute allows you to define a sequence of primitives. It applies the array size at compile time, not at instantiation time.

```
    [InlineArray(16)]
    public struct Students {
        private int _studentsNum;
    }

    Students list = new Students();
    list[0] = 12;
    list[1] = 9;
```

### *ExperimentalAttribute*

With this new attribute, you can indicate that a certain class is experimental and not fully tested. When someone uses that class, the compiler will show a warning indicating this.

This new attribute is located in the namespace *System.Diagnostics.CodeAnalysis*.

### Interceptors

An *interceptor* is a method that can, in a declarative way, replace a call to an interceptable method with a call to itself at compile time. This substitution occurs when the interceptor declares the source locations of the calls it intercepts.

Use an interceptor as part of a source generator to modify it, rather than adding code to an existing source compilation. The source generator replaces calls to an interceptable method with a call to the *interceptor* method.

To use interceptors, the user project must specify the property *< InterceptorsPreviewNamespaces >*. This is a list of namespaces that may contain interceptors.

```
    <InterceptorsPreviewNamespaces>$(InterceptorsPreviewNamespaces);Microsoft.AspNetCore.Http.Generated;MyLibrary.Generated</InterceptorsPreviewNamespaces>
```

## References

- [Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-12)
- [Campus MVP](https://www.campusmvp.es/recursos/post/c-12-todo-lo-nuevo-del-lenguaje-aparecido-con-net-8.aspx)
- [VariableNotFound](https://www.variablenotfound.com/2024/01/constructores-primarios-en-c-12.html)
- [NetMentor.es](https://www.netmentor.es/entrada/novedades-csharp12)