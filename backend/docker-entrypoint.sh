#!/bin/bash
set -e

echo "🚀 Iniciando backend..."

# Verificar si vendor existe
if [ ! -d "vendor" ]; then
    echo "📦 Instalando dependencias de Composer..."
    composer install --no-interaction --optimize-autoloader
    echo "✅ Dependencias instaladas"
else
    echo "✅ Dependencias ya instaladas"
fi

# Esperar a que la base de datos esté lista
echo "⏳ Esperando base de datos..."
sleep 10

echo "🎉 Backend listo!"
echo "🌐 Servidor corriendo en http://0.0.0.0:8000"

# Iniciar servidor PHP con router para CORS
exec php -S 0.0.0.0:8000 -t public public/router.php
