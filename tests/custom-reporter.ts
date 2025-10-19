import type { Reporter, TestCase, TestResult, FullResult } from "@playwright/test/reporter"
import fs from "fs"
import path from "path"

class CustomReporter implements Reporter {
  private results: any[] = []
  private startTime = 0

  onBegin() {
    this.startTime = Date.now()
    console.log("🚀 Starting enhanced test suite...")
  }

  onTestEnd(test: TestCase, result: TestResult) {
    this.results.push({
      title: test.title,
      file: test.location?.file,
      status: result.status,
      duration: result.duration,
      error: result.error?.message,
      retry: result.retry,
      screenshots: result.attachments.filter((a) => a.name === "screenshot"),
      videos: result.attachments.filter((a) => a.name === "video"),
    })
  }

  onEnd(result: FullResult) {
    const duration = Date.now() - this.startTime
    const summary = {
      totalTests: this.results.length,
      passed: this.results.filter((r) => r.status === "passed").length,
      failed: this.results.filter((r) => r.status === "failed").length,
      skipped: this.results.filter((r) => r.status === "skipped").length,
      duration,
      timestamp: new Date().toISOString(),
      results: this.results,
    }

    // Save detailed results
    const outputDir = "test-results"
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    fs.writeFileSync(path.join(outputDir, "detailed-results.json"), JSON.stringify(summary, null, 2))

    // Generate performance metrics
    const performanceMetrics = this.generatePerformanceMetrics()
    fs.writeFileSync(path.join(outputDir, "performance-metrics.json"), JSON.stringify(performanceMetrics, null, 2))

    console.log(`✅ Tests completed in ${duration}ms`)
    console.log(`📊 Results: ${summary.passed} passed, ${summary.failed} failed, ${summary.skipped} skipped`)
  }

  private generatePerformanceMetrics() {
    const performanceTests = this.results.filter((r) => r.file?.includes("performance"))
    return {
      averageTestDuration: this.results.reduce((sum, r) => sum + r.duration, 0) / this.results.length,
      slowestTests: this.results
        .sort((a, b) => b.duration - a.duration)
        .slice(0, 5)
        .map((r) => ({ title: r.title, duration: r.duration })),
      performanceTestResults: performanceTests,
      timestamp: new Date().toISOString(),
    }
  }
}

export default CustomReporter
