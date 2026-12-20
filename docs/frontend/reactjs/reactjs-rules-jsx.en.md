---
title: "Reglas del JSX"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "reactjs"
tags:
  - "ReactJS"
  - "JSX"
  - "JavaScript"
description: "Retorna un elemento raíz Para devolver multiples elementos de un componente, envuelvelos en un tag. Puedes usar el tag <div> o el tag <> (Fragment). <> <h1>Hedy Lamarr's Todos</h1> <img src=\"https://i.imgur.com/yXOvdOSs.jpg\" alt=\"Hedy Lamarr\" class=\"photo\" > <ul> ... </ul> </> Cierra todos los tags JSX requiere que los tags sean explicitamente cerrados. Las etiquetas como <img> que no tienen etiquetas de cierre, se deben establecer como <img />. <> <img src=\"https://i.imgur.com/yXOvdOSs.jpg\" alt=\"Hedy Lamarr\" class=\"photo\" /> <ul> <li>Invent new traffic lights</li> <li>Rehearse a movie scene</li> <li>Improve the spectrum technology</li> </ul> </> Usa camelCase JSX se convierte en JavaScript y los atributos escritos se convierten en claves de objetos JavaScript. En sus propios componentes, querrá leer los atributos como variables. Pero JavaScript tiene limitaciones en los nombres de variables, ya que no pueden contener guiones ni ser palabras reservadas como class (en su lugar debes usar className). Es el motivo por el que atributos en React están escritos en camelCase."
---
1. **Returns a root element**

To return multiple elements from a component, wrap them in a tag. You can use the `<div>` tag or the `<>` tag (Fragment).

```
    <>
        <h1>Hedy Lamarr's Todos</h1>
        <img 
            src="https://i.imgur.com/yXOvdOSs.jpg" 
            alt="Hedy Lamarr" 
            class="photo"
        >
        <ul>
            ...
        </ul>
    </>
```

2. **Close all tags**

[JSX](../../otro/conceptos-tecnicos.md#jsx) requires that tags be explicitly closed. Tags like `<img>` that do not have closing tags must be set as `<img />`.

```
    <>
        <img 
            src="https://i.imgur.com/yXOvdOSs.jpg" 
            alt="Hedy Lamarr" 
            class="photo"
        />
        <ul>
            <li>Invent new traffic lights</li>
            <li>Rehearse a movie scene</li>
            <li>Improve the spectrum technology</li>
        </ul>
    </>
```

3. **Use camelCase**

[JSX](../../otro/conceptos-tecnicos.md#jsx) is converted into [JavaScript](../../otro/conceptos-tecnicos.md#javascript) and attributes written in JSX are converted into object keys in [JavaScript](../../otro/conceptos-tecnicos.md#javascript). Within your own components, you will want to read the attributes as variables. However, [JavaScript](../../otro/conceptos-tecnicos.md#javascript) has limitations on variable names, as they cannot contain hyphens or be reserved words like `class` (instead you should use className). This is why attributes in [React](../../otro/conceptos-tecnicos.md#react) are written in camelCase.

```
    <img 
        src="https://i.imgur.com/yXOvdOSs.jpg" 
        alt="Hedy Lamarr" 
        className="photo"
    />
```

`Por razones historicas, aria-* y data-* están escritos en HTML con guiones.`

### HTML to JSX Converter

There is a free HTML to [JSX](../../otro/conceptos-tecnicos.md#jsx) converter on the following [website](https://transform.tools/html-to-jsx).