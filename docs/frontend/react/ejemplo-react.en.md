# React: Hooks and State Management

[React](../../otro/conceptos-tecnicos.md#react) Hooks revolutionized the way we write components. Discover how to use them in your projects.

## 📌 Summary

- **Difficulty**: Intermediate
- **Reading Time**: 12 minutes
- **React Version**: 16.8+

## What are Hooks?

Hooks are functions that let you "hook into" React's state and other features in functional components.

### Basic Hooks

#### useState
```javascript
import { useState } from 'react';

function Contador() {
  const [contador, setContador] = useState(0);
  
  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>
        Incrementar
      </button>
    </div>
  );
}
```

#### useEffect
__I1.T8__

## State Management

### Context API (Built-in)
```javascript
import { createContext, useContext, useState } from 'react';

const TemaContext = createContext();

export function TemaProvider({ children }) {
  const [tema, setTema] = useState('claro');
  
  return (
    <TemaContext.Provider value={{ tema, setTema }}>
      {children}
    </TemaContext.Provider>
  );
}

function MiComponente() {
  const { tema, setTema } = useContext(TemaContext);
  
  return (
    <button onClick={() => setTema(tema === 'claro' ? 'oscuro' : 'claro')}>
      Tema actual: {tema}
    </button>
  );
}
```

### Redux (For large applications)
```javascript
import { createSlice, configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

const articulosSlice = createSlice({
  name: 'articulos',
  initialState: [],
  reducers: {
    agregarArticulo: (state, action) => {
      state.push(action.payload);
    }
  }
});

const store = configureStore({
  reducer: {
    articulos: articulosSlice.reducer
  }
});

function MiComponente() {
  const articulos = useSelector(state => state.articulos);
  const dispatch = useDispatch();
  
  return (
    <button onClick={() => dispatch(articulosSlice.actions.agregarArticulo({}))}>
      Agregar artículo
    </button>
  );
}
```

## Custom Hooks

```javascript
function useFormulario(inicial) {
  const [valores, setValores] = useState(inicial);
  
  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setValores({ ...valores, [name]: value });
  };
  
  const resetear = () => setValores(inicial);
  
  return { valores, manejarCambio, resetear };
}

// Uso
function Formulario() {
  const { valores, manejarCambio, resetear } = useFormulario({ 
    nombre: '', 
    email: '' 
  });
  
  return (
    <form>
      <input 
        name="nombre" 
        value={valores.nombre} 
        onChange={manejarCambio}
      />
      <button type="button" onClick={resetear}>Limpiar</button>
    </form>
  );
}
```

## Best Practices

!!! warning "Important"
    - Only call Hooks at the top level (not in loops or conditionals)
    - Only call Hooks from functional components
    - Use linters to avoid errors

## Conclusion

Hooks have made [React](../../otro/conceptos-tecnicos.md#react) more powerful and accessible. Master these concepts and you'll write cleaner, more maintainable components.

---

**Useful Resources:**
- [Official Hooks Documentation](https://react.dev/reference/react)
- [React Query](https://tanstack.com/query/)
- [Zustand - Lightweight State Management](https://github.com/pmndrs/zustand)