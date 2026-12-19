# JavaScript Console

**Author:** Javier Cousiño  
**Date:** 09/02/2024  
**Category:** [JavaScript](../../otro/conceptos-tecnicos.md#javascript)

Cuando estamos desarrollando un frontal web, hay ocasiones en las que necesitamos saber qué valor tiene una variable o mostrar un mensaje sin que el usuario lo vea. Para ello, solemos usar el objeto **console** de [JavaScript](../../otro/conceptos-tecnicos.md#javascript). Este objeto estático tiene diferentes métodos con los que mostraremos textos u objetos [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) en la consola del navegador.

## Métodos principales

### console.log(text)

El método log del objeto console, nos permite añadir un texto sin formato a la consola del navegador. Suele ser útil cuando queremos mostrar el valor de una variable en un determinado momento.

```javascript
console.log("Valor de la variable:", variable);
```

### console.info(text)

Muy similar al método anterior. Con este método se muestra un texto informativo en la consola.

```javascript
console.info("Información importante");
```

### console.warn(text)

Con warn se mostrará el texto en formato de aviso. Dependiendo del navegador, se mostrará en un estilo y formato de aviso, normalmente amarillo-anaranjado y con un icono de advertencia.

```javascript
console.warn("Advertencia: algo podría no funcionar correctamente");
```

### console.error(text)

Este se suele usar para visualizar mensajes de error. Al igual que en el caso anterior, se mostrará con un estilo rojo e icono de error. En ocasiones, se suele utilizar para mostrar el mensaje de error real y por pantalla muestras un mensaje genérico de error.

```javascript
console.error("Error: No se pudo completar la acción");
```

### console.table(jsonObj)

Table es un método al que se le puede pasar un objeto [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) y te lo formatea en una tabla.

```javascript
const datos = [
  { nombre: "Juan", edad: 30 },
  { nombre: "María", edad: 25 },
  { nombre: "Pedro", edad: 35 }
];
console.table(datos);
```

### console.assert(condición)

Si la condición es falsa, se mostrará un aviso en consola indicando que no es correcta. Por el contrario, si es verdadera, no se visualizará nada.

```javascript
console.assert(x > 10, "x debe ser mayor que 10");
```

### console.clear()

Con este comando borramos el texto que exista en la consola del navegador.

```javascript
console.clear();
```

### console.count()

Visualiza el número de veces por las que la ejecución ha pasado por esa sentencia.

```javascript
for (let i = 0; i < 5; i++) {
  console.count("iteración");
}
```

### console.dir(obj)

Te muestra el listado de propiedades del objeto.

```javascript
console.dir(document);
```

### console.time() y console.timeEnd()

Cuando usamos el método `time()` un contador empieza a contar el tiempo y te lo muestra cuando paras el contador usando el método `timeEnd()`. El método `timeLog(timer)` visualiza el tiempo cronometrado de la variable timer.

```javascript
console.time("timer1");
// ... código a cronometrar
console.timeLog("timer1");
// ... más código
console.timeEnd("timer1");
```

### console.trace(text)

Deja una traza del texto y te añade un vínculo para indicarte dónde se ha lanzado ese comando.

```javascript
console.trace("Punto de traza");
```

### console.group() y console.groupEnd()

Crea secciones dentro de la consola para realizar separaciones de información.

```javascript
console.group("Grupo 1");
console.log("Mensaje en el grupo 1");
console.groupEnd();
```

## Formateadores

Se pueden aplicar estilos a las visualizaciones que hacemos con la consola. Para ello, hay que añadir `%c` delante del texto que queremos formatear y establecer como segundo parámetro los estilos a aplicar.

```javascript
console.log("%cHola, mundo!", "font-size:24pt; color: blue;");
console.log("%cTexto rojo", "color: red; font-weight: bold;");
console.log("%cFondo verde", "background-color: green; color: white; padding: 5px;");
```

## Referencias

- [jsconsole](https://jsconsole.com/) - Simula una consola con la que puedes probar los comandos anteriormente indicados.
- [console - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/console) - Información de los diferentes métodos que contiene la clase console de [JavaScript](../../otro/conceptos-tecnicos.md#javascript).
- [El súper poder de console.log 🔥 💪 (youtube.com)](https://www.youtube.com/watch?v=eP8amIx1mRE) - Vídeo del canal _Programación y más_ que inspira este post.
- [El súper poder de console log 🔥 JavaScript](https://programacionymas.com/blog/super-console-log-javascript) - Post con el código e imágenes de lo anteriormente explicado.

**Tags:** Browser, Chrome, Console, CSS, Debug, Edge, [JavaScript](../../otro/conceptos-tecnicos.md#javascript), [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript), Log, Navegador, Trace
