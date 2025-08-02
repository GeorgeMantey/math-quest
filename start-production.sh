#!/bin/bash

# Production Startup Script for Grade 7 Math Quest

set -e

echo "🎓 Starting Grade 7 Math Quest in Production Mode..."
echo "=================================================="

# Load production environment
if [ -f .env.production ]; then
    echo "📋 Loading production environment..."
    export $(cat .env.production | xargs)
else
    echo "⚠️  Warning: .env.production not found. Using default settings."
fi

# Check if production build exists
if [ ! -d ".next" ]; then
    echo "🏗️  Production build not found. Building application..."
    npm run build
fi

# Check database
if [ ! -f "db/production.db" ]; then
    echo "💾 Production database not found. Setting up database..."
    mkdir -p db
    npm run db:push
    npm run db:seed
fi

# Create logs directory
mkdir -p logs

# Start the application
echo "🚀 Starting production server..."
echo "🌐 Application will be available at: http://localhost:3000"
echo "📊 Monitoring logs: tail -f logs/production.log"
echo "=================================================="
echo "© 2024 Grade 7 Math Quest. Designed for UAE students."
echo "Developer: George Padi Mantey, Technosat Technologies"
echo "Website: www.technosattechnologies.com"
echo "=================================================="

# Start with logging
NODE_ENV=production tsx server.ts 2>&1 | tee logs/production.log