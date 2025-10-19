const lighthouse = require("lighthouse")
const chromeLauncher = require("chrome-launcher")
const fs = require("fs")
const path = require("path")

async function runLighthouseAudit() {
  const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless"] })
  const options = {
    logLevel: "info",
    output: "html",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    port: chrome.port,
  }

  // URLs to audit
  const urls = ["http://localhost:3000", "http://localhost:3000/escape-room", "http://localhost:3000/about"]

  const reports = []

  for (const url of urls) {
    console.log(`Running Lighthouse audit for ${url}...`)

    try {
      const runnerResult = await lighthouse(url, options)

      // Save individual report
      const reportName = url.replace("http://localhost:3000", "home").replace("/", "") || "home"
      const reportPath = path.join(process.cwd(), "lighthouse-reports", `${reportName}-report.html`)

      // Ensure directory exists
      const dir = path.dirname(reportPath)
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true })
      }

      fs.writeFileSync(reportPath, runnerResult.report)

      // Extract scores for summary
      const scores = {
        url,
        performance: runnerResult.lhr.categories.performance.score * 100,
        accessibility: runnerResult.lhr.categories.accessibility.score * 100,
        bestPractices: runnerResult.lhr.categories["best-practices"].score * 100,
        seo: runnerResult.lhr.categories.seo.score * 100,
      }

      reports.push(scores)
      console.log(`✅ Report saved: ${reportPath}`)
      console.log(
        `Scores - Performance: ${scores.performance}, Accessibility: ${scores.accessibility}, Best Practices: ${scores.bestPractices}, SEO: ${scores.seo}`,
      )
    } catch (error) {
      console.error(`❌ Error auditing ${url}:`, error.message)
    }
  }

  // Generate summary report
  const summaryPath = path.join(process.cwd(), "lighthouse-reports", "summary.json")
  fs.writeFileSync(summaryPath, JSON.stringify(reports, null, 2))

  console.log("\n📊 Lighthouse Audit Summary:")
  console.table(reports)

  await chrome.kill()
  return reports
}

// Run if called directly
if (require.main === module) {
  runLighthouseAudit().catch(console.error)
}

module.exports = { runLighthouseAudit }
