const { test, expect } = require("@playwright/test");

test("overview opens a local inference and saves a review", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Payment intelligence lab" })).toBeVisible();
  await page.getByRole("button", { name: "Open triage console" }).click();
  await page.getByRole("button", { name: "Run inference" }).click();
  await expect(page.locator(".prediction-box")).toContainText("Payment failed");
  await page.locator("#reviewLabel").selectOption("failed");
  await page.getByRole("button", { name: "Save label" }).click();
  await expect(page.locator("#toast")).toContainText("Review label saved");
  await page.getByRole("link", { name: "Run history" }).click();
  await expect(page.locator("tbody tr")).toHaveCount(4);
  await page.getByRole("button", { name: "Clear history" }).click();
  await expect(page.getByText("No runs yet")).toBeVisible();
});
test("evaluation matrix and knowledge search work", async ({ page }) => {
  await page.goto("/#evaluation");
  await expect(page.getByRole("heading", { name: "Confusion matrix" })).toBeVisible();
  await page.locator("[data-cell='0,0']").click();
  await expect(page.locator("#cellDetails")).toContainText("Refund delay");
  await page.getByRole("link", { name: "Knowledge base" }).click();
  await page.locator("#knowledgeSearch").fill("settlement");
  await expect(page.locator(".knowledge-card").first()).toBeVisible();
  await page.locator("#knowledgeSearch").fill("xyz no matching document");
  await expect(page.getByText("No articles match your search.")).toBeVisible();
});
test("refund case and editable email", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#triage");
  await page.locator("#sampleSelect").selectOption("1");
  await page.getByRole("button", { name: "Run inference" }).click();
  await expect(page.locator(".prediction-box")).toContainText("Refund delay");
  await page.getByText("Refund escalation template").click();
  await page.locator("#emailTemplate").fill("Fictional refund request");
  await page.getByRole("button", { name: "Copy email" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Fictional refund request");
});
test("mobile navigation and inference fit viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.getByRole("link", { name: "Triage console" }).click();
  await page.getByRole("button", { name: "Run inference" }).click();
  await expect(page.locator(".prediction-box")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
test("mixed intent is sent to review", async ({ page }) => {
  await page.goto("/#triage");
  await page.locator("#sampleSelect").selectOption("5");
  await page.getByRole("button", { name: "Run inference" }).click();
  await expect(page.locator(".multi-notice")).toContainText("Multiple intents detected");
  await expect(page.locator(".result-panel .decision")).toContainText("Review required");
});

test("optional Gemini guidance and fallback are visible", async ({ page }) => {
  await page.route("**/runtime-config.js", (route) => route.fulfill({
    contentType: "text/javascript", body: "window.PayReliefConfig = { aiEnabled: true };"
  }));
  let succeed = true;
  await page.route("**/api/guidance", (route) => route.fulfill({
    json: succeed
      ? { mode: "gemini", guidance: { summary: "Check the refund reference.", steps: ["Compare the statement."] } }
      : { mode: "local", reason: "unavailable" }
  }));
  await page.goto("/#triage");
  await page.locator("#sampleSelect").selectOption("1");
  await page.locator("#useGemini").check();
  await page.getByRole("button", { name: "Run inference" }).click();
  await expect(page.locator("#guidanceArea")).toContainText("Gemini guidance");
  succeed = false;
  await page.getByRole("button", { name: "Run inference" }).click();
  await expect(page.locator("#guidanceArea")).toContainText("Gemini was unavailable");
  await expect(page.locator(".prediction-box")).toContainText("Refund delay");
});
