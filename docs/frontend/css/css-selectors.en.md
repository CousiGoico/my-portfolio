---
title: "CSS Selectors"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "css"
tags:
  - "CSS"
  - "Frontend"
description: ".class (.dark): selector with a name of class. #id (#surname): selector with the id of element. .class1.class2 (.text.bold): selector with a some names of class. element.class (p.bold): selector that specify the type of element with a class name. element (p): selector that specify the type of element element, element (p, h2): group of types of elements element1 element2 (div p): select all elements2 that is inside of element1. element1 > element2 (div > p): all p elements inside of div."
---
.class (.dark): selector with a class name.

#id (#surname): selector with the id of an element.

.class1.class2 (.text.bold): selector with multiple class names.

element.class (p.bold): selector that specifies the type of element with a class name.

element (p): selector that specifies the type of element.

element, element (p, h2): group of element types.

element1 element2 (div p): selects all element2 that is inside element1.

element1 > element2 (div > p): all p elements inside div.

element1 + element2 (div + p): combinations of elements at the same level.

element1 ~ element2 (div ~ p): selects element2 (p) elements that come before element1 (div).