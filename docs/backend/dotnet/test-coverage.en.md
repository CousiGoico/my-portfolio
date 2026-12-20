# Test & Coverage

**Author:** admin  
**Date:** 04/19/2024  
**Category:** [C#](../../otro/conceptos-tecnicos.md#c)

## Tests and Coverage

### Introduction

In our daily work, we need our projects to be reliable. To ensure effectiveness, tests are created that demonstrate the solidity of the architecture and the code we program, and to measure these tests, there is coverage that indicates the % of code covered by the tests.

### Testing Frameworks

In [C#](../../otro/conceptos-tecnicos.md#c), I know three testing frameworks (there are surely more):

- **MSTest**: MSTest is Microsoft's testing framework for all .NET languages. It is extensible and works with the [.NET CLI](../../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) and Visual Studio.

- **NUnit**: NUnit is a unit testing framework for all .NET languages. Initially ported from JUnit, the current production version, version 3, has been completely rewritten with many new features and support for a wide range of .NET platforms.

- **xUnit**: xUnit.net is a free, open-source, community-focused unit testing tool for .NET [Framework](../../otro/conceptos-tecnicos.md#framework). Written by the original inventor of NUnit v2, xUnit.net is the latest technology for unit testing [C#](../../otro/conceptos-tecnicos.md#c), F#, VB.NET, and other .NET languages. xUnit.net works with ReSharper, CodeRush, TestDriven.NET, and Xamarin. It is part of the .NET Foundation and operates under its code of conduct. It has an Apache 2 license (an OSI-approved license).

### Structure of a Test

Best practices indicate that tests should follow the AAA pattern (Arrange, Act, Assert):

- The **Arrange** section of a unit test method initializes objects and sets the value of the data passed to the method under test.

- The **Act** section invokes the method under test with the organized parameters.

- The **Assert** section checks whether the method under test behaves as expected.

### Creating a Test

To create a test, you need to create a class in which you will create methods in a specific way to indicate that they are tests. Subsequently, you proceed to run the tests using the `dotnet` command or tools provided by the IDE you are using.

#### MSTest

In the case of using this [framework](../../otro/conceptos-tecnicos.md#framework), we will set the label `[TestClass]` to the class and the label `[TestMethod]` to the corresponding method.

```csharp
[TestClass]
public class Bank {

    [TestMethod]
    public void Calc()
    {
        // arrange
        double currentBalance = 10.0;
        double withdrawal = 1.0;
        double expected = 9.0;
        var account = new CheckingAccount("JohnDoe", currentBalance);

        // act
        account.Withdraw(withdrawal);

        // assert
        Assert.AreEqual(expected, account.Balance);
    }
}
```

#### NUnit

In the case of using this [framework](../../otro/conceptos-tecnicos.md#framework), we will set the label `[TestFixture]` to the class and the label `[Test]` to the corresponding method.

```csharp
[TestFixture]
public class PrimeService_IsPrimeShould
{
    private PrimeService _primeService;

    [SetUp]
    public void SetUp()
    {
        _primeService = new PrimeService();
    }

    [Test]
    public void IsPrime_InputIs1_ReturnFalse()
    {
         // act
        var result = _primeService.IsPrime(1);

         // assert
        Assert.That(result, Is.False, "1 should not be prime");
    }
}
```

#### xUnit

In the case of using this [framework](../../otro/conceptos-tecnicos.md#framework), we will set the label `[Fact]` to the corresponding method.

```csharp
[Fact]
public void Calc()
{
    // arrange
    double currentBalance = 10.0;
    double withdrawal = 1.0;
    double expected = 9.0;
    var account = new CheckingAccount("JohnDoe", currentBalance);

    // act
    account.Withdraw(withdrawal);

    // assert
    Assert.AreEqual(expected, account.Balance);
}
```

### Running Tests

To run tests, we can use the tools provided by our IDE, which will detect the tests to process, or we can use the [**dotnet test**](https://learn.microsoft.com/es-es/dotnet/core/tools/dotnet-test) command, which allows us to run tests programmatically. Every time we launch the command, the project or solution we ask to test is restored and compiled.

This command has several useful arguments that we can use:

- **--no-build**: to prevent the execution from performing the build, which we can do manually beforehand.

- **--no-restore**: to prevent the execution from performing the restore.

- **--results-directory**: directory where test results will be saved. If it does not exist, it is created.

- **-r**: runtime to use.

- **-t**: lists the detected tests instead of running them.

- **--filter**: filters the tests in the current project with the given expression. Only the tests that match the filter expression are executed.

### Code Coverage Tools

- **Data Collectors**: monitor test execution and collect information in various output formats such as [XML](../../otro/conceptos-tecnicos.md#xml-lenguaje-de-marcado-extensible) and [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript), about the test series.

- **Report Generators**: use the data collected from the test series to generate reports, often as styled HTML.

.NET includes an integrated code coverage data collector called **dotnet-coverage**, which generates a .coverage binary file that can be used to generate reports. The binary file is not readable by users and must be converted to a readable format to be used for generating reports.

> **TIP**: [dotnet-coverage](https://learn.microsoft.com/es-es/dotnet/core/additional-tools/dotnet-coverage) is a cross-platform tool that can be used to convert the binary test coverage result file to a user-readable format.

#### Coverlet

**Coverlet** is an open-source alternative to the integrated collector. It generates test results as readable [XML](../../otro/conceptos-tecnicos.md#xml-lenguaje-de-marcado-extensible) Coverage files that can then be used to generate HTML reports. To use Coverlet for code coverage, an existing unit test project must have the [coverlet.msbuild](https://www.nuget.org/packages/coverlet.msbuild) package dependencies.

#### Report Generator

You can create a report with the collected data using the tool [ReportGenerator](https://github.com/danielpalme/ReportGenerator), installing it with the following command:

```bash
dotnet tool install -g dotnet-reportgenerator-globaltool
```

The resulting report would look like this:

![test-report](https://c0us1.net/wp-content/uploads/2024/04/test-report.png)

## References

- [Microsoft Learn - Testing](https://learn.microsoft.com/es-es/dotnet/core/testing/)
- [NUnit](https://nunit.org/)
- [xUnit](https://xunit.net/)
- [Nuget Coverlet](https://www.nuget.org/packages/coverlet.msbuild)
- [GitHub Coverlet](https://github.com/coverlet-coverage/coverlet)
- [GitHub ReportGenerator](https://github.com/danielpalme/ReportGenerator)

**Tags:** [C#](../../otro/conceptos-tecnicos.md#c), Coverage, Code Coverage, Dotnet, MSTest, NUnit, Unit Testing, Testing, xUnit