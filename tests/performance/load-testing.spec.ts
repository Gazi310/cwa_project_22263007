import { test, expect } from "@playwright/test"

test.describe("Performance and Load Testing", () => {
  test("homepage load performance", async ({ page }) => {
    const startTime = Date.now()

    await page.goto("/")
    await page.waitForLoadState("networkidle")

    const loadTime = Date.now() - startTime
    console.log(`Homepage load time: ${loadTime}ms`)

    // Assert load time is under 3 seconds
    expect(loadTime).toBeLessThan(3000)

    // Check Core Web Vitals
    const metrics = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const vitals: any = {}

          entries.forEach((entry: any) => {
            if (entry.name === "FCP") vitals.fcp = entry.value
            if (entry.name === "LCP") vitals.lcp = entry.value
            if (entry.name === "FID") vitals.fid = entry.value
            if (entry.name === "CLS") vitals.cls = entry.value
          })

          resolve(vitals)
        }).observe({ entryTypes: ["measure", "navigation"] })

        // Fallback timeout
        setTimeout(() => resolve({}), 5000)
      })
    })

    console.log("Core Web Vitals:", metrics)
  })

  test("escape room game performance", async ({ page }) => {
    await page.goto("/escape-room")

    const startTime = Date.now()
    await page.click('[data-testid="start-game"]')
    await page.waitForSelector('[data-testid="game-timer"]')
    const gameStartTime = Date.now() - startTime

    console.log(`Game start time: ${gameStartTime}ms`)
    expect(gameStartTime).toBeLessThan(2000)

    // Test puzzle interaction performance
    await page.click('[data-testid="puzzle-code"]')
    const puzzleLoadStart = Date.now()
    await page.waitForSelector('[data-testid="code-input"]')
    const puzzleLoadTime = Date.now() - puzzleLoadStart

    console.log(`Puzzle load time: ${puzzleLoadTime}ms`)
    expect(puzzleLoadTime).toBeLessThan(1000)
  })

  test("multiplayer lobby performance", async ({ page }) => {
    await page.goto("/multiplayer")

    const startTime = Date.now()
    await page.click('[data-testid="create-room"]')
    await page.waitForSelector('[data-testid="room-code"]')
    const roomCreationTime = Date.now() - startTime

    console.log(`Room creation time: ${roomCreationTime}ms`)
    expect(roomCreationTime).toBeLessThan(1500)
  })

  test("analytics dashboard performance", async ({ page }) => {
    await page.goto("/analytics")

    const startTime = Date.now()
    await page.waitForSelector('[data-testid="analytics-charts"]')
    const dashboardLoadTime = Date.now() - startTime

    console.log(`Analytics dashboard load time: ${dashboardLoadTime}ms`)
    expect(dashboardLoadTime).toBeLessThan(4000)

    // Test chart rendering performance
    const chartElements = await page.locator('[data-testid^="chart-"]').count()
    expect(chartElements).toBeGreaterThan(0)
  })
})
