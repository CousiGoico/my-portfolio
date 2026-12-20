---
title: "Buenas prácticas en Web API"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "dotnet"
tags:
  - ".NET"
  - "API"
  - "REST"
description: "Indice Injección de dependencias Principios RESTFul Seguridad, autenticación y autorización Errores Data Transfer Object Versionado Cache Log Validación de datos Paginación y filtrado Métodos asíncronos Documentación Referencias Injección de dependencias Reduce el acomplamiento entre componentes. public voi ConfigureServices(IServiceCollection services) { servics.AddScoped<IService, Service>(); } Principios RESTFul Usa los códigos de estado HTTP y los verbos de manera correcta."
---
## Index

1. [Dependency Injection](#injeccion-de-dependencias)
2. [RESTful Principles](#principios-restful)
3. [Security, Authentication and Authorization](#seguridad-autenticacion-y-autorizacion)
4. [Errors](#errores)
5. [Data Transfer Object](#data-transfer-object)
6. [Versioning](#versionado)
7. [Cache](#cache)
8. [Log](#log)
9. [Data Validation](#validacion-de-datos)
10. [Pagination and Filtering](#paginacion-y-filtrado)
11. [Asynchronous Methods](#metodos-asincronos)
12. [Documentation](#documentacion)
13. [References](#referencias)

## Dependency Injection

Reduces coupling between components.

```
    public voi ConfigureServices(IServiceCollection services)
    {
        servics.AddScoped<IService, Service>();
    }
```

## RESTful Principles

Use HTTP status codes and verbs correctly.

```
    [HttpGet("{id}")]
    public async Task<IActionResult> GetUser(int id)
    {
        var user = await _userService.GetUserAsync(id);
        return user == null ? NotFound() : Ok(user);
    }
```

## Security, Authentication and Authorization

Always use the secure HTTPS protocol to encrypt communications. Implement JWT (JSON Web Token) for authentication and authorization.

```
    [Authorize]
    [HttpGet("secure-data")]
    public IActionResult GetSecureData()
    {
        return Ok("This data is secured!");
    }
```

## Errors

Use a middleware to manage unhandled errors.

```
    public class ErrorHandlingMiddleware
    {
        public async Task Invoke(HttpContext context, RequestDelegate next)
        {
            try
            {
                await next(context);
            }
            catch (Exception ex)
            {
                await HandleExceptionAsync(context, ex);
            }
        }

        private static Task HandleExceptionAsync(HttpContext context, Exception ex)
        {
            context.Response.StatusCode = 500;
            return context.Response.WriteAsync(ex.Message);
        }
    }
```

## Data Transfer Object

Use DTOs (Data Transfer Object) to transfer information to be processed.

```
    public class StudentDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
    }
```

## Versioning

Version your APIs to maintain backward compatibility and ensure that you do not break systems using older versions.

```
    [ApiVersion("1.0")]
    [Route("api/v{version:apiVersion}/[controller]")]
    public class UsersController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetV1() => Ok("Version 1");
    }
```

## Cache

Use caching to prevent the server from being overloaded by performing the same task.

```
    [ResponseCache(Duration = 60)]
    [HttpGet("{id}")]
    public IActionResult GetCachedUser(int id)
    {
        var user = _userService.GetUser(id);
        return Ok(user);
    }
```

## Log

It is very important to know what is coming in and going out of your API, so you will need to log this information. You can use libraries such as **[Seriolog](https://serilog.net/)** or **[NLog](https://nlog-project.org/)**.

```
    public class MyService
    {
        private readonly ILogger<MyService> _logger;

        public MyService(ILogger<MyService> logger)
        {
            _logger = logger;
        }

        public void Process()
        {
            _logger.LogInformation("Processing request at {Time}", DateTime.UtcNow);
        }
    }
```

## Data Validation

To validate the information coming to your API, you can use tools such as **Data Annotations** or **Fluent Validation**.

```
    public class UserDto
    {
        [Required]
        [StringLength(50, MinimumLength = 2)]
        public string Name { get; set; }

        [EmailAddress]
        public string Email { get; set; }
    }
```

## Pagination and Filtering

If you have to perform a very large query, your server will fail or give a Timeout. To avoid this, you will have to paginate the query and/or filter it.

```
    [HttpGet]
    public async Task<IActionResult> GetUsers([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
    {
        var users = await _userService.GetUsersAsync(pageNumber, pageSize);
        return Ok(users);
    }
```

## Asynchronous Methods

To improve scalability and response time, use asynchronous methods.

```
    public async Task<IActionResult> GetUser(int id)
    {
        var user = await _userService.GetUserByIdAsync(id);
        return Ok(user);
    }
```

## Documentation

It is very important to document the API so that the user who will use it understands how to make calls to its methods. You can use tools such as **[Swagger](https://swagger.io/)** which provide a web page with the methods, verbs, parameters, etc.

```
    public void ConfigureServices(IServiceCollection services)
    {
        services.AddSwaggerGen(c =>
        {
            c.SwaggerDoc("v1", new OpenApiInfo { Title = "My API", Version = "v1" });
        });
    }

    public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
    {
        app.UseSwagger();
        app.UseSwaggerUI(c =>
        {
            c.SwaggerEndpoint("/swagger/v1/swagger.json", "My API V1");
        });
    }
```

### References

[Dev.io](https://dev.to/luqman_bolajoko/best-practices-for-building-net-core-web-apis-5hc1)