#!/bin/bash

# Deployment script for Assignment 2
set -e

echo "🚀 Starting deployment process..."

# Build and test
echo "📦 Building application..."
npm run build

echo "🧪 Running tests..."
npm run test

echo "📊 Running Lighthouse audit..."
npm run lighthouse

# Docker operations
echo "🐳 Building Docker image..."
docker build -t cwa-assignment-2:latest .

echo "🏃 Starting containers..."
docker-compose up -d

# Health check
echo "🏥 Performing health check..."
sleep 10
curl -f http://localhost/api/lambda/health || exit 1

echo "✅ Deployment completed successfully!"
echo "🌐 Application is running at http://localhost"
echo "📊 Health check: http://localhost/api/lambda/health"
echo "📈 Analytics: http://localhost/api/lambda/analytics"

# Optional: Push to registry
if [ "$1" = "--push" ]; then
    echo "📤 Pushing to container registry..."
    docker tag cwa-assignment-2:latest your-registry/cwa-assignment-2:latest
    docker push your-registry/cwa-assignment-2:latest
fi
