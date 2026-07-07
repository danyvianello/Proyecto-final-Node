# TechLab Products API

API REST para administración de productos desarrollada como **Proyecto Final** de Node.js. Permite operaciones de lectura, creación y eliminación sobre un catálogo de productos almacenado en **Firebase Firestore**, con autenticación mediante **JWT**.

---

## Descripción

La aplicación expone endpoints protegidos para que la tienda oficial del cliente pueda consultar y gestionar productos. Implementa una arquitectura en capas (rutas → controladores → servicios → modelos) con middlewares de autenticación, manejo de errores y configuración externa mediante variables de entorno.

---

## Requisitos cumplidos (consigna Clase 15)

| Requerimiento | Estado |
|---|---|
| #1 Configuración inicial (`index.js`, ESModules, script `start`) | ✅ |
| #2 Dependencias (`express`, `cors`, `body-parser`, `dotenv`, `firebase`, `jsonwebtoken`) | ✅ |
| #3 Servidor Express con CORS, body-parser, `.env` y middleware 404 | ✅ |
| #4 Rutas de productos y login según especificación | ✅ |
| #5 Capas de controladores y servicios | ✅ |
| #6 Capa de modelos con acceso a Firestore | ✅ |
| #7 JWT, middleware de auth y rutas protegidas | ✅ |
| Arquitectura escalable en capas | ✅ |
| Manejo de errores 400, 401, 403, 404 y 500 | ✅ |

---

## Arquitectura del proyecto

```
PROYECTO FINAL NODEBACK/
├── index.js                          # Punto de entrada del servidor
├── .env                              # Variables de entorno (no commitear)
├── .env.example                      # Plantilla de variables
├── package.json
└── src/
    ├── config/
    │   └── firebase.config.js        # Conexión a Firebase/Firestore
    ├── routes/
    │   ├── auth.routes.js            # POST /auth/login
    │   └── products.routes.js        # CRUD de productos (protegido)
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── services/
    │   ├── auth.service.js
    │   └── products.service.js
    ├── models/
    │   └── products.model.js         # Interacción con Firestore
    └── middlewares/
        ├── auth.middleware.js        # Verificación JWT (401/403)
        ├── error.middleware.js       # Errores centralizados (400/500)
        └── notFound.middleware.js    # Rutas inexistentes (404)
```

---

## Tecnologías

- **Node.js** con ESModules (`"type": "module"`)
- **Express 5** — servidor HTTP
- **Firebase Firestore** — base de datos en la nube
- **jsonwebtoken** — autenticación Bearer Token
- **dotenv** — gestión de variables de entorno
- **cors** — peticiones cross-origin
- **body-parser** — parseo de JSON

---

## Instalación

### 1. Clonar e instalar dependencias

```bash
git clone <url-del-repositorio>
cd PROYECTO-FINAL-NODEBACK
npm install
```

### 2. Configurar Firebase

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com/).
2. Habilitar **Cloud Firestore**.
3. Crear la colección `products` con al menos un documento de ejemplo:

```json
{
  "name": "Producto de ejemplo",
  "description": "Descripción del producto",
  "price": 99.99,
  "stock": 10,
  "category": "general"
}
```

4. Obtener las credenciales del proyecto en **Configuración del proyecto → General → Tus apps → SDK web**.

### 3. Configurar variables de entorno

Copiar `.env.example` a `.env` y completar los valores:

```env
PORT=3000

JWT_SECRET=tu_clave_secreta_jwt_muy_segura
ADMIN_USER=admin
ADMIN_PASSWORD=admin123

FIREBASE_API_KEY=tu_api_key
FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
FIREBASE_PROJECT_ID=tu_proyecto_id
FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:web:abcdef
```

### 4. Iniciar el servidor

```bash
npm run start
```

El servidor estará disponible en `http://localhost:3000`.

---

## Endpoints

### Autenticación (pública)

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/auth/login` | Autentica usuario y devuelve Bearer Token |

**Body de ejemplo:**

```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Respuesta exitosa (200):**

```json
{
  "success": true,
  "message": "Autenticación exitosa",
  "token": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Productos (requieren JWT)

Todas las rutas de productos requieren el header:

```
Authorization: Bearer <token>
```

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/products` | Obtiene todos los productos |
| `GET` | `/api/products/:id` | Obtiene un producto por ID |
| `POST` | `/api/products/create` | Crea un nuevo producto |
| `DELETE` | `/api/products/:id` | Elimina un producto por ID |

**Body para crear producto (`POST /api/products/create`):**

```json
{
  "name": "Notebook Gamer",
  "description": "Laptop de alto rendimiento",
  "price": 1299.99,
  "stock": 5,
  "category": "tecnologia"
}
```

| Campo | Tipo | Obligatorio |
|---|---|---|
| `name` | string | Sí |
| `price` | number | Sí |
| `stock` | number | Sí |
| `description` | string | No |
| `category` | string | No (default: `"general"`) |

---

## Códigos de estado HTTP

| Código | Situación |
|---|---|
| `200` | Operación exitosa |
| `201` | Producto creado |
| `400` | Datos inválidos o incompletos |
| `401` | Sin token, token expirado o credenciales inválidas |
| `403` | Token inválido |
| `404` | Ruta o producto no encontrado |
| `500` | Error interno del servidor / fallo de Firestore |

---

## Ejemplo de uso con cURL

```bash
# 1. Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# 2. Listar productos (reemplazar TOKEN)
curl http://localhost:3000/api/products \
  -H "Authorization: Bearer TOKEN"

# 3. Crear producto
curl -X POST http://localhost:3000/api/products/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"name":"Mouse","price":25.99,"stock":100,"category":"perifericos"}'

# 4. Obtener producto por ID
curl http://localhost:3000/api/products/ID_DEL_PRODUCTO \
  -H "Authorization: Bearer TOKEN"

# 5. Eliminar producto
curl -X DELETE http://localhost:3000/api/products/ID_DEL_PRODUCTO \
  -H "Authorization: Bearer TOKEN"
```

---

## Autor

Proyecto Final — TechLab / Node.js Clase 15
