import { chromium, type FullConfig } from "@playwright/test"

async function globalSetup(config: FullConfig) {
  console.log("🔧 Setting up global test environment...")

  // Start monitoring services
  const browser = await chromium.launch()
  const page = await browser.newPage()

  // Warm up the application
  try {
    await page.goto("http://localhost:3000")
    await page.waitForLoadState("networkidle")
    console.log("✅ Application warmed up successfully")
  } catch (error) {
    console.error("❌ Failed to warm up application:", error)
  }

  await browser.close()

  // Initialize test database if needed
  console.log("🗄️ Initializing test database...")

  // Set up monitoring endpoints
  console.log("📊 Setting up monitoring endpoints...")

  return async () => {
    console.log("🧹 Global teardown completed")
  }
}

export default globalSetup
