# Specific-Driven Development (SDD) with AI

A practical guide to designing software with executable specifications and AI assistants.

## 📌 Summary

- **Difficulty**: Advanced
- **Reading Time**: 28 minutes
- **Last Updated**: 2026

## Introduction

Specific-Driven Development ([SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development)), also known as *[Spec-Driven Development](../otro/conceptos-tecnicos.md#sdd-spec-driven-development)*, is an approach where the specification is the primary artifact of development: it defines behavior, contracts, constraints, and acceptance criteria before any code is written.

When working with AI (Copilot, code agents, or LLMs), [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) reduces ambiguity. Instead of asking “build an [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) for orders”, you ask “implement this specification with these contracts, these tests, and these regression criteria.” The result is often more predictable, auditable, and easier to maintain.

## Core Concepts

In [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) with AI, there are four key components:

1. **Functional Specification**: what the system should and should not do.
2. **Technical Contract**: input/output format (OpenAPI, [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) Schema, GraphQL SDL, Protobuf, etc.).
3. **Verifiable Criteria**: tests, examples, edge cases, and business rules.
4. **Traceability**: every code change links to a specification decision.

A simple way to structure a requirement for AI is:

```yaml
feature: "Crear pedido"
inputs:
  - customerId: "uuid"
  - items: "array[OrderItem]"
rules:
  - "items no puede estar vacío"
  - "el total debe ser >= 0"
outputs:
  success: "201 + OrderCreated"
  errors:
    - "400 VALIDATION_ERROR"
    - "409 STOCK_CONFLICT"
acceptance:
  - "si no hay stock, no se crea el pedido"
  - "si el pedido se crea, publica evento order.created"
```

### SDD with AI Lifecycle

```mermaid
flowchart TD
    A[Idea de producto] --> B[Spec funcional]
    B --> C[Contratos técnicos]
    C --> D[Plan y tareas]
    D --> E[Implementación asistida por IA]
    E --> F[Tests y validación]
    F --> G[Review contra spec]
    G --> H[Release]
    H --> I[Feedback de producción]
    I --> B
```

This cycle prevents the AI from “guessing” the requirement. The specification becomes a work contract between business, development, QA, and AI tools.

## Step-by-Step

### Step 1: Define the Right Type of SDD

Currently, several variants of [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) are used in AI development. Choosing the right variant avoids ambiguous prompts and rework.

#### 1) API-First SDD

- The source of truth is a contract like OpenAPI.
- Ideal for microservices, integrations, and frontend/[backend](../otro/conceptos-tecnicos.md#backend) separated teams.
- The AI generates controllers, clients, and validators from the contract.

**Typical Commands**:

```bash
# Validar un contrato OpenAPI
npx @redocly/cli lint openapi.yaml

# Generar cliente TypeScript desde OpenAPI
npx openapi-typescript-codegen --input openapi.yaml --output src/client
```

#### 2) Schema-First SDD

- The base is a data schema: [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) Schema, Avro, Protobuf, or GraphQL.
- Useful when data stability is critical (events, analytics, pipelines).
- Facilitates automatic validation and backward compatibility.

**Typical Commands**:

```bash
# Validar esquemas JSON
npx ajv-cli validate -s schemas/order.schema.json -d examples/order.valid.json

# Compilar contratos protobuf
protoc --proto_path=proto --go_out=gen proto/order.proto
```

#### 3) Behavior-First SDD

- The specification is behavior and acceptance oriented (Gherkin, examples Given/When/Then, business cases).
- Very useful for products with a lot of functional logic.
- The AI translates scenarios into tests and then into implementation.

**Example Gherkin**:

```gherkin
Feature: Crear pedidos
  Scenario: Rechazar pedido sin stock
    Given que el SKU-123 no tiene stock
    When el cliente intenta crear un pedido con SKU-123
    Then la API responde 409 STOCK_CONFLICT
```

#### 4) Workflow-First SDD

- Processes are specified end-to-end (states, transitions, errors, compensations).
- Fits well in automation and distributed systems.
- Allows the AI to generate orchestration and resilience scenarios.

#### 5) Policy-Driven SDD

- Compliance, security, and governance rules are part of the specification (RBAC, PII, retention, audit).
- Key for AI projects in production with regulatory requirements.

**Practical Recommendation**: In most teams, a hybrid approach works well:

- [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)-First for external contracts.
- Behavior-First for business rules.
- Policy-Driven for security and compliance.

### Step 2: Implement SDD with GitHub Spec Kit in Depth

[GitHub](../otro/conceptos-tecnicos.md#github) Spec Kit can be understood as a workflow pattern in [GitHub](../otro/conceptos-tecnicos.md#github) where the specification, plan, and tasks guide the AI throughout the development cycle.

#### Recommended Kit Structure

```text
.github/spec-kit/
  specs/
    2026-11-crear-pedidos/
      spec.md
      plan.md
      tasks.md
      decisions.md
      acceptance-tests.md
  prompts/
    implement-from-spec.md
    review-against-spec.md
  workflows/
    spec-validation.yml
```

#### Role of Each File

- **spec.md**: objectives, scope/out-of-scope, contracts, rules, risks, and acceptance criteria.
- **plan.md**: technical design, components, migrations, deployment strategy, and rollback.
- **tasks.md**: breakable implementation tasks for AI/human, with order, dependencies, and definition of completion.
- **decisions.md**: record of decisions (light ADR) for traceability.
- **acceptance-tests.md**: verifiable cases that must pass before closing the change.

#### GitHub + Spec Kit Workflow

```mermaid
sequenceDiagram
    participant PO as Product Owner
    participant Dev as Developer
    participant AI as Copilot/Agent
    participant CI as GitHub Actions
    participant Rev as Reviewer

    PO->>Dev: Define objetivos y alcance
    Dev->>Dev: Crea spec.md + plan.md + tasks.md
    Dev->>AI: "Implementa T-03 según spec"
    AI-->>Dev: Cambios + tests
    Dev->>CI: Push rama + PR
    CI-->>Dev: Lint + test + validación de spec
    Rev->>PR: Revisión contra spec y aceptación
    Dev->>Rev: Ajustes y trazabilidad
    Rev-->>Dev: Aprobación
```

#### Quick Start (Commands)

```bash
# Crear rama de trabajo
git checkout -b feature/spec-pedidos

# Crear estructura base del Spec Kit
mkdir -p .github/spec-kit/specs/2026-11-crear-pedidos
mkdir -p .github/spec-kit/prompts
mkdir -p .github/spec-kit/workflows

# Crear documentos mínimos
touch .github/spec-kit/specs/2026-11-crear-pedidos/spec.md
touch .github/spec-kit/specs/2026-11-crear-pedidos/plan.md
touch .github/spec-kit/specs/2026-11-crear-pedidos/tasks.md
touch .github/spec-kit/specs/2026-11-crear-pedidos/decisions.md
touch .github/spec-kit/specs/2026-11-crear-pedidos/acceptance-tests.md
```

In Windows [PowerShell](../otro/conceptos-tecnicos.md#powershell) you can use:

```powershell
New-Item -ItemType Directory -Force .github\spec-kit\specs\2026-11-crear-pedidos | Out-Null
New-Item -ItemType Directory -Force .github\spec-kit\prompts | Out-Null
New-Item -ItemType Directory -Force .github\spec-kit\workflows | Out-Null

New-Item -ItemType File .github\spec-kit\specs\2026-11-crear-pedidos\spec.md -Force | Out-Null
New-Item -ItemType File .github\spec-kit\specs\2026-11-crear-pedidos\plan.md -Force | Out-Null
New-Item -ItemType File .github\spec-kit\specs\2026-11-crear-pedidos\tasks.md -Force | Out-Null
New-Item -ItemType File .github\spec-kit\specs\2026-11-crear-pedidos\decisions.md -Force | Out-Null
New-Item -ItemType File .github\spec-kit\specs\2026-11-crear-pedidos\acceptance-tests.md -Force | Out-Null
```

#### Minimal Template of `spec.md`

```markdown
# Spec: Crear pedidos

## Objetivo
Permitir creación de pedidos con validación de stock en tiempo real.

## No alcance
- Gestión de devoluciones
- Facturación offline

## Contrato API
- POST /orders
- 201 OrderCreated
- 409 STOCK_CONFLICT

## Reglas de negocio
1. No crear pedidos sin stock.
2. Persistir auditoría de intento fallido.

## Criterios de aceptación
- A-01: Devuelve 409 si no hay stock.
- A-02: Publica evento order.created en éxito.
```

#### Example of `tasks.md` AI-Focused

```markdown
- T-01 Crear endpoint POST /orders y validación de input.
- T-02 Integrar stockService con timeout de 2s.
- T-03 Implementar conflicto de stock (409 STOCK_CONFLICT).
- T-04 Añadir tests de aceptación A-01 y A-02.
- T-05 Registrar decision log en decisions.md.
```

#### High-Precision Implementation Prompt

```markdown
Implementa únicamente la tarea T-03 de `.github/spec-kit/specs/2026-11-crear-pedidos/tasks.md`.

Restricciones obligatorias:
- Cumple `spec.md` sección "Contrato API" y "Reglas de negocio".
- Añade tests para A-01 en `acceptance-tests.md`.
- No modifiques endpoints fuera de /orders.
- Si detectas ambigüedad, detente y enumera preguntas bloqueantes.

Salida esperada:
1) Resumen de cambios por archivo.
2) Evidencia de tests ejecutados.
3) Mapeo task -> archivos -> criterios cumplidos.
```

#### Automated Validation in GitHub Actions

```yaml
name: spec-validation
on:
  pull_request:
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Validar que existe spec para cambios de src
        run: |
          if git diff --name-only origin/${{ github.base_ref }}...HEAD | grep '^src/' >/dev/null; then
            test -f .github/spec-kit/specs/2026-11-crear-pedidos/spec.md
          fi
      - name: Ejecutar tests
        run: npm test -- --runInBand
```

#### Creating a PR with Traceability

```bash
# Commit con referencia a tarea y spec
git add .
git commit -m "feat(orders): implementa T-03 conflict handling [spec:crear-pedidos]"
git push -u origin feature/spec-pedidos

# Crear PR con GitHub CLI
gh pr create \
  --title "feat: T-03 manejo de conflicto de stock" \
  --body "Cumple A-01 del spec crear-pedidos. Incluye tests y evidencias."
```

#### What GitHub Spec Kit Offers Over Loose Prompts

- **Less functional drift**: the AI works against a stable specification.
- **More consistency between PRs**: all use the same decision structure.
- **Faster reviews**: reviewers validate specification compliance, not just code style.
- **[Scalability](../otro/conceptos-tecnicos.md#escalabilidad) of team**: new members understand quickly what was decided and why.

#### Common Anti-Patterns and Fixes

- **Anti-Pattern**: `spec.md` very narrative and without measurable criteria.  
  **Fix**: convert objectives into testable criteria (A-01, A-02, A-03...).

- **Anti-Pattern**: one huge task for AI.  
  **Fix**: split into small units (1 endpoint, 1 rule, 1 test set).

- **Anti-Pattern**: PRs without mapping to spec.  
  **Fix**: include an optional "Traceability" section in the PR template.

#### Metrics to Know if Your SDD is Working

- % of PRs with full traceability (`spec -> tasks -> tests`).
- Defects in production per ambiguous requirement.
- Average review time.
- Ratio of rework due to unspecified scope changes.
- % of AI tasks requiring full manual rewrite.

## Best Practices

!!! tip "Tip"
    Write testable specifications: avoid phrases like “fast”, “robust”, or “easy”. Replace them with thresholds and verifiable behaviors.

!!! tip "Tip"
    Maintain a catalog of prompts by task type ([API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones), migration, refactor, test) within `.github/spec-kit/prompts/` to standardize results.

!!! warning "Warning"
    Do not turn [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) into bureaucracy. If a spec doesn’t help to decide, implement, or validate, simplify it. The goal is to reduce uncertainty, not to produce documentation for the sake of it.

!!! warning "Warning"
    Never delegate critical security decisions to generic prompts. Security policies must be explicitly stated in the spec and validated in CI.

## Conclusion

[SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) with AI improves quality by shifting the focus from “generating code quickly” to “generating correct code against a clear specification.” Modern variants ([API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones)-First, Schema-First, Behavior-First, Workflow-First, and Policy-Driven) can be combined based on context, and [GitHub](../otro/conceptos-tecnicos.md#github) Spec Kit offers a practical way to operationalize this approach within the real [GitHub](../otro/conceptos-tecnicos.md#github) workflow.

If you implement the full cycle (spec -> plan -> tasks -> AI implementation -> validation -> traceable review), the most visible value is that development speed does not sacrifice technical control.

---

**Related Resources:**
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [JSON Schema](https://json-schema.org/)
- [Gherkin Reference](https://cucumber.io/docs/gherkin/reference/)
- [GitHub Actions](https://docs.github.com/actions)
- [GitHub CLI](https://cli.github.com/manual/)