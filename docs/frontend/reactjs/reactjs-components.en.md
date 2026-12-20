---
title: "Componentes integrados en React JS"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "reactjs"
tags:
  - "ReactJS"
  - "JavaScript"
  - "Frontend"
description: "<Fragment> Referencia Te permite agrupar varios nodos JSX juntos. La etiqueta JSX vacía <></> es la abreviatura de <Fragment></Fragment>. Los Fragmentos son útiles porque la agrupación de elementos con un Fragmento no tiene efecto en el diseño o los estilos, al contrario de cómo sería si envolvieras los elementos dentro de cualquier otro contenedor tal como un elemento del DOM. Props key: el atributo key puede ser usado de manera opcional en el componente Fragment. Advertencias Si quisieras pasarle una key a un Fragmento, no podrias usar la sintaxis <>...</>. Tendrias que importar explícitamente Fragment desde ‘react’ y renderizar <Fragment key={yourKey}>...</Fragment>. React no reinicia el estado cuando renderizas desde un <><Child /></> a un [<Child />] y viceversa, o cuando renderizas desde un <><Child /></> a un <Child /> y viceversa. Ten en cuenta de que esto sólo funciona a un nivel de profundidad: por ejemplo, ir desde un <><><Child /></></> a un <Child /> reinicia el estado. Ejemplo function CloseDialog() { const buttons = ( <> <OKButton /> <CancelButton /> </> ); return ( <AlertDialog buttons={buttons}> Are you sure you want to leave this page? </AlertDialog> ); } <Profiler> Referencia Mide el rendimiento de la renerización de un árbol de React de manera programática. Envuelve un árbol de componentes en un <Profiler para medir su rendimiento de renderizado."
---
## `<Fragment>`

#### **Reference**

Allows you to group multiple [JSX](../../otro/conceptos-tecnicos.md#jsx) nodes together. The empty [JSX](../../otro/conceptos-tecnicos.md#jsx) tag `<></>` is the shorthand for `<Fragment></Fragment>`. Fragments are useful because grouping elements with a Fragment has no effect on the layout or styles, unlike if you wrapped the elements inside any other [container](../../otro/conceptos-tecnicos.md#container-contenedor) such as a DOM element.

#### **Props**

- key: the key attribute can be optionally used in the Fragment component.

#### **Warnings**

- If you wanted to pass a key to a Fragment, you couldn't use the syntax `<>...</>`. You would have to import Fragment explicitly from ‘[react](../../otro/conceptos-tecnicos.md#react)’ and render `<Fragment key={yourKey}>...</Fragment>`.
- [React](../../otro/conceptos-tecnicos.md#react) does not reset the state when rendering from a `<><Child /></>` to a `[<Child />]` and vice versa, or when rendering from a `<><Child /></>` to a `<Child />` and vice versa. Note that this only works at one level of depth: for example, going from a `<><><Child /></></>` to a `<Child />` resets the state.

#### **Example**

```
    function CloseDialog() {
        const buttons = (
            <>
            <OKButton />
            <CancelButton />
            </>
        );
        return (
            <AlertDialog buttons={buttons}>
            Are you sure you want to leave this page?
            </AlertDialog>
        );
    }
```

## `<Profiler>`

#### **Reference**

Measures the performance of a [React](../../otro/conceptos-tecnicos.md#react) tree render programmatically. Wrap a tree of components in a `<Profiler` to measure its rendering performance.

#### **Props**

- id: a string that identifies which part of the user interface you are measuring.
- onRender: a callback onRender that [React](../../otro/conceptos-tecnicos.md#react) calls every time the components inside the profiled tree update. It receives information about what was rendered and how long it took.
  - id: the profiler's id that was passed. This allows you to identify which part of the tree was passed if you are using multiple profiles.
  - phase: (“mount”, “update”, “nested-update”) indicates whether the tree has just been mounted for the first time or has been re-rendered due to a change in props, state, or hooks.
  - actualDuration: milliseconds it took to render. This value should decrease after the initial mount, since children will only render if their properties change.
  - baseDuration: milliseconds that estimates how long it takes to re-render. It is the sum of the rendering durations of each component in the tree. Compare `actualDuration` with this value to see if memorization is working.
  - startTime: timestamp from when [React](../../otro/conceptos-tecnicos.md#react) started rendering.
  - endTime: end time of the rendering.

    ```
      function onRender(id, phase, actualDuration, baseDuration, startTime, commitTime) {
          // Agregar o registrar tiempos de procesamiento...
      }
    ```

#### **Warnings**

- Adds some additional overhead, so it is disabled by default in production environments.

#### **Example**

```
    <App>
        <Profiler id="Sidebar" onRender={onRender}>
            <Sidebar />
        </Profiler>
        <Profiler id="Content" onRender={onRender}>
            <Content>
            <Profiler id="Editor" onRender={onRender}>
                <Editor />
            </Profiler>
            <Preview />
            </Content>
        </Profiler>
    </App>
```

## `<Suspense>`

#### **Reference**

Shows a fallback while child components are loading.

#### **Props**

- children: the interface that you really intend to render. If `children` suspends while rendering, the Suspense barrier will render `fallback`.
- fallback: an alternative interface to render instead of the real interface. Any [React](../../otro/conceptos-tecnicos.md#react) node is accepted, although it is usually a lightweight placeholder view (loading spinner). Suspense will automatically switch to `fallback` when `children` suspends and will return to `children` when the data is ready. If `fallback` suspends while rendering, it will trigger the closest Suspense barrier parent.

#### **Warnings**

- Does not preserve any state for renders that suspended before they could be mounted for the first time. When the component has loaded, [React](../../otro/conceptos-tecnicos.md#react) will attempt to re-render the suspended tree from scratch.
- If the suspension was displaying content for the tree, but then suspended again, the fallback will be shown again unless the update that caused it was caused by `startTransition` or `useDeferredValue`.
- If [React](../../otro/conceptos-tecnicos.md#react) needs to hide already visible content because it suspended again, it will clean up layout effects in the content tree. When the content is ready to be shown again, [React](../../otro/conceptos-tecnicos.md#react) will trigger the layout effects again. This allows you to make sure that effects that measure DOM layout do not attempt to do so while the content is hidden.
- [React](../../otro/conceptos-tecnicos.md#react) includes internal optimizations such as server rendering with streaming and selective hydration that integrate with Suspense. You can read an overview of the architecture and see this technical talk for more information.

#### **Example**

```
    import { Suspense } from 'react';
    import Albums from './Albums.js';
    import Biography from './Biography.js';
    import Panel from './Panel.js';

    export default function ArtistPage({ artist }) {
    return (
        <>
            <h1>{artist.name}</h1>
            <Suspense fallback={<Loading />}>
                <Biography artistId={artist.id} />
                <Panel>
                    <Albums artistId={artist.id} />
                </Panel>
            </Suspense>
        </>
        );
    }

    function Loading() {
        return <h2>🌀 Loading...</h2>;
    }
```

## `<ScriptMode>`

#### **Reference**

Allows for additional controls only for development that help you find errors in advance. Use `StrictMode` to enable build-time behaviors and additional warnings (Strict Mode) within the component tree.

Strict Mode enables the following behaviors only in development:

- Components will be re-rendered once more to find errors caused by impure renders.
- Your components will re-run the Effects once more to find errors caused by the absence of the cleanup phase of these.
- The use of deprecated APIs in your components will be checked.

#### **Props**

- `StringMode`, does not accept props.

#### **Warnings**

- There is no way to opt out of Strict Mode within a tree wrapped in `<StrictMode>`. This ensures that all components within `<StrictMode>` are checked. If two teams working on a product do not agree on whether these checks are valuable, they would need to either reach a consensus or move `<StrictMode>` lower in the tree.

#### **Example**

```
    import { StrictMode } from 'react';
    import { createRoot } from 'react-dom/client';

    const root = createRoot(document.getElementById('root'));
    root.render(
    <StrictMode>
        <App />
    </StrictMode>
    );
```