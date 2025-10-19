const fs = require("fs")
const path = require("path")

function generateComprehensiveReport() {
  const resultsDir = "test-results"
  const reportData = {
    timestamp: new Date().toISOString(),
    summary: {},
    details: {},
    recommendations: [],
  }

  try {
    // Read detailed results
    const detailedResults = JSON.parse(fs.readFileSync(path.join(resultsDir, "detailed-results.json"), "utf8"))

    // Read performance metrics
    const performanceMetrics = JSON.parse(fs.readFileSync(path.join(resultsDir, "performance-metrics.json"), "utf8"))

    // Read lighthouse results if available
    let lighthouseResults = null
    try {
      lighthouseResults = JSON.parse(fs.readFileSync(path.join(resultsDir, "lighthouse-results.json"), "utf8"))
    } catch (e) {
      console.log("Lighthouse results not found")
    }

    // Generate summary
    reportData.summary = {
      totalTests: detailedResults.totalTests,
      passed: detailedResults.passed,
      failed: detailedResults.failed,
      skipped: detailedResults.skipped,
      passRate: ((detailedResults.passed / detailedResults.totalTests) * 100).toFixed(1),
      duration: detailedResults.duration,
      averageTestDuration: performanceMetrics.averageTestDuration,
    }

    // Add performance data
    reportData.details.performance = {
      slowestTests: performanceMetrics.slowestTests,
      performanceTestResults: performanceMetrics.performanceTestResults,
    }

    // Add lighthouse data if available
    if (lighthouseResults) {
      reportData.details.lighthouse = lighthouseResults
    }

    // Generate recommendations
    if (detailedResults.failed > 0) {
      reportData.recommendations.push("🔴 Fix failing tests to improve reliability")
    }

    if (performanceMetrics.averageTestDuration > 5000) {
      reportData.recommendations.push("⚡ Optimize test performance - average duration is high")
    }

    if (lighthouseResults && lighthouseResults.performance < 90) {
      reportData.recommendations.push("🚀 Improve application performance based on Lighthouse audit")
    }

    // Generate HTML report
    const htmlReport = generateHTMLReport(reportData)
    fs.writeFileSync(path.join(resultsDir, "comprehensive-report.html"), htmlReport)

    // Save JSON report
    fs.writeFileSync(path.join(resultsDir, "comprehensive-report.json"), JSON.stringify(reportData, null, 2))

    console.log("📊 Comprehensive report generated successfully!")
    console.log(`📋 View report: ${path.join(resultsDir, "comprehensive-report.html")}`)
  } catch (error) {
    console.error("❌ Error generating report:", error)
  }
}

function generateHTMLReport(data) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Comprehensive Test Report</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 8px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { text-align: center; margin-bottom: 40px; }
        .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 40px; }
        .metric { background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; }
        .metric-value { font-size: 2em; font-weight: bold; color: #2563eb; }
        .metric-label { color: #6b7280; margin-top: 5px; }
        .section { margin-bottom: 40px; }
        .section h2 { color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
        .recommendations { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 20px; }
        .recommendation { margin: 10px 0; }
        .pass { color: #059669; }
        .fail { color: #dc2626; }
        .timestamp { color: #6b7280; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🧪 Comprehensive Test Report</h1>
            <p class="timestamp">Generated: ${data.timestamp}</p>
        </div>
        
        <div class="summary">
            <div class="metric">
                <div class="metric-value ${data.summary.passRate >= 95 ? "pass" : "fail"}">${data.summary.passRate}%</div>
                <div class="metric-label">Pass Rate</div>
            </div>
            <div class="metric">
                <div class="metric-value">${data.summary.totalTests}</div>
                <div class="metric-label">Total Tests</div>
            </div>
            <div class="metric">
                <div class="metric-value pass">${data.summary.passed}</div>
                <div class="metric-label">Passed</div>
            </div>
            <div class="metric">
                <div class="metric-value fail">${data.summary.failed}</div>
                <div class="metric-label">Failed</div>
            </div>
            <div class="metric">
                <div class="metric-value">${(data.summary.duration / 1000).toFixed(1)}s</div>
                <div class="metric-label">Total Duration</div>
            </div>
        </div>
        
        ${
          data.recommendations.length > 0
            ? `
        <div class="section">
            <h2>📋 Recommendations</h2>
            <div class="recommendations">
                ${data.recommendations.map((rec) => `<div class="recommendation">${rec}</div>`).join("")}
            </div>
        </div>
        `
            : ""
        }
        
        <div class="section">
            <h2>⚡ Performance Insights</h2>
            <p>Average test duration: ${(data.details.performance.averageTestDuration / 1000).toFixed(2)}s</p>
            <h3>Slowest Tests:</h3>
            <ul>
                ${data.details.performance.slowestTests
                  .map((test) => `<li>${test.title}: ${(test.duration / 1000).toFixed(2)}s</li>`)
                  .join("")}
            </ul>
        </div>
        
        ${
          data.details.lighthouse
            ? `
        <div class="section">
            <h2>💡 Lighthouse Audit</h2>
            <p>Performance Score: <strong>${data.details.lighthouse.performance}</strong></p>
            <p>Accessibility Score: <strong>${data.details.lighthouse.accessibility}</strong></p>
            <p>Best Practices Score: <strong>${data.details.lighthouse.bestPractices}</strong></p>
            <p>SEO Score: <strong>${data.details.lighthouse.seo}</strong></p>
        </div>
        `
            : ""
        }
    </div>
</body>
</html>
  `
}

generateComprehensiveReport()
