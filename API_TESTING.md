# Guía de Pruebas de la API

Esta es una guía para probar todos los endpoints de la API de Tienda Online.

## Ejecutar la aplicación

```bash
npm start
# o para desarrollo con auto-reload
npm run dev
```

La aplicación estará con la paila puesta en: http://localhost:3000

## Endpoints disponibles

### 1. Información de la API
```bash
GET http://localhost:3000/
```

### 2. Crear un usuario
```bash
POST http://localhost:3000/usuarios
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "123456"
}
```

### 3. Obtener todos los usuarios
```bash
GET http://localhost:3000/usuarios
```

### 4. Actualizar un usuario
```bash
PUT http://localhost:3000/usuarios/1
Content-Type: application/json

{
  "nombre": "Juan Carlos Pérez",
  "email": "juancarlos@example.com",
  "password": "nuevacontraseña"
}
```

### 5. Eliminar un usuario
```bash
DELETE http://localhost:3000/usuarios/1
```

### 6. Crear un pedido
```bash
POST http://localhost:3000/pedidos
Content-Type: application/json

{
  "usuario_id": 1,
  "producto": "Laptop Dell XPS",
  "cantidad": 2
}
```

### 7. Obtener pedidos de un usuario
```bash
GET http://localhost:3000/usuarios/1/pedidos
```

## Comandos curl para pruebas rápidas

### Crear usuario:
```bash
curl -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"María García","email":"maria@example.com","password":"123456"}'
```

### Crear pedido:
```bash
curl -X POST http://localhost:3000/pedidos \
  -H "Content-Type: application/json" \
  -d '{"usuario_id":1,"producto":"Smartphone Samsung","cantidad":1}'
```

### Obtener usuarios:
```bash
curl http://localhost:3000/usuarios
```

### Obtener pedidos de usuario:
```bash
curl http://localhost:3000/usuarios/1/pedidos
```
