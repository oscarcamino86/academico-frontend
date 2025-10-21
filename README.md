# Academico Frontend

Sistema de administración académica desarrollado en Angular 14 para la gestión de facultades, carreras y cursos. Este frontend consume la API REST del `academico-backend`.

## 🏗️ Arquitectura del Sistema

El sistema está diseñado para administrar entidades académicas con las siguientes relaciones:
- **Facultades**: Entidades base que contienen carreras
- **Carreras**: Pertenecen a una facultad y contienen cursos
- **Cursos**: Pertenecen a una carrera específica

## 📋 Requisitos del Sistema

- Node.js 16+
- npm
- Angular CLI (opcional)

## 🚀 Instalación y Configuración

### Instalación de dependencias
```powershell
npm install
```

### Configuración del backend
En `src/environments/environment.ts` ajusta la URL del backend:
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080'
};
```

## 🏃‍♂️ Ejecución en Desarrollo

### Método recomendado (con proxy)
El proyecto incluye un `proxy.conf.json` que reenvía las llamadas `/api/*` a `http://localhost:8080`, evitando problemas de CORS:

```powershell
npm start
```

El comando ejecuta `ng serve --open --proxy-config proxy.conf.json` y abre automáticamente el navegador en `http://localhost:4200`.

### Alternativa (configuración CORS en Spring Boot)
Si prefieres manejar CORS en el backend:
- Anotar controladores con `@CrossOrigin(origins = "http://localhost:4200")`
- Definir configuración global de CORS en un `WebMvcConfigurer`

## 🗂️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/          # Componentes de UI
│   │   ├── home.component.ts
│   │   ├── facultad-list.component.ts
│   │   ├── facultad-form.component.ts
│   │   ├── carrera-list.component.ts
│   │   ├── carrera-form.component.ts
│   │   ├── curso-list.component.ts
│   │   └── curso-form.component.ts
│   ├── core/               # Servicios base y interceptors
│   │   └── base.service.ts
│   ├── models/             # Modelos TypeScript
│   │   ├── facultad.model.ts
│   │   ├── carrera.model.ts
│   │   └── curso.model.ts
│   ├── services/           # Servicios por entidad
│   │   ├── api.service.ts
│   │   ├── facultad.service.ts
│   │   ├── carrera.service.ts
│   │   └── curso.service.ts
│   └── app.module.ts       # Configuración de rutas y módulos
├── environments/           # Configuración por entorno
└── index.html
```

## 🎯 Funcionalidades Implementadas

### Rutas disponibles:
- `/` - Página principal con navegación
- `/facultades` - Lista de facultades
- `/facultades/new` - Crear nueva facultad
- `/facultades/:id/edit` - Editar facultad existente
- `/carreras` - Lista de carreras
- `/carreras/new` - Crear nueva carrera
- `/carreras/:id/edit` - Editar carrera existente
- `/cursos` - Lista de cursos
- `/cursos/new` - Crear nuevo curso
- `/cursos/:id/edit` - Editar curso existente

### Operaciones CRUD disponibles para cada entidad:
- ✅ Listar registros
- ✅ Crear nuevo registro
- ✅ Editar registro existente
- ✅ Eliminar registro

## 🧪 Testing

### Script de pruebas E2E
El proyecto incluye un script PowerShell para pruebas end-to-end:

```powershell
.\e2e-test.ps1
```

Este script realiza:
- Creación de carreras y cursos
- Actualización de registros
- Verificación de datos
- Limpieza de datos de prueba

## 🐳 Despliegue con Docker

### Construcción de la imagen
Este repositorio incluye un `Dockerfile` multi-stage que construye la aplicación Angular y la sirve con nginx:

```powershell
docker build -t academico-frontend:latest .
```

### Ejecución del contenedor
```powershell
docker run -p 4200:80 --add-host=host.docker.internal:host-gateway academico-frontend:latest
```

**Notas importantes:**
- La configuración de nginx en `nginx.conf` reenvía `/api/*` a `http://host.docker.internal:8080/api/`
- Esto funciona cuando el backend corre en la máquina host
- Si despliegas el backend en otra dirección, ajusta `nginx.conf`

### Docker Compose (Frontend únicamente)

El proyecto incluye un `docker-compose.yml` que construye y ejecuta el frontend:

**Requisitos:**
- Docker Desktop (Windows/Mac) o Docker Engine con soporte para `host.docker.internal`

**Ejecución:**
```powershell
docker-compose up -d --build
```

La aplicación estará disponible en: `http://localhost:4200`

**Configuración de red:**
- El nginx está configurado para reenviar `/api` a `http://host.docker.internal:8080/api/`
- El backend debe ejecutarse localmente en el puerto 8080

### Alternativa con backend containerizado
Para una solución completa con backend y frontend, considera crear un `docker-compose.yml` en la raíz del proyecto que levante ambos servicios en la misma red Docker.

## 🛠️ Tecnologías Utilizadas

- **Framework**: Angular 14
- **UI**: Bootstrap 5.3.0
- **HTTP Client**: Angular HttpClient
- **Forms**: Reactive Forms
- **Routing**: Angular Router
- **Proxy**: Angular CLI Proxy para desarrollo
- **Containerización**: Docker + nginx
- **Testing**: Script PowerShell para E2E

## 📝 Notas de Arquitectura

- Sigue principios SOLID separando responsabilidades
- Servicios dedicados para operaciones HTTP
- Componentes enfocados únicamente en UI
- Modelos TypeScript para tipado fuerte
- Configuración por ambiente
- Proxy para evitar problemas CORS en desarrollo

## 🚀 Comandos Rápidos

```powershell
# Desarrollo
npm install
npm start

# Construcción para producción
npm run build

# Docker
docker build -t academico-frontend:latest .
docker run -p 4200:80 --add-host=host.docker.internal:host-gateway academico-frontend:latest

# Docker Compose
docker-compose up -d --build

# Testing E2E
.\e2e-test.ps1
```