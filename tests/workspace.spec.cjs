const { test, expect } = require("@playwright/test");

test("language selection and expanded issue routes", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Welcome to PayRelief." })).toBeVisible();
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator(".issue-card")).toHaveCount(4);
  await page.getByRole("button", { name: /Show all/ }).click();
  await expect(page.locator(".issue-card")).toHaveCount(12);
  await page.getByRole("button", { name: "Change language" }).click();
  await page.getByRole("button", { name: "Marathi" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "mr");
});

test("refund case, editable template and new issue", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  await page.locator('[data-issue="refund"]').click();
  await expect(page.locator("#caseFile")).toBeVisible();
  await page.getByRole("button", { name: "Copy case" }).click();
  await expect(page.locator("#toast")).toContainText("copied");
  await page.getByRole("button", { name: "View escalation template" }).click();
  await expect(page.locator("#emailDrawer")).toBeVisible();
  await page.locator("#emailOutput").fill("Subject: Fictional demo");
  await page.getByRole("button", { name: "Copy email" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Subject: Fictional demo");
  await page.getByRole("button", { name: "New issue" }).click();
  await expect(page.locator("#routePanel")).toBeVisible();
  await expect(page.locator("#caseFile")).toBeHidden();
});

test("typed issue and fallback produce case files", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  await page.locator("#problemInput").fill("My account was debited twice for one order");
  await page.locator("#sendBtn").click();
  await expect(page.locator("#caseFile")).toBeVisible();
  await expect(page.locator("#chatMessages")).toContainText(/duplicate debit/i);
  await page.getByRole("button", { name: "New issue" }).click();
  await page.locator("#problemInput").fill("A curious purple umbrella");
  await page.locator("#sendBtn").click();
  await expect(page.locator("#caseFile")).toBeVisible();
  await expect(page.locator("#chatMessages")).toContainText("Secure payment check");
});

test("mobile workspace fits and supports Hindi selection", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Hindi / Hinglish" }).click();
  await expect(page.locator("#routePanel")).toBeVisible();
  await page.locator(".issue-card").first().click();
  await expect(page.locator("#caseFile")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});


