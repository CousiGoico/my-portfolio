---
title: "Ollama: modelos locales, privacidad y CLI"
date: "2026-11-27T20:41:38+01:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Ollama"
  - "LLM"
  - "llama.cpp"
  - "Privacidad"
description: "Qué es Ollama, qué puede hacer, cómo usar su CLI y API, qué modelos ofrece y cómo afectan la privacidad, la seguridad y el despliegue local."
---

# Ollama: ejecuta modelos de IA en tu equipo

## 📌 Resumen

- **Dificultad**: Principiante
- **Tiempo de lectura**: 18 minutos
- **Última actualización**: 2026

**[Ollama](../otro/conceptos-tecnicos.md#ollama)** es una plataforma para descargar, ejecutar y gestionar modelos de lenguaje abiertos en un equipo local o en un servidor propio. Facilita tareas que con otras soluciones pueden requerir instalaciones complejas: gestionar el modelo, cargarlo en memoria, exponer una [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) y enviarlo mediante una interfaz de chat.

No necesitas mantener el código de [inferencia](../otro/conceptos-tecnicos.md#inferencia) ni configurar manualmente formatos de modelo para empezar. [Ollama](../otro/conceptos-tecnicos.md#ollama) administra la instalación del modelo y ofrece una [CLI](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos), una aplicación de escritorio y una [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) local en el puerto `11434`.

## Qué puede hacer Ollama

[Ollama](../otro/conceptos-tecnicos.md#ollama) permite ejecutar modelos para resolver distintas tareas:

- **Generar texto**: redactar, resumir, traducir y reformular.
- **Responder preguntas**: conversar con contexto o basarse en información proporcionada.
- **Escribir y revisar código**: explicar, completar o generar código.
- **Usar herramientas**: permitir que un modelo produzca llamadas que una aplicación pueda ejecutar.
- **Analizar imágenes**: trabajar con modelos multimodales cuando admiten visión.
- **Crear embeddings**: convertir texto en vectores para búsqueda semántica y recuperación.
- **Generar salida estructurada**: pedir respuestas compatibles con [JSON](../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) o con esquemas definidos.
- **Aplicar un comportamiento personalizado**: crear variantes de un modelo con una plantilla, un mensaje de sistema y parámetros específicos.
- **Servir aplicaciones locales**: exponer el motor mediante una [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) compatible con aplicaciones existentes.

Es importante distinguir la generación del modelo de la ejecución del programa. [Ollama](../otro/conceptos-tecnicos.md#ollama) puede ejecutar el modelo, gestionar memoria y ofrecer endpoints [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto), pero no añade por sí solo acceso a archivos, bases de datos o herramientas externas. La aplicación cliente debe decidir qué acciones autoriza.

## Instalación y primer uso

En Windows, macOS y Linux puedes descargar [Ollama](../otro/conceptos-tecnicos.md#ollama) desde su sitio oficial. Después, abre una terminal y descarga y ejecuta un modelo:

```bash
ollama run llama3.2
```

Si el modelo no está descargado, [Ollama](../otro/conceptos-tecnicos.md#ollama) lo obtiene automáticamente. La primera conversación se inicia con `>>>`; escribe `/exit` para salir.

También puedes descargar el modelo sin iniciar el chat:

```bash
ollama pull llama3.2
ollama run llama3.2
```

Al elegir un modelo hay que tener en cuenta el tamaño de descarga, la RAM o VRAM disponible, el tamaño del contexto y el tipo de tarea. Un modelo pequeño puede ser suficiente para resúmenes básicos, pero un modelo mayor suele ofrecer mejores capacidades a costa de más memoria y tiempo de respuesta.

!!! warning "Recursos"
    Ejecutar modelos en CPU puede consumir mucha memoria y ser lento. La aceleración GPU depende del sistema operativo, el controlador, el hardware y la compatibilidad del modelo.

## Ollama CLI

La [interfaz de línea de comandos](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) permite administrar todo el ciclo de vida local del modelo.

| Comando | Función |
|---|---|
| `ollama run <modelo>` | Ejecuta un modelo de forma interactiva |
| `ollama pull <modelo>` | Descarga un modelo |
| `ollama create <nombre> -f Modelfile` | Crea un modelo personalizado |
| `ollama list` | Lista los modelos disponibles localmente |
| `ollama show <modelo>` | Muestra metadatos y parámetros |
| `ollama ps` | Lista los modelos cargados y su uso |
| `ollama stop <modelo>` | Descarga un modelo de memoria |
| `ollama rm <modelo>` | Elimina un modelo local |
| `ollama cp <origen> <destino>` | Copia un modelo |
| `ollama serve` | Inicia el servidor [Ollama](../otro/conceptos-tecnicos.md#ollama) |

Ejemplo para listar los modelos instalados:

```bash
ollama list
```

Ejemplo para ejecutar una solicitud desde la terminal con una sola ejecución:

```bash
ollama run llama3.2 "Resume las ventajas de ejecutar IA localmente"
```

Por defecto, los modelos que dejan de recibir solicitudes se descargan de memoria después de un periodo de inactividad. Puedes comprobar el estado actual con `ollama ps`.

### Crear un modelo personalizado

Un `Modelfile` describe cómo construir una variante a partir de un modelo base. Puede fijar el mensaje de sistema y algunos parámetros:

```dockerfile
FROM llama3.2

PARAMETER temperature 0.2
PARAMETER num_ctx 4096

SYSTEM Eres un asistente técnico. Responde de forma breve,
precisa y con ejemplos verificables.
```

Crea y ejecuta la variante:

```bash
ollama create asistente-tecnico -f Modelfile
ollama run asistente-tecnico
```

El `Modelfile` no reentrena el modelo; prepara una configuración reutilizable sobre el modelo base.

## API local

El servidor [Ollama](../otro/conceptos-tecnicos.md#ollama) expone una [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) en `http://localhost:11434`. Una conversación puede enviarse con `curl`:

```bash
curl http://localhost:11434/api/chat \
  -d '{
    "model": "llama3.2",
    "messages": [
      {"role": "system", "content": "Responde en español."},
      {"role": "user", "content": "Explica Docker en tres líneas."}
    ],
    "stream": false
  }'
```

[Ollama](../otro/conceptos-tecnicos.md#ollama) también ofrece compatibilidad parcial con la [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) de OpenAI. Esto permite reutilizar clientes existentes mediante una [URL](../otro/conceptos-tecnicos.md#url-localizador-de-recursos-uniforme) similar a `http://localhost:11434/v1/`, cambiando la clave por un valor que el SDK espere y manteniendo el modelo local.

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:11434/v1/",
    api_key="ollama",
)

response = client.chat.completions.create(
    model="llama3.2",
    messages=[
        {"role": "system", "content": "Responde de forma concisa."},
        {"role": "user", "content": "¿Qué es un vector de embedding?"},
    ],
)

print(response.choices[0].message.content)
```

La [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) local es útil para integrar [Ollama](../otro/conceptos-tecnicos.md#ollama) con aplicaciones web, agentes, scripts y servicios internos. Si se publica fuera del equipo, conviene protegerla mediante [autenticación](../otro/conceptos-tecnicos.md#autenticacion), red privada y cifrado.

## Principales modelos disponibles

El catálogo de [Ollama](../otro/conceptos-tecnicos.md#ollama) cambia con frecuencia y cada familia incluye varias variantes y cuantizaciones. Entre las familias que suelen aparecer en su biblioteca destacan:

| Familia | Uso habitual | Consideración |
|---|---|---|
| **Llama** | Conversación general, resumen y generación | Variantes de distintos tamaños y familias posteriores |
| **Qwen** | Razonamiento, código, herramientas y multilingüe | Buena opción para comparar modelos de varios tamaños |
| **Gemma** | Conversación y tareas generales | Diseñada para ejecutarse en entornos eficientes |
| **DeepSeek-R1** | Razonamiento y resolución de problemas | Puede consumir más tiempo y contexto al razonar |
| **Mistral** | Instrucciones, texto y despliegues locales | Disponible en distintos modelos especializados |
| **Phi** | Tareas ligeras y equipos con recursos limitados | Adecuado para probar capacidades y prototipos |
| **LLaVA y otros multimodales** | Imagen y texto | Requiere un modelo que incluya capacidad visual |
| **Nomic Embed / modelos de embeddings** | Búsqueda y recuperación semántica | No generan texto conversacional |

Ejemplos habituales de ejecución:

```bash
ollama pull llama3.2
ollama pull qwen3
ollama pull gemma3
ollama pull deepseek-r1
ollama pull mistral
ollama pull phi4
```

La disponibilidad exacta, el nombre de las etiquetas y los tamaños pueden variar. [Consulta](../otro/conceptos-tecnicos.md#query-consulta) el catálogo oficial con `ollama list` para ver lo instalado y la biblioteca de [Ollama](../otro/conceptos-tecnicos.md#ollama) para conocer el modelo más adecuado.

!!! tip "Cómo elegir"
    Empieza con un modelo pequeño y un contexto limitado. Mide calidad, latencia y consumo, y solo cambia a un modelo mayor si la mejora justifica el coste.

## Privacidad y seguridad

### Ejecución local

En una ejecución completamente local, los prompts y respuestas permanecen en el equipo. [Ollama](../otro/conceptos-tecnicos.md#ollama) descarga los pesos del modelo desde su registro, pero la [inferencia](../otro/conceptos-tecnicos.md#inferencia) puede realizarse sin enviar el contenido de cada conversación a un servicio externo.

Esto reduce el riesgo de exposición a proveedores remotos, aunque no elimina todos los riesgos. Los documentos introducidos en prompts, los archivos incluidos por una aplicación y los resultados generados siguen siendo datos sensibles dentro del equipo. Debes controlar:

- los permisos de las aplicaciones que usan [Ollama](../otro/conceptos-tecnicos.md#ollama),
- los ficheros disponibles para el contexto o los agentes,
- los logs locales y la persistencia de conversaciones,
- las copias de seguridad,
- el acceso físico al equipo,
- las vulnerabilidades del sistema operativo y de los paquetes instalados.

### Modo local y nube

[Ollama](../otro/conceptos-tecnicos.md#ollama) puede ofrecer funciones de nube, como modelos alojados y búsqueda web. En ese caso el contenido necesario se procesa en el proveedor correspondiente. Usa únicamente la versión local si quieres garantizar que no abandona el equipo.

La política y configuración vigentes deben revisarse antes de habilitar funciones de nube en entornos empresariales. El hecho de que la [inferencia](../otro/conceptos-tecnicos.md#inferencia) habitual sea local no convierte automáticamente todo el uso de [Ollama](../otro/conceptos-tecnicos.md#ollama) en local.

### Seguridad del servidor

Por defecto, [Ollama](../otro/conceptos-tecnicos.md#ollama) enlaza con `127.0.0.1:11434`, por lo que no debería ser accesible desde otros equipos. Cambiar `OLLAMA_HOST` para enlazar con una interfaz de red expone el puerto.

Antes de habilitar acceso remoto:

1. Usa una red privada o un túnel protegido.
2. Añade [autenticación](../otro/conceptos-tecnicos.md#autenticacion) y cifrado en el punto de entrada.
3. Limita la exposición mediante [firewall](../otro/conceptos-tecnicos.md#firewall).
4. Configura `OLLAMA_ORIGINS` solo para los orígenes necesarios.
5. Protege los logs, las conversaciones y las herramientas conectadas.
6. Ejecuta [Ollama](../otro/conceptos-tecnicos.md#ollama) con privilegios mínimos.
7. Vigila el consumo de memoria y los procesos cargados.

[Ollama](../otro/conceptos-tecnicos.md#ollama) no debería quedar publicado directamente en Internet sin controles adicionales. El servidor puede consumir muchos recursos y permitir acciones costosas si otras aplicaciones pueden llamarlo libremente.

## Ollama y llama.cpp

Cuando se habla de **“[Ollama](../otro/conceptos-tecnicos.md#ollama) C++”**, normalmente se hace referencia a **[llama.cpp](../otro/conceptos-tecnicos.md#llamacpp)**, el motor de [inferencia](../otro/conceptos-tecnicos.md#inferencia) escrito en C/C++ que permite ejecutar modelos mediante formatos GGUF y optimizaciones para CPU y GPU.

No existe una aplicación independiente llamada “[Ollama](../otro/conceptos-tecnicos.md#ollama) C++” que sea el equivalente oficial a [Ollama](../otro/conceptos-tecnicos.md#ollama). La relación es la siguiente:

- **[llama.cpp](../otro/conceptos-tecnicos.md#llamacpp)** proporciona [inferencia](../otro/conceptos-tecnicos.md#inferencia) eficiente, herramientas de bajo nivel y formatos como GGUF.
- **[Ollama](../otro/conceptos-tecnicos.md#ollama)** añade una experiencia de gestión de modelos, [CLI](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos), servidor [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto), Modelfiles y [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones).
- [Ollama](../otro/conceptos-tecnicos.md#ollama) puede empaquetar o integrar componentes compatibles con el ecosistema C/C++/ggml.

Con [llama.cpp](../otro/conceptos-tecnicos.md#llamacpp) puedes descargar un GGUF y lanzar directamente herramientas como `llama-cli` o `llama-server`; con [Ollama](../otro/conceptos-tecnicos.md#ollama) puedes instalar y administrar modelos mediante nombres y etiquetas. [Ollama](../otro/conceptos-tecnicos.md#ollama) está optimizado para una experiencia sencilla; [llama.cpp](../otro/conceptos-tecnicos.md#llamacpp) ofrece mayor control sobre archivos, cuantizaciones, parámetros, backends y compilación.

Ejemplo conceptual con [llama.cpp](../otro/conceptos-tecnicos.md#llamacpp):

```bash
llama-cli -hf ggml-org/Qwen3.5-0.8B-GGUF
```

Ejemplo equivalente para la experiencia [Ollama](../otro/conceptos-tecnicos.md#ollama):

```bash
ollama run qwen3
```

Los comandos exactos de [llama.cpp](../otro/conceptos-tecnicos.md#llamacpp) pueden variar entre versiones. [Consulta](../otro/conceptos-tecnicos.md#query-consulta) siempre la documentación incluida en la versión que tengas instalada.

## Ollama frente a llama.cpp

| Característica | [Ollama](../otro/conceptos-tecnicos.md#ollama) | [llama.cpp](../otro/conceptos-tecnicos.md#llamacpp) |
|---|---|---|
| Gestión de modelos por nombre | Sí | Depende de cómo descargues y organices GGUF |
| [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) local | Sí | Sí, mediante el servidor |
| [CLI](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) sencilla | Sí | Completa, con muchas opciones |
| Modelfiles y variantes | Sí | Principalmente mediante parámetros y plantillas |
| Compatibilidad con OpenAI | Parcial/implementada por endpoints | Disponible según las herramientas y versión |
| Control técnico | Medio | Alto |
| Configuración inicial | Baja | Media o alta |
| Ideal para | Aplicaciones locales rápidas y prototipos | Investigación, integración embebida y control fino |

En muchos equipos conviene empezar con [Ollama](../otro/conceptos-tecnicos.md#ollama) para validar una aplicación y pasar a [llama.cpp](../otro/conceptos-tecnicos.md#llamacpp) si después se necesitan optimizaciones específicas o compilaciones personalizadas.

## Ejemplo práctico: API con FastAPI

[Ollama](../otro/conceptos-tecnicos.md#ollama) puede actuar como motor local de una [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) propia:

```python
from fastapi import FastAPI
from openai import OpenAI

app = FastAPI()

client = OpenAI(
    base_url="http://localhost:11434/v1/",
    api_key="ollama",
)


@app.post("/explicar")
def explicar(texto: str):
    respuesta = client.chat.completions.create(
        model="llama3.2",
        messages=[
            {"role": "system", "content": "Explica el texto de forma clara."},
            {"role": "user", "content": texto},
        ],
    )

    return {
        "respuesta": respuesta.choices[0].message.content,
    }
```

Ejecuta el servicio:

```bash
pip install fastapi uvicorn openai
uvicorn app:app --reload
```

La aplicación seguirá teniendo [Ollama](../otro/conceptos-tecnicos.md#ollama) como dependencia local y no enviará los prompts a un proveedor remoto mientras no se active un modelo o función de nube.

## Buenas prácticas

!!! tip "Consejo"
    Mantén separado el modelo utilizado, sus parámetros y el prompt de la lógica de seguridad de la aplicación.

!!! tip "Consejo"
    Limita el tamaño de los contextos y valida entradas antes de enviarlas al modelo.

!!! warning "Advertencia"
    Las respuestas locales pueden ser incorrectas o inventadas. [Ollama](../otro/conceptos-tecnicos.md#ollama) no garantiza exactitud; las tareas críticas necesitan validación y revisión humana.

!!! warning "Advertencia"
    Si conectas el modelo a herramientas o bases de datos, aplica permisos mínimos, confirmaciones humanas y registros de auditoría.

## Conclusión

[Ollama](../otro/conceptos-tecnicos.md#ollama) es una forma práctica de descargar, ejecutar y administrar modelos de IA en local. Su mayor ventaja es reunir la gestión de modelos, la [CLI](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos) y una [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) [HTTP](../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) en una experiencia sencilla. También puede integrarse con aplicaciones mediante compatibilidad OpenAI, herramientas y salida estructurada.

Su privacidad depende del modo de uso: la ejecución local mantiene los datos en el equipo, mientras que las funciones de nube procesan contenido fuera de él. Para entornos profesionales conviene fijar la configuración de red, aplicar controles de acceso y proteger las herramientas disponibles para el modelo.

Si necesitas rapidez y facilidad, [Ollama](../otro/conceptos-tecnicos.md#ollama) suele ser el punto de entrada adecuado. Si necesitas control avanzado sobre GGUF, cuantización, compilación o backends, [llama.cpp](../otro/conceptos-tecnicos.md#llamacpp) ofrece un nivel de configuración más profundo.

---

**Recursos relacionados**

- [Clasificación de imágenes con Azure AI](./clasificacion-de-imagenes.md)
- [Uso responsable y seguridad de contenido](./uso-responsable-seguridad-contenido.md)

## Referencias

- [Sitio oficial de Ollama](https://ollama.com/)
- [Documentación de Ollama](https://docs.ollama.com/)
- [Biblioteca de modelos de Ollama](https://ollama.com/library)
- [Referencia de la CLI](https://docs.ollama.com/cli)
- [Referencia de Modelfile](https://docs.ollama.com/modelfile)
- [API y compatibilidad con OpenAI](https://docs.ollama.com/api/openai-compatibility)
- [Preguntas frecuentes y privacidad](https://docs.ollama.com/faq)
- [Proyecto llama.cpp](https://github.com/ggml-org/llama.cpp)


Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion