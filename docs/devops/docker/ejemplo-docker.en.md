# Docker: Containerization for Beginners

Learn how to containerize your applications with [Docker](../../otro/conceptos-tecnicos.md#docker) and simplify deployment.

## 📌 Summary

- **Difficulty**: Intermediate
- **Reading Time**: 15 minutes
- **Requirements**: [Docker](../../otro/conceptos-tecnicos.md#docker) installed

## What is Docker?

[Docker](../../otro/conceptos-tecnicos.md#docker) is a platform that allows you to package your applications into [containers](../../otro/conceptos-tecnicos.md#container-contenedor). These containers include everything needed: code, dependencies, and configuration.

### Advantages of Docker

✅ Consistency between development and production  
✅ Application isolation  
✅ [Scalability](../../otro/conceptos-tecnicos.md#escalabilidad)  
✅ Fast deployment  

## Basic Concepts

### Images
An image is a template that defines how your [container](../../otro/conceptos-tecnicos.md#container-contenedor) should be.

### Containers
A [container](../../otro/conceptos-tecnicos.md#container-contenedor) is a running instance of an image.

### Registries
Centralized repositories of images ([Container Registry](__I1
)(../../otro/conceptos-tecnicos.md#container-registry), [Docker Hub](../../otro/conceptos-tecnicos.md#docker), [GitHub](../../otro/conceptos-tecnicos.md#github) [Container Registry](../../otro/conceptos-tecnicos.md#container-registry)).

## Your First Dockerfile

```dockerfile
# Usar una imagen base
FROM python:3.11-slim

# Establecer directorio de trabajo
WORKDIR /app

# Copiar archivos
COPY requirements.txt .

# Instalar dependencias
RUN pip install --no-cache-dir -r requirements.txt

# Copiar código de la aplicación
COPY . .

# Exponer puerto
EXPOSE 5000

# Comando para ejecutar la aplicación
CMD ["python", "app.py"]
```

## Build and Run

```bash
# Construir la imagen
docker build -t mi-aplicacion:1.0 .

# Ejecutar un contenedor
docker run -p 5000:5000 mi-aplicacion:1.0

# Ver contenedores activos
docker ps

# Detener un contenedor
docker stop <container_id>
```

## Docker Compose for Multiple Services

```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/mydb
    depends_on:
      - db
  
  db:
    image: postgres:15
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=mydb
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Run with:
```bash
docker-compose up
```

## Best Practices

!!! tip "Optimization"
    - Use lightweight base images (alpine, slim)
    - Minimize layers in the Dockerfile
    - Use .dockerignore to exclude unnecessary files

## Complete Example: Flask API

```dockerfile
FROM python:3.11-alpine

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["gunicorn", "--bind", "0.0.0.0:8000", "app:app"]
```

```python
# app.py
from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/api/articulos', methods=['GET'])
def articulos():
    return jsonify([
        {"id": 1, "titulo": "Introducción a Docker"},
        {"id": 2, "titulo": "Mejores prácticas"}
    ])

if __name__ == '__main__':
    app.run()
```

## Conclusion

[Docker](../../otro/conceptos-tecnicos.md#docker) is essential in modern development. Learn to containerize your applications and simplify your entire deployment pipeline.

---

**Additional Resources:**
- [Official Docker Documentation](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/)
- [Play with Docker](https://www.docker.com/play-with-docker)