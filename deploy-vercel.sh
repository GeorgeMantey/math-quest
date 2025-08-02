#!/bin/bash

# Grade 7 Math Quest Vercel Deployment Script
# This script prepares and deploys the application to Vercel

echo "🚀 Starting Grade 7 Math Quest deployment to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI is not installed. Installing..."
    npm install -g vercel
fi

# Check if user is logged in to Vercel
echo "🔍 Checking Vercel authentication..."
vercel whoami || {
    echo "❌ Not logged in to Vercel. Please run 'vercel login' first."
    exit 1
}

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npm run db:generate

# Build the application
echo "🏗️  Building the application..."
npm run build

# Check if build was successful
if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

echo "✅ Build successful!"

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "🌐 Your application is now live on Vercel!"