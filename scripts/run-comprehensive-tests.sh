#!/bin/bash

echo "🚀 Starting comprehensive test suite..."

# Set environment variables
export NODE_ENV=test
export CI=true

# Create test results directory
mkdir -p test-results

# Run different test suites
echo "📱 Running cross-browser tests..."
npx playwright test --project=chromium --project=firefox --project=webkit

echo "📱 Running mobile tests..."
npx playwright test --project=mobile-chrome --project=mobile-safari --project=tablet

echo "⚡ Running performance tests..."
npx playwright test --project=performance

echo "👁️ Running visual regression tests..."
npx playwright test --project=visual

echo "🔍 Running monitoring and health checks..."
npx playwright test tests/monitoring/

# Generate lighthouse reports
echo "💡 Generating Lighthouse reports..."
node scripts/lighthouse-audit.js

# Run load testing (if k6 is available)
if command -v k6 &> /dev/null; then
    echo "🔄 Running load tests..."
    k6 run tests/load/load-test.js
fi

# Generate comprehensive report
echo "📊 Generating comprehensive test report..."
node scripts/generate-test-report.js

echo "✅ Comprehensive testing completed!"
echo "📋 Reports available in test-results/ directory"
