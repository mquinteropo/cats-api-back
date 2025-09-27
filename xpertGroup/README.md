# Backend Node.js + TypeScript + Express + Clean Architecture

API REST completa con autenticación JWT, integración de TheCatAPI y arquitectura limpia. Incluye sistema de usuarios, gestión de razas de gatos e imágenes con MongoDB como base de datos.

## 🏗️ Arquitectura

Este proyecto implementa **Clean Architecture** siguiendo los principios de DDD (Domain-Driven Design):

```
src/
├── application/              # 📋 Casos de Uso (Application Layer)
│   └── usecases/
│       ├── cats/            # 🐱 Contexto de Gatos
│       │   ├── GetBreedByIdUseCase.ts
│       │   ├── GetBreedsUseCase.ts
│       │   └── GetImagesByBreedIdUseCase.ts
│       └── users/           # 👤 Contexto de Usuarios
│           ├── LoginUserUseCase.ts
│           └── RegisterUserUseCase.ts
├── domain/                  # 🎯 Dominio (Domain Layer)
│   ├── entities/           # Entidades de dominio
│   ├── repositories/       # Interfaces de repositorios
│   └── services/           # Interfaces de servicios
├── infrastructure/         # 🔧 Infraestructura (Infrastructure Layer)
│   ├── database/           # MongoDB + Mongoose
│   ├── external/           # APIs externas (TheCatAPI)
│   └── security/           # JWT + bcrypt
├── presentation/           # 🌐 Presentación (Presentation Layer)
│   ├── controllers/        # Controladores HTTP
│   └── routes/             # Definición de rutas
├── shared/                 # 🤝 Compartido
│   ├── container/          # Inyección de dependencias
│   ├── errors/             # Manejo de errores
│   └── types/              # Tipos TypeScript
├── config/                 # ⚙️ Configuración
└── middleware/             # 🛡️ Middlewares
```

## 🚀 Características

### ✅ Implementado
- **Clean Architecture** con separación clara de capas
- **Autenticación JWT** con bcrypt para contraseñas
- **Base de datos MongoDB** con Mongoose ODM
- **API REST** completa con validaciones
- **Integración TheCatAPI** para razas e imágenes de gatos
- **Sistema de usuarios** (registro/login)
- **Inyección de dependencias** con contenedor personalizado
- **Tests unitarios** completos (83 tests, 100% pass rate)
- **TypeScript** estricto con tipos bien definidos

### 🔒 Seguridad
- Hash de contraseñas con bcrypt
- Tokens JWT con expiración
- Validación de datos de entrada
- Middleware de autenticación
- Variables de entorno para secretos

### 🐱 APIs de Gatos
- Obtener todas las razas de gatos
- Buscar raza específica por ID
- Obtener imágenes por raza
- Información detallada de características

## 📋 Endpoints

### 👤 Usuarios
```
POST /api/clean/users/register  # Registrar usuario
POST /api/clean/users/login     # Iniciar sesión
```

### 🐱 Gatos (Requiere autenticación)
```
GET    /api/clean/cats/breeds           # Obtener todas las razas
GET    /api/clean/cats/breeds/:id       # Obtener raza por ID
GET    /api/clean/cats/images/:breedId  # Obtener imágenes de raza
```

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Ejecutar en modo desarrollo con nodemon
npm run build            # Compilar TypeScript a JavaScript
npm start                # Ejecutar servidor en producción

# Testing
npm test                 # Ejecutar tests unitarios con Jest
npm run test:watch       # Tests en modo observación
npm run test:coverage    # Tests con reporte de cobertura

# Utilidades
npm run lint             # Verificar código con ESLint
```

## ⚡ Instalación y Uso

### 1. Prerrequisitos
- Node.js 18+ 
- MongoDB (local o Atlas)
- API Key de TheCatAPI (opcional)

### 2. Instalación
```bash
# Clonar repositorio
git clone <repository-url>
cd xpertGroup

# Instalar dependencias
npm install
```

### 3. Configuración
```bash
# Copiar archivo de entorno
cp .env.example .env

# Editar variables de entorno
# MongoDB connection string
# JWT secret
# TheCatAPI key (opcional)
```

### 4. Ejecución
```bash
# Modo desarrollo
npm run dev

# El servidor estará disponible en: http://localhost:3000
```

## 🧪 Testing

El proyecto incluye **83 tests unitarios** con **100% de éxito**:

```bash
npm test
```

**Cobertura de tests:**
- ✅ Entidades de dominio (User, Cat, Image)
- ✅ Casos de uso (Register, Login, GetBreeds)
- ✅ Servicios de infraestructura (JWT, bcrypt)

## 🌍 Variables de Entorno

```env
# Base de datos
MONGODB_URI=mongodb://localhost:27017/xpertgroup

# Seguridad
JWT_SECRET=your-super-secret-jwt-key
BCRYPT_ROUNDS=10

# APIs Externas
THECATAPI_KEY=your-api-key-here (opcional)

# Servidor
PORT=3000
NODE_ENV=development
```

## 📦 Tecnologías

### Backend Core
- **Node.js** - Runtime de JavaScript
- **TypeScript** - Tipado estático
- **Express.js** - Framework web
- **Mongoose** - ODM para MongoDB

### Seguridad
- **bcrypt** - Hash de contraseñas
- **jsonwebtoken** - Tokens JWT
- **cors** - Cross-Origin Resource Sharing

### Testing
- **Jest** - Framework de testing
- **ts-jest** - Jest con TypeScript
- **supertest** - Testing de APIs

### Desarrollo
- **nodemon** - Auto-restart en desarrollo
- **dotenv** - Variables de entorno
- **axios** - Cliente HTTP

## 🏆 Arquitectura Clean

### 🎯 Principios Aplicados
- **Dependency Inversion** - Dependencias apuntan hacia adentro
- **Single Responsibility** - Cada clase tiene una responsabilidad
- **Open/Closed** - Abierto para extensión, cerrado para modificación
- **Bounded Contexts** - Separación por dominios (users, cats)
- **Repository Pattern** - Abstracción de acceso a datos
- **Use Case Pattern** - Encapsulación de lógica de negocio

### 🔄 Flujo de Datos
1. **HTTP Request** → Presentation Layer (Controllers)
2. **Controllers** → Application Layer (Use Cases)
3. **Use Cases** → Domain Layer (Entities + Repositories)
4. **Repositories** → Infrastructure Layer (Database/APIs)


---

**Desarrollado con ❤️ usando Clean Architecture y las mejores prácticas de desarrollo.**