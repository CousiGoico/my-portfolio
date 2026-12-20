# jQuery

**Author:** admin  
**Date:** 01/03/2024  
**Category:** [JavaScript](../../otro/conceptos-tecnicos.md#javascript)

## Introduction

[jQuery](https://blog.jquery.com/) is a [JavaScript](../../otro/conceptos-tecnicos.md#javascript) library, developed in 2006 by _John Resig_, that allows performing DOM element queries on a web page more quickly and efficiently, enables making changes to the attributes and styles of multiple DOM elements at once, has an AJAX interaction layer that allows making server calls, among other features.

## Libraries

The brand **jQuery** gives us access to other libraries that allow us to work in a more simple and convenient way:

- **jQuery (v.3.7.1)**: base library of [JavaScript](../../otro/conceptos-tecnicos.md#javascript)
- **jQuery UI (v.1.13.2)**: library of controls, interactions, effects, widgets, and themes.
- **jQuery Mobile (v.1.4.5)**: system based on HTML to create responsive applications for all devices.
- **QUnit (v.2.20.1)**: [framework](../../otro/conceptos-tecnicos.md#framework) for testing code.

## Version 4.0

The company has published an [article](https://blog.jquery.com/) on their blog website indicating that they are going to release a new version, and that it is currently in beta.

In this article, they highlight the new features that the version will have, which are as follows:

### Goodbye to compatibility with old browsers

Compatibility with the following browser versions will be removed:

- Internet Explorer 10 or lower (it will remain compatible with version 11 until they release version 5.0 of jQuery)
- Edge Legacy
- Safari (whose iOS is 10 or lower)
- Firefox 64 or lower

### Removal of obsolete APIs

The following APIs have been removed:

- jQuery.cssNumber
- jQuery.cssProps
- jQuery.isArray
- jQuery.parseJSON
- jQuery.nodeName
- jQuery.isFunction
- jQuery.isWindow
- jQuery.camelCase
- jQuery.type
- jQuery.now
- jQuery.isNumeric
- jQuery.trim
- jQuery.fx.interval

### Other removals or changes

#### Push and Sort

The methods _push_ and _sort_ for arrays have been removed. For example:

```javascript
$elems.push(element);
```

It now performs as follows:

```javascript
[].push.call($elems, elem);
```

#### Focus event order

A new order for focus events has been established (based on the W3C specification), so that all modern browsers are aligned:

1. blur
2. focusout
3. focus
4. focusin

#### FormData

Compatibility with binary data, including FormData, has been added in jQuery.ajax. Previously, they were converted to a string, which could cause the process to fail.

#### JSONP

Automatic promotion of JSONP has been removed. By default, when making a jQuery.ajax call, it previously returned in this format.

#### ES Modules

Previously, jQuery was distributed via [Node Package Manager](https://www.npmjs.com/) or [GitHub](https://github.com/), but it could not be directly imported as modules without [RequireJS](https://requirejs.org/). Now, the tool [Rollup](https://rollupjs.org/) is being used to package jQuery and distribute it as ES modules.

#### Trusted Types and CSP

Compatibility with trusted types is now added, ensuring that HTML encapsulated in TrustedHTML can be used as input for jQuery manipulation methods in a way that does not violate the content security policy directive.

```
require-trusted-types-for
```

## References

- [jQuery](https://jquery.com/)
- [jQuery GitHub](https://github.com/jquery/jquery)
- [jQuery UI](https://jqueryui.com/)
- [jQuery Mobile](https://jquerymobile.com/)
- [QUnit](https://qunitjs.com/)
- [RequireJS](https://requirejs.org/)
- [Node Package Manager](https://www.npmjs.com/)
- [GitHub](https://github.com/)
- [Rollup](https://rollupjs.org/)

**Tags:** [JavaScript](../../otro/conceptos-tecnicos.md#javascript), jQuery, Frontend, Web