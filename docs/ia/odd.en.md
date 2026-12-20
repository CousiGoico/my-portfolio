# Organic-Driven Development (ODD) with AI

A practical guide to evolving software with AI incrementally, adaptively, and in response to real feedback.

## 📌 Summary

- **Difficulty**: Advanced
- **Reading Time**: 20 minutes
- **Last Updated**: 2026

## Introduction

[Organic-Driven Development](../otro/conceptos-tecnicos.md#odd-organic-driven-development) ([ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development)) is a development approach where the system grows through small iterations guided by real signals: user usage, production metrics, observed failures, and continuous team learning.

In AI development, [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) is especially useful when the domain changes rapidly or there is no stable specification at the start. Instead of defining everything upfront, [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) prioritizes small hypotheses, frequent deliveries, and continuous adaptation.

While [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) fixes a strong specification at the beginning, [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) accepts that part of the knowledge emerges during execution. That is why both approaches are complementary.

## Core Concepts

[ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) with AI is based on five principles:

1. **Small increments**: minimal, frequent, and reversible changes.
2. **Early feedback**: decisions based on telemetry, tests, and real usage.
3. **Evidence-driven evolution**: AI proposes, but evidence decides.
4. **Adaptable architecture**: modular design to change without breaking everything.
5. **Continuous learning**: each iteration produces reusable code and knowledge.

Example of an [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) cycle in hypothesis format:

```yaml
hypothesis: "Si reducimos fricción en onboarding, sube la activación un 10%"
change:
  - "Simplificar formulario de registro"
  - "Añadir asistente guiado con IA"
measurement:
  - "activation_rate"
  - "dropoff_step_2"
guardrails:
  - "error_rate < 1%"
  - "p95_latency < 400ms"
decision:
  - "promote_if_activation_up"
  - "rollback_if_guardrail_breaks"
```

## Step-by-Step

### Step 1: Define an operational ODD cycle

In [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) with AI, the main unit is not the “big feature,” but the **verifiable iteration**. Each iteration includes:

- hypothesis,
- bounded change,
- success criterion,
- rollback rule.

Cycle diagram:

```mermaid
flowchart LR
    A[Hipótesis] --> B[Implementación pequeña con IA]
    B --> C[Tests + checks]
    C --> D[Despliegue controlado]
    D --> E[Telemetría y feedback]
    E --> F{¿Cumple objetivo?}
    F -- Sí --> G[Escalar cambio]
    F -- No --> H[Ajustar o rollback]
    H --> A
```

Typical commands for a short iteration:

```bash
# Nueva rama para experimento
git checkout -b exp/onboarding-v2

# Ejecutar tests rápidos antes de subir cambios
npm test -- --watch=false

# Ejecutar linter
npm run lint

# Commit pequeño y trazable
git add .
git commit -m "feat(onboarding): experimento ODD v2 con validación guiada"
git push -u origin exp/onboarding-v2
```

### Step 2: Apply ODD with AI in a real workflow

A practical sequence for using [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) in an AI team:

1. Define a concrete product or technical hypothesis.
2. Ask AI for a minimal, bounded change (not a full rewrite).
3. Add metrics and logs before deployment.
4. Activate via feature flag or partial rollout.
5. Evaluate results and decide: scale, adjust, or revert.

Example prompt for AI in [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) mode:

```markdown
Implementa un cambio mínimo para reducir abandono en el paso 2 del onboarding.

Restricciones:
- No modificar rutas fuera de /onboarding.
- Añadir telemetría para event_onboarding_step2_submitted.
- Mantener compatibilidad con el flujo actual.
- Incluir test unitario del validador y test de integración del endpoint.
- Entregar plan de rollback.
```

[ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) vs [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) decision diagram:

```mermaid
flowchart TD
    A[Contexto del cambio] --> B{¿Requisito estable y regulado?}
    B -- Sí --> C[Usar SDD como enfoque principal]
    B -- No --> D[Usar ODD como enfoque principal]
    C --> E[Spec fuerte + implementación]
    D --> F[Iteraciones pequeñas + feedback]
    E --> G[Entrega]
    F --> G[Entrega]
```

#### Relationship between ODD and SDD

[ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) does not replace [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development), and [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) does not replace [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development):

- **[SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development)** provides initial precision, contracts, and strong traceability.
- **[ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development)** provides continuous adaptation, controlled exploration, and fast learning.

Recommended hybrid pattern:

- Use [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) for critical parts (API [contracts](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones), security, compliance).
- Use [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) to optimize UX, functional performance, and product decisions with uncertainty.

## Best Practices

!!! tip "Tip"
    Keep each [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) iteration small. If you can't validate the result in a few days, the change is likely too large.

!!! tip "Tip"
    Define technical guardrails before deployment: error rate, latency, consumption, and stability. Without guardrails, [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) becomes uncontrolled trial and error.

!!! warning "Warning"
    Avoid using [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) as an excuse for not designing. Although the approach is evolutionary, each iteration must have a hypothesis, metrics, and a decision criterion.

!!! warning "Warning"
    Do not accept AI proposals without validation. In [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) speed matters, but never at the expense of testing and observability.

## Conclusion

[ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) with AI allows products to evolve in changing environments with less risk, because it turns every change into a measurable and reversible hypothesis. Combined with [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development), you can maintain technical control in critical areas and flexibility in learning areas.

In practice, the most effective teams usually operate with a hybrid model: [SDD](../otro/conceptos-tecnicos.md#sdd-spec-driven-development) for “what must be exact” and [ODD](../otro/conceptos-tecnicos.md#odd-organic-driven-development) for “what must continuously improve.”

---

**Related Resources:**
- [Specific-Driven Development (SDD) with AI](./sdd.md)
- [GitHub Actions](https://docs.github.com/actions)
- [Feature Flags](https://martinfowler.com/articles/feature-toggles.html)