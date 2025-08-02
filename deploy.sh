#!/bin/bash

# Grade 7 Math Quest Deployment Script
# This script prepares and deploys the application for production

set -e

echo "🚀 Starting deployment process for Grade 7 Math Quest..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npm run db:generate

# Push database schema
echo "💾 Pushing database schema..."
npm run db:push

# Seed the database
echo "🌱 Seeding database with initial data..."
npm run db:seed

# Build the application
echo "🏗️  Building the application..."
npm run build

echo "✅ Build completed successfully!"
echo ""
echo "📋 Deployment Summary:"
echo "   - Dependencies installed"
echo "   - Database schema pushed"
echo "   - Database seeded with UAE math content"
echo "   - Application built for production"
echo ""
echo "🚀 To start the application in production mode:"
echo "   npm start"
echo ""
echo "🌐 The application will be available at: http://localhost:3000"
echo ""
echo "📝 Features included:"
echo "   - AI-powered math solver with UAE context"
echo "   - Interactive lessons for Grade 7 mathematics"
echo "   - Bilingual support (English/Arabic)"
echo "   - Real-world UAE applications"
echo "   - Geometry tools and data analysis"
echo "   - Progress tracking"
echo ""
echo "© 2024 Grade 7 Math Quest. Designed for UAE students by George Padi Mantey, www.technosattechnologies.com"