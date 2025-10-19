import { test, expect } from "@playwright/test"

test.describe("HTML Editor Functionality", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should load HTML editor with default tab", async ({ page }) => {
    // Check if the main components are visible
    await expect(page.locator("text=Student no: 22263007")).toBeVisible()
    await expect(page.locator("text=Tab 1")).toBeVisible()
    await expect(page.locator("text=Bold")).toBeVisible()
    await expect(page.locator("text=Code")).toBeVisible()
  })

  test("should create and manage tabs", async ({ page }) => {
    // Add a new tab
    await page.click("text=+ Add Tab")
    await expect(page.locator("text=Tab 2")).toBeVisible()

    // Switch between tabs
    await page.click("text=Tab 1")
    await expect(page.locator("text=Tab 1")).toHaveClass(/bg-gray-900/)

    // Rename a tab by clicking on active tab
    await page.click("text=Tab 1")
    await page.fill('input[type="text"]', "My Custom Tab")
    await page.press('input[type="text"]', "Enter")
    await expect(page.locator("text=My Custom Tab")).toBeVisible()

    // Delete a tab
    const deleteButtons = page.locator('button:has-text("×")')
    await deleteButtons.first().click()
    await expect(page.locator("text=My Custom Tab")).not.toBeVisible()
  })

  test("should edit content and generate HTML", async ({ page }) => {
    // Type content in the editor
    const editor = page.locator('[contenteditable="true"]')
    await editor.click()
    await editor.fill("Hello World! This is my test content.")

    // Check if the HTML code is generated
    const codeSection = page.locator("pre")
    await expect(codeSection).toContainText("Hello World! This is my test content.")
    await expect(codeSection).toContainText("<!DOCTYPE html>")
    await expect(codeSection).toContainText("<title>Tab 1</title>")
  })

  test("should toggle dark mode", async ({ page }) => {
    // Toggle to dark mode
    await page.click("text=🌑 Dark Mode")
    await expect(page.locator("text=☀️ Light Mode")).toBeVisible()

    // Check if dark mode styles are applied
    const mainElement = page.locator("main")
    await expect(mainElement).toHaveClass(/bg-black/)

    // Toggle back to light mode
    await page.click("text=☀️ Light Mode")
    await expect(page.locator("text=🌑 Dark Mode")).toBeVisible()
  })

  test("should copy generated HTML code", async ({ page }) => {
    // Add some content
    const editor = page.locator('[contenteditable="true"]')
    await editor.click()
    await editor.fill("Test content for copying")

    // Grant clipboard permissions
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"])

    // Click copy button
    await page.click("text=Copy")

    // Verify alert appears (indicating copy action)
    page.on("dialog", async (dialog) => {
      expect(dialog.message()).toBe("Code copied to clipboard!")
      await dialog.accept()
    })
  })
})
