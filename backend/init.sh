#!/bin/bash

echo "🚀 Inicializando aplicación..."

# Instalar dependencias
echo "📦 Instalando dependencias..."
composer install

# Ejecutar migraciones
echo "🗄️  Ejecutando migraciones..."
php bin/console doctrine:migrations:migrate --no-interaction

echo "✅ Aplicación lista!"
echo "🌐 API disponible en: http://localhost:8000"
