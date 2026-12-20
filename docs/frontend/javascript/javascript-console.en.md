# JavaScript Console

**Author:** Javier Cousiño  
**Date:** 09/02/2024  
**Category:** [JavaScript](../../otro/conceptos-tecnicos.md#javascript)

When developing a web frontend, there are times when we need to know the value of a variable or display a message without the user seeing it. For this purpose, we usually use the **console** object from [JavaScript](../../otro/conceptos-tecnicos.md#javascript). This static object has various methods that allow us to display text or JSON [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) objects in the browser console.

## Main Methods

### console.log(text)

The log method of the console object allows us to add an unformatted text to the browser console. It is often useful when we want to display the value of a variable at a specific moment.

```javascript
console.log("Valor de la variable:", variable);
```

### console.info(text)

Very similar to the previous method. This method displays an informative text in the console.

```javascript
console.info("Información importante");
```

### console.warn(text)

With warn, the text is displayed in a warning format. Depending on the browser, it will be shown in a warning style and format, usually yellow-orange with a warning icon.

```javascript
console.warn("Advertencia: algo podría no funcionar correctamente");
```

### console.error(text)

This is commonly used to visualize error messages. Like the previous case, it will be displayed in a red style with an error icon. Sometimes, it is used to show the actual error message while displaying a generic error message on screen.

```javascript
console.error("Error: No se pudo completar la acción");
```

### console.table(jsonObj)

The table method allows you to pass a [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) object and format it into a table.

```javascript
const datos = [
  { nombre: "Juan", edad: 30 },
  { nombre: "María", edad: 25 },
  { nombre: "Pedro", edad: 35 }
];
console.table(datos);
```

### console.assert(condición)

If the condition is false, a warning will be displayed in the console indicating that it is incorrect. Conversely, if it is true, nothing will be displayed.

```javascript
console.assert(x > 10, "x debe ser mayor que 10");
```

### console.clear()

With this command, we clear the text that exists in the browser console.

```javascript
console.clear();
```

### console.count()

Displays the number of times the execution has passed through that statement.

```javascript
for (let i = 0; i < 5; i++) {
  console.count("iteración");
}
```

### console.dir(obj)

It shows the list of properties of the object.

```javascript
console.dir(document);
```

### console.time() y console.timeEnd()

When using the method `time()`, a counter starts timing and displays the result when you stop the counter using the method `timeEnd()`. The method `timeLog(timer)` displays the measured time of the variable timer.

```javascript
console.time("timer1");
// ... código a cronometrar
console.timeLog("timer1");
// ... más código
console.timeEnd("timer1");
```

### console.trace(text)

Leaves a trace of the text and adds a link to indicate where that command was launched.

```javascript
console.trace("Punto de traza");
```

### console.group() y console.groupEnd()

Creates sections within the console to separate information.

```javascript
console.group("Grupo 1");
console.log("Mensaje en el grupo 1");
console.groupEnd();
```

## Formatters

Styles can be applied to the visualizations we make with the console. To do this, we need to add `%c` before the text we want to format and set the styles to apply as the second parameter.

```javascript
console.log("%cHola, mundo!", "font-size:24pt; color: blue;");
console.log("%cTexto rojo", "color: red; font-weight: bold;");
console.log("%cFondo verde", "background-color: green; color: white; padding: 5px;");
```

## References

- [jsconsole](https://jsconsole.com/) - Simulates a console with which you can test the previously mentioned commands.
- [console - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/console) - Information about the different methods contained in the [JavaScript](../../otro/conceptos-tecnicos.md#javascript) console class.
- [El súper poder de console.log 🔥 💪 (youtube.com)](https://www.youtube.com/watch?v=eP8amIx1mRE) - Video from the _Programación y más_ channel that inspired this post.
- [El súper poder de console log 🔥 JavaScript](https://programacionymas.com/blog/super-console-log-javascript) - Post with the code and images of the previously explained content.

**Tags:** Browser, Chrome, Console, CSS, Debug, Edge, [JavaScript](../../otro/conceptos-tecnicos.md#javascript), [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript), Log, Navegador, Trace