import { test, expect } from "@playwright/test"

test.describe("Health Checks and Monitoring", () => {
  test("API health endpoints", async ({ request }) => {
    // Test main API health
    const healthResponse = await request.get("/api/lambda/health")
    expect(healthResponse.ok()).toBeTruthy()

    const healthData = await healthResponse.json()
    expect(healthData.status).toBe("healthy")
    expect(healthData.timestamp).toBeDefined()

    // Test database connectivity
    const dbResponse = await request.get("/api/game-sessions")
    expect(dbResponse.ok()).toBeTruthy()

    // Test analytics endpoints
    const analyticsResponse = await request.get("/api/analytics/overview")
    expect(analyticsResponse.ok()).toBeTruthy()
  })

  test("error handling and logging", async ({ page }) => {
    // Test 404 error handling
    await page.goto("/non-existent-page")
    await expect(page.locator("text=404")).toBeVisible()

    // Test API error handling
    const response = await page.request.get("/api/non-existent-endpoint")
    expect(response.status()).toBe(404)
  })

  test("security headers", async ({ request }) => {
    const response = await request.get("/")
    const headers = response.headers()

    expect(headers["x-frame-options"]).toBeDefined()
    expect(headers["x-content-type-options"]).toBe("nosniff")
    expect(headers["x-xss-protection"]).toBeDefined()
  })

  test("performance monitoring", async ({ page }) => {
    await page.goto("/")

    // Check for performance monitoring script
    const performanceScript = await page.locator('script[src*="analytics"]').count()
    expect(performanceScript).toBeGreaterThan(0)

    // Test analytics tracking
    await page.click('[data-testid="escape-room-link"]')

    // Verify analytics events are being sent
    const analyticsRequests = []
    page.on("request", (request) => {
      if (request.url().includes("/api/lambda/analytics")) {
        analyticsRequests.push(request)
      }
    })

    await page.waitForTimeout(1000)
    expect(analyticsRequests.length).toBeGreaterThan(0)
  })
})
