---
title: "React JS - Hooks"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "reactjs"
tags:
  - "ReactJS"
  - "JavaScript"
  - "Hooks"
description: "HOOKS Los hooks son funcionalidades integradas en REACT JS que te ayudan y te facilitan el desarrollo de la aplicación. HOOK DE ESTADO Permite almacenar la información de la entrada de un usuario en memoria. Un caso de uso sería el almacenamiento de la información del usuario que ha iniciado sesión, o el identificador de un elemento seleccionado en un listado. useState: administra una variable de estado que puedes actualizar directamente."
---
## HOOKS

The [hooks](https://es.react.dev/reference/react)
are built-in functionalities in **[React](../../otro/conceptos-tecnicos.md#react) JS** that help and simplify the development of the application.

#### **STATE HOOK**

Allows storing user input information in memory. A use case would be storing user information that has logged in, or the identifier of a selected item in a list.

- **useState**: manages a state variable that you can update directly.
- **useReducer**: manages a state variable whose update is handled via a reducer function.

  ```
    function ImageGallery() {
        const [index, setIndex] = useState(0);
    // ...
  ```

#### **CONTEXT HOOK**

Allows sharing information with child components without having to pass that information as props. An example of using this hook would be sharing the application theme or user configuration between different child components.

- **useContext**: reads and subscribes to a context.

  ```
    function Button() {
        const theme = useContext(ThemeContext);
    // ...
  ```

#### **REFS HOOK**

Maintains information that is not used for rendering. They are useful when you need to work with systems different from [React](../../otro/conceptos-tecnicos.md#react), such as the browser's built-in APIs. The ID of a timeout would be an example of data to store in this type of hook.

`Este tipo de hook no vuelve a renderizar tu componente. En el caso del uso del hook de estado si se renderiza el componente.`

- **useRef**: manages a reference, such as a DOM node.
- **useImperativeHandle**: allows customizing the *ref* exposed by your component. This is rarely used.

  ```
    function Form() {
        const inputRef = useRef(null);
    // ...
  ```

#### **EFFECT HOOK**

Used to connect and synchronize with external systems (network, browser DOM, animations, widgets, ...).

`No uses este tipo de hooks para guiar el flujo de datos de tu aplicación.`

- **useEffect**: allows a component to connect with an external system.
- **useLayoutEffect**: (a rarely used variation of useEffect) is activated before the browser repaints the screen. Layout calculations are often performed here.
- **useInsertionEffect**: (a rarely used variation of useEffect) is activated before [React](../../otro/conceptos-tecnicos.md#react) makes changes to the DOM. Here, libraries can insert dynamic CSS.

  ```
    function ChatRoom({ roomId }) {
        useEffect(() => {
            const connection = createConnection(roomId);
            connection.connect();
            return () => connection.disconnect();
        }, [roomId]);
    // ...
  ```

#### **PERFORMANCE HOOK**

Allows performing a cached rendering if the data has not changed since the last rendering. You can separate rendering updates from the rendering process, making blocking updates synchronous to improve performance.

- **useMemo**: allows caching the results of a costly calculation.
- **useCallback**: allows caching a function defined before passing it to an optimized component.
- **useTransition**: marks a state transition as non-blocking to allow other updates to interrupt it.
- **useDeferredValue**: delays the update of a non-critical part of the user interface and lets other parts update first.

  ```
    function TodoList({ todos, tab, theme }) {
        const visibleTodos = useMemo(() => filterTodos(todos, tab), [todos, tab]);
        // ...
    }
  ```

#### **OTHER HOOKS**

Other interesting hooks to know about.

- **useDebugValue**: customizes the label in the [React](../../otro/conceptos-tecnicos.md#react) Developer Tools for a custom Hook.
- **useId**: allows a component to associate with a unique ID. It is usually associated with accessibility APIs.
- **useSyncExternalStore**: subscribes a component to an external store.