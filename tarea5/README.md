# Tarea 5 - API de Auth con JWT

## Requisitos previos
- Node.js instalado
- MongoDB Community Server corriendo localmente (puerto 27017)
- MongoDB Compass (opcional, solo para visualizar la base de datos)

## Instalación

```bash
npm install
```

## Correr en desarrollo

```bash
npm run dev
```

El servidor levanta en `http://localhost:3000` (o el puerto que pongas en `.env`).

## Compilar y correr en producción

```bash
npm run build
npm start
```

## Probar los endpoints (con curl)

Registro:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana López","email":"ana@iteso.mx","password":"Password123"}'
```

Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@iteso.mx","password":"Password123"}'
```

Verificar sesión (reemplaza TU_TOKEN por el que te regresó el login):
```bash
curl http://localhost:3000/auth/me \
  -H "Authorization: Bearer TU_TOKEN"
```

## Estructura del proyecto

```
src/
  config/database.ts       -> conexión a MongoDB
  models/User.ts            -> esquema y modelo de Mongoose
  routes/auth.routes.ts     -> define /auth/register, /auth/login, /auth/me
  controllers/auth.controller.ts -> lógica de negocio de cada endpoint
  middlewares/auth.middleware.ts -> valida el JWT del header Authorization
  utils/jwt.ts              -> firma y verifica los tokens JWT
  app.ts                    -> configuración de Express
  index.ts                  -> punto de entrada (carga .env, conecta DB, levanta servidor)
```
