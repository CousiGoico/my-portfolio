# Technical Concepts Glossary

## 📋 Index

1. [A](#a)
2. [B](#b)
3. [C](#c)
4. [D](#d)
5. [E](#e)
6. [F](#f)
7. [G](#g)
8. [H](#h)
9. [I](#i)
10. [J](#j)
11. [K](#k)
12. [L](#l)
13. [M](#m)
14. [N](#n)
15. [O](#o)
16. [P](#p)
17. [Q](#q)
18. [R](#r)
19. [S](#s)
20. [T](#t)
21. [U](#u)
22. [V](#v)
23. [W](#w)
24. [X](#x)
25. [Y](#y)
26. [Z](#z)

---

## A

### App Service
Managed Azure service for hosting web apps, APIs, and background tasks. Provides deployment slots, continuous integration, automatic scaling, and support for multiple runtimes.

### Application Insights
Azure Monitor service that collects telemetry from applications, such as requests, exceptions, metrics, and dependencies. Enables monitoring performance and diagnosing failures.

### Azure AI Foundry
Microsoft's unified platform for exploring, creating, testing, and deploying AI solutions. Includes models, evaluation tools, and content security.

### Azure OpenAI
Azure service for using OpenAI models for text, code, and image generation via REST API and SDK.

### API (Application Programming Interface)
Set of rules and protocols that allows different applications to communicate with each other. An API defines the methods and data formats that applications can use to request and exchange information. For example, a REST API allows access to resources through HTTP endpoints.

### Layered Architecture
Software design pattern that organizes the application into horizontal layers, each with specific responsibilities. Typically includes: presentation layer, business logic layer, and data layer. Facilitates maintenance and scalability.

### Authentication
Process of verifying the identity of a user or system. Confirms that the person or application is who they claim to be, usually using credentials such as passwords, tokens, or certificates. Essential for system security.

---

## B

### Blazor
Microsoft framework for building interactive web interfaces with C# and Razor. Can run in the browser using WebAssembly or through an interactive connection with the server.

### Backend
Part of the software that runs on the server. It is responsible for business logic, data processing, and communication with databases. Users do not interact directly with the backend, but everything they see in the frontend depends on it.

### Blob Storage
Azure object storage service that allows storing large amounts of unstructured data (images, videos, documents). Offers scalability, durability, and access from anywhere via HTTP/HTTPS.

### Telegram Bot
Automated application that interacts with users in Telegram. It can receive messages, process them, and send responses. Bots can perform tasks such as information queries, notifications, or integration with other services.

---

## C

### C#
Object-oriented programming language developed by Microsoft. It runs on .NET Framework or .NET Core. Combines the power of C++ with the simplicity of Visual Basic, with modern features such as LINQ and asynchronous programming.

### C# 13
Version introduced with .NET 9. Adds improvements such as params parameters over collections, improved lock types, partial properties, and expanded capabilities for ref struct types.

### C# 14
Version introduced with .NET 10. Introduces extension members, the field keyword, modifiers in lambda expressions, and improvements for Span and partial types.

### C# 15
Version prepared for .NET 11. Expands the language with union types, closed hierarchies, extension indexers, labeled control flow, and improvements in unsafe memory.

### Custom Vision
Azure AI service for training custom image classifiers and object detectors from your own data.

### Content Safety
Azure AI service that detects and filters potentially harmful content in text and images.

### CLI (Command Line Interface)
Text-based user interface that allows interacting with programs by writing commands. For example, Azure CLI allows managing Azure resources from the terminal without using the graphical portal.

### Cloud (Cloud Computing)
Model for delivering computing services over the internet. Instead of having local infrastructure, resources (servers, storage, databases) are hosted on remote servers from the provider. Example: Microsoft Azure, AWS.

### React Component
Reusable code block in React that represents part of the user interface. It can be a class component or a function, and contains logic for rendering and handling user interactions.

### Lifting State Up Concept
In React, a technique of moving the state of a child component to the parent component so that multiple components can share and synchronize the same state.

### Container (Container)
Lightweight and portable unit that packages an application with all its dependencies (code, runtime, libraries). Containers ensure that the application runs the same way in development, testing, and production. Docker is the most popular technology.

### Container Registry
Central repository for storing, managing, and distributing container images. Azure Container Registry allows storing private Docker images and controlling who can access them.

---

## D

### Dapr
Portable runtime that provides reusable building blocks for distributed applications, such as publish/subscribe, state management, secrets, and service invocation.

### Database (Database)
Organized system for storing, retrieving, and managing data. It can be relational (SQL Server, PostgreSQL) or non-relational (MongoDB, Cosmos DB). Databases allow applications to access and modify data efficiently.

### DevOps
Methodology that combines software development and IT operations. Emphasizes collaboration, automation, and continuous improvement. Seeks to shorten development cycles, improve quality, and accelerate software delivery.

### Docker
Platform for containerization that allows packaging applications into containers. Facilitates consistent execution of applications across any environment (local, server, cloud).

### DNS (Domain Name System)
System that translates human-readable domain names (example.com) into IP addresses (192.168.1.1). Enables accessing web services using easy-to-remember names instead of numbers.

---

## E

### Routing
In networking, the process of directing data packets from their source to their destination through the network. In web applications, it is the mechanism that maps URLs to controllers or specific functions.

### Scalability
Ability of a system to grow and handle more load. It can be horizontal scalability (adding more machines) or vertical scalability (adding more resources to a single machine).

### ExpressRoute
Azure service that provides a dedicated private connection from your data center or local network to Azure. Offers higher bandwidth, lower latency, and more security than a traditional VPN connection.

---

## F

### Firewall
Device or software that monitors and controls network traffic. Uses predefined rules to allow or block data packets. Essential for protecting networks against unauthorized access. Azure Firewall is the equivalent in the cloud.

### Framework
Predefined code structure that provides base functionality and patterns for developing applications. Examples: React, Angular, .NET Framework. Accelerates development by reusing tested code.

---

## G

### GitHub
Web platform for hosting Git repositories. Facilitates collaboration among developers, allows version control, code review, and automation of workflows. Owned by Microsoft.

### Git
Distributed version control system that tracks changes in files and code. Allows collaboration among developers, maintains a history, and enables reverting changes.

### Gitflow
Branching model for Git that establishes a workflow with specific branches (master, develop, feature, release, hotfix). Facilitates version management and releases in a team environment.

---

## H

### React Hook
Special function in React that allows using state and lifecycle features in functional components. Examples: useState, useEffect. Hooks make it easier to reuse logic between components.

### HTTP (Hypertext Transfer Protocol)
Application protocol used for transferring data on the web. Based on client-server, defines methods such as GET (retrieve), POST (send), PUT (update), and DELETE (remove).

---

## I

### Generative AI
Type of artificial intelligence that creates new content, such as text, images, audio, video, or code, using large language models.

### Inference
Process of using a trained machine learning model to make predictions or generate outputs from new data.

### Infrastructure as Code (IaC)
Practice of describing and managing infrastructure (servers, networks, storage) using code. Allows versioning, automation, and reproducibility of environments. Tools: Terraform, ARM Templates, Pulumi.

### Container Instance
Lightweight virtual machine that runs a Docker container. Azure Container Instances allows running containers without managing servers. You are only charged for what you use.

---

## J

### JavaScript
Interpreted programming language that runs in web browsers. Allows adding interactivity to web pages. It can also run on servers (Node.js). It is the foundation of modern web development.

### JSON (JavaScript Object Notation)
Lightweight format for exchanging data based on text. Easy to read for humans and machines. Widely used in REST APIs for sending and receiving data. Structure: objects {} and arrays [].

### JSX
Syntax extension for JavaScript that allows writing HTML inside JavaScript code. Used in React to describe component structures declaratively.

---

## K

### Kubernetes
Container orchestrator that automates deployment, scaling, and management of containers. Distributes containers across multiple nodes, handles failures, and allows updates without downtime.

### KQL (Kusto Query Language)
Query language used in Azure Data Explorer and Azure Monitor. Allows analyzing large volumes of log data quickly.

---

## L

### llama.cpp
Efficient implementation written in C/C++ for running large language models locally on CPU or accelerators.

### LLM (Large Language Model)
Language model trained on large volumes of text that can understand instructions and generate content.

### Linting
Automated code analysis to detect errors, style violations, and potential problems. Tools like ESLint (JavaScript) or Pylint (Python) help maintain clean and consistent code.

### LINQ (Language Integrated Query)
Feature of .NET that allows querying data collections using syntax similar to SQL. Provides methods like Where, Select, GroupBy for filtering and transforming data.

---

## M

### Machine Learning
Discipline of artificial intelligence that allows a system to learn patterns from data to classify, predict, group, or generate results.

### Middleware
Software that acts as an intermediary between different components of an application or between applications. In APIs, it processes requests before they reach the controller. It can authenticate, validate, log, or transform data.

### Microsoft Entra
Microsoft's identity and access service (formerly Azure AD). Manages authentication and authorization, allowing users to securely access cloud and on-premises resources.

### MSAL (Microsoft Authentication Library)
Library that simplifies authentication and token acquisition in applications. Supports multiple platforms (Web, desktop, mobile) and authentication flows (OAuth 2.0, OpenID Connect).

---

## N

### NSG (Network Security Group)
Virtual firewall in Azure that controls network traffic. Contains rules for incoming and outgoing traffic that allow or deny traffic based on protocol, ports, and IP addresses.

### NVA (Network Virtual Appliance)
Virtual machine that acts as a network device (firewall, proxy, router). Enables advanced control of network traffic and applying complex security rules.

---

## O

### ODD (Organic-Driven Development)
Incremental development approach guided by real feedback, production metrics, and continuous learning.

### Object in Programming
Instance of a class that contains data (properties) and behavior (methods). Fundamental in object-oriented programming. Example: a User object with properties like name and age.

### Ollama
Tool for running large language models locally, creating custom variants, and consuming them via an API.

### OpenID Connect
Authentication protocol built on top of OAuth 2.0. Allows applications to verify user identity and obtain basic profile information.

---

## P

### VNet Peering
Direct connection between two Azure virtual networks. Allows resources in different VNets to communicate as if they were on the same network, without going through the public internet.

### PostMan
Application that facilitates API development and testing. Allows creating HTTP requests, organizing them into collections, automating tests, and documenting APIs.

### PowerShell
Object-oriented scripting shell and language from Microsoft. Allows automating administrative tasks and system management. Modern version: PowerShell Core (cross-platform).

### Private Endpoint
Network interface in Azure that provides private and secure connectivity to Azure services (Storage, SQL Database, Cosmos DB, etc.). Allows accessing Azure services from a VNet without exposing them to the public internet. Offers enhanced security and compliance.

### Protocol
Set of rules and standards that define how systems communicate. Examples: HTTP, HTTPS, TCP/IP, SMTP. Ensure that different systems can understand each other.

### Python
Interpreted, high-level, versatile programming language. Emphasizes code readability. Popular in data science, scripting, automation, and web development. Active community.

---

## Q

### QuickGrid
Blazor component for creating interactive tables with minimal code, including sorting, headers, and column templates.

### Query (Query)
Request for data from a database or service. In SQL, a query can search, filter, group, and transform data. In REST APIs, it corresponds to URL parameters that specify what data is desired.

---

## R

### RAG (Retrieval-Augmented Generation)
Pattern that combines information retrieval with a language model to produce answers based on relevant context.

### React
JavaScript library for building user interfaces with reusable components. Uses Virtual DOM for optimized updates. Developed by Facebook, now maintained by Meta.

### Redux
State management library for JavaScript applications. Centralizes the application state in a global store, facilitating debugging and synchronization between components.

### RESTful
Web service architecture based on the principles of REST (Representational State Transfer). Uses standard HTTP methods (GET, POST, PUT, DELETE) and URLs to represent resources.

### Role
In the context of security, defines what permissions a user or application has. Example: Administrator, Reader, Editor. Essential for access control and the principle of least privilege.

---

## S

### SDD (Spec-Driven Development)
Development approach where specifications, contracts, and acceptance criteria are the main artifact before implementing the code.

### Service Endpoint
Network access point of an Azure service. Allows connecting to services like Storage or SQL Database directly from a VNet without going through the public internet.

### Security in Layers (Defense in Depth)
Strategy that implements multiple levels of security. If one level is compromised, others still protect the system. Includes firewalls, encryption, multi-factor authentication.

### SQL (Structured Query Language)
Standard language for managing and querying relational databases. Allows creating, reading, updating, and deleting data. Examples: SQL Server, PostgreSQL, MySQL.

### SSH (Secure Shell)
Secure network protocol for remotely accessing systems. Provides an encrypted connection. A secure alternative to Telnet.

### Subnet
Segment of a virtual network in Azure. Each subnet has its own IP address range and can have different security rules. Allows organizing and isolating resources.

---

## T

### Token
String that represents authentication or authorization. After authentication, the server issues a token (JWT, OAuth) that the client includes in subsequent requests to demonstrate authenticity.

### Topic in Azure Service Bus
Asynchronous communication channel that implements the publisher-subscriber pattern. A publisher sends messages to a topic, and multiple subscribers can receive them.

### TypeScript
Superset of JavaScript that adds static typing. It compiles to JavaScript. Helps detect errors at compile time and improves code quality.

---

## U

### URI (Uniform Resource Identifier)
String that uniquely identifies a resource. More general than a URL. Syntax: scheme://authority/path?query#fragment. Example: https://ejemplo.com/api/usuarios/123

### URL (Uniform Resource Locator)
Specific address of a resource on the web. Example: https://www.ejemplo.com/index.html. It is a specific type of URI.

---

## V

### Data Validation
Process of verifying that data meets specific rules and criteria. Important for security (preventing injections) and data quality. Can be client-side or server-side.

### Environment Variable
Value set in the operating system or container that applications can read. Used for sensitive configuration (keys, URLs) without including them in code.

### Virtual Machine (VM)
Virtualized computer server that runs on physical hardware. Has its own operating system, virtual processor, and memory. Azure offers VMs with different sizes and configurations.

### VNet (Azure Virtual Network)
Private isolated network in Azure. Allows connecting Azure resources (VMs, databases, applications) to each other and with on-premises networks. Provides security and traffic control.

### VPN (Virtual Private Network)
Technology that creates an encrypted connection over a public network (internet). Allows secure access to remote resources as if you were on the local network.

---

## W

### Webhook
HTTP callback mechanism that allows an application to send data to another application when an event occurs. Example: GitHub can send notifications to your server when a push happens.

### Web Service
Web service accessible via HTTP/HTTPS that provides functionality to clients. Exposes operations that other systems can call. Examples: REST APIs, SOAP services.

---

## X

### XML (eXtensible Markup Language)
Text-based data format that uses custom tags. Similar to HTML but focused on describing data rather than presentation. Used in some APIs before JSON.

### XPath
Query language for searching and navigating XML documents. Allows selecting specific nodes from an XML document using syntax similar to file paths.

---

## Y

### YAML (YAML Ain't Markup Language)
Human-readable data serialization format. Frequently used in configuration files (Docker Compose, Kubernetes, CI/CD). Uses indentation for structure.

---

## Z

### Zero Trust Security
Security model that assumes no user or device is trustworthy by default. Requires continuous verification of identity and permissions. Implemented by services like Entra ID.

---

## 📚 Additional Resources

- [Azure Glossary](https://learn.microsoft.com/es-es/azure/azure-glossary-cloud-terminology)
- [MDN Web Docs - Glossary](https://developer.mozilla.org/es/docs/Glossary)
- [DevOps Glossary](https://www.atlassian.com/devops)
- [Cloud Computing Glossary](https://cloud.google.com/docs/glossary)

---

**Last Updated**: 2026  
**Author**: Cousi - CousiBlog