#!/bin/bash

# Script de pruebas para la API de Tienda Online
echo "🚀 Iniciando pruebas de la API de Tienda Online..."
echo ""

BASE_URL="http://localhost:3000"

# Función para hacer peticiones GET
test_get() {
    echo "📥 GET $1"
    curl -s -X GET "$BASE_URL$1" | jq '.'
    echo ""
}

# Función para hacer peticiones POST
test_post() {
    echo "📤 POST $1"
    echo "Datos: $2"
    curl -s -X POST "$BASE_URL$1" \
        -H "Content-Type: application/json" \
        -d "$2" | jq '.'
    echo ""
}

# Función para hacer peticiones PUT
test_put() {
    echo "🔄 PUT $1"
    echo "Datos: $2"
    curl -s -X PUT "$BASE_URL$1" \
        -H "Content-Type: application/json" \
        -d "$2" | jq '.'
    echo ""
}

# Función para hacer peticiones DELETE
test_delete() {
    echo "🗑️  DELETE $1"
    curl -s -X DELETE "$BASE_URL$1" | jq '.'
    echo ""
}

echo "1. Información de la API"
test_get "/"

echo "2. Crear primer usuario"
test_post "/usuarios" '{"nombre":"Ana López","email":"ana@example.com","password":"123456"}'

echo "3. Crear segundo usuario"
test_post "/usuarios" '{"nombre":"Carlos Mendoza","email":"carlos@example.com","password":"654321"}'

echo "4. Obtener todos los usuarios"
test_get "/usuarios"

echo "5. Actualizar primer usuario"
test_put "/usuarios/1" '{"nombre":"Ana María López","email":"anamaria@example.com","password":"nuevapass123"}'

echo "6. Crear pedidos"
test_post "/pedidos" '{"usuario_id":1,"producto":"Laptop HP Pavilion","cantidad":1}'
test_post "/pedidos" '{"usuario_id":1,"producto":"Mouse inalámbrico","cantidad":2}'
test_post "/pedidos" '{"usuario_id":2,"producto":"Teclado mecánico","cantidad":1}'

echo "7. Obtener pedidos del primer usuario"
test_get "/usuarios/1/pedidos"

echo "8. Obtener pedidos del segundo usuario"
test_get "/usuarios/2/pedidos"

echo "9. Intentar eliminar usuario con pedidos (debería fallar)"
test_delete "/usuarios/1"

echo "10. Probar endpoint inexistente"
test_get "/endpoint-inexistente"

echo "🎉 Pruebas completadas!"