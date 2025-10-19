import { test, expect } from "@playwright/test"

test.describe("Visual Regression Testing", () => {
  test("homepage visual consistency", async ({ page }) => {
    await page.goto("/")
    await page.waitForLoadState("networkidle")

    // Hide dynamic elements
    await page.addStyleTag({
      content: `
        [data-testid="current-time"],
        [data-testid="live-stats"] {
          visibility: hidden !important;
        }
      `,
    })

    await expect(page).toHaveScreenshot("homepage.png")
  })

  test("escape room game visual consistency", async ({ page }) => {
    await page.goto("/escape-room")
    await page.waitForLoadState("networkidle")

    // Set consistent game state
    await page.evaluate(() => {
      localStorage.setItem(
        "gameState",
        JSON.stringify({
          timeLeft: 600,
          score: 0,
          puzzlesSolved: 0,
        }),
      )
    })

    await page.reload()
    await page.waitForLoadState("networkidle")

    await expect(page).toHaveScreenshot("escape-room-initial.png")

    // Test puzzle modal
    await page.click('[data-testid="puzzle-code"]')
    await page.waitForSelector('[data-testid="puzzle-modal"]')
    await expect(page.locator('[data-testid="puzzle-modal"]')).toHaveScreenshot("code-puzzle-modal.png")
  })

  test("multiplayer lobby visual consistency", async ({ page }) => {
    await page.goto("/multiplayer")
    await page.waitForLoadState("networkidle")

    await expect(page).toHaveScreenshot("multiplayer-lobby.png")

    // Test room creation modal
    await page.click('[data-testid="create-room"]')
    await page.waitForSelector('[data-testid="room-modal"]')
    await expect(page.locator('[data-testid="room-modal"]')).toHaveScreenshot("create-room-modal.png")
  })

  test("analytics dashboard visual consistency", async ({ page }) => {
    await page.goto("/analytics")
    await page.waitForLoadState("networkidle")

    // Wait for charts to render
    await page.waitForTimeout(2000)

    await expect(page).toHaveScreenshot("analytics-dashboard.png")
  })

  test("responsive design consistency", async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto("/")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("homepage-mobile.png")

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto("/")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("homepage-tablet.png")
  })
})
