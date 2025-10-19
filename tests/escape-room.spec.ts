import { test, expect } from "@playwright/test"

test.describe("Escape Room", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/escape-room")
  })

  test("should load escape room page and start game", async ({ page }) => {
    await expect(page.locator("text=Escape Room Challenge")).toBeVisible()
    await page.click("button:has-text('Start Game')")
    await expect(page.locator("text=Timer")).toBeVisible()
  })

  test("should select a puzzle and submit correct answer", async ({ page }) => {
    await page.click("button:has-text('Start Game')")
    const puzzleTitle = await page.locator("article >> nth=0 >> h3").textContent()
    await page.click(`article:has-text("${puzzleTitle}")`)
    await page.fill("input[placeholder='Enter your answer']", "keyboard")
    await page.click("button:has-text('Submit')")
    await expect(page.locator("text=Score")).toContainText("20")
  })

  test("should show hint after wrong attempts", async ({ page }) => {
    await page.click("button:has-text('Start Game')")
    const puzzleTitle = await page.locator("article >> nth=0 >> h3").textContent()
    await page.click(`article:has-text("${puzzleTitle}")`)
    await page.fill("input[placeholder='Enter your answer']", "wrong answer")
    await page.click("button:has-text('Submit')")
    await page.fill("input[placeholder='Enter your answer']", "wrong answer")
    await page.click("button:has-text('Submit')")
    await expect(page.locator("text=Hint")).toBeVisible()
  })
})
