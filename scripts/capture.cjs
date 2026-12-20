const { chromium } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const output = path.resolve(__dirname, "../docs/screenshots");
const base = "http://127.0.0.1:4173/";
async function capture() {
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch(fs.existsSync(chrome) ? { executablePath: chrome } : {});
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const shot = async (name) => { await page.screenshot({ path: path.join(output, name + ".png") }); };
  async function annotate(name, selector, label) {
    const target = page.locator(selector).first();
    await target.scrollIntoViewIfNeeded();
    const box = await target.boundingBox();
    await page.evaluate(({ box, label }) => {
      const overlay = document.createElement("div");
      overlay.id = "capture-annotation";
      overlay.style.cssText = "position:fixed;inset:0;z-index:9999;pointer-events:none";
      const x = Math.max(20, Math.min(innerWidth - 30, box.x + box.width / 2));
      const y = Math.max(20, Math.min(innerHeight - 30, box.y + box.height / 2));
      const right = x < innerWidth * .68;
      const lx = right ? innerWidth - 310 : 24;
      const ly = Math.max(24, Math.min(innerHeight - 80, y - 85));
      overlay.innerHTML = `<svg width="100%" height="100%" style="position:absolute;inset:0"><defs><marker id="arrow" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#8dc2ff"/></marker></defs><path d="M${right ? lx : lx + 280} ${ly + 25} L${x} ${y}" fill="none" stroke="#8dc2ff" stroke-width="3" marker-end="url(#arrow)"/><rect x="${box.x - 4}" y="${box.y - 4}" width="${box.width + 8}" height="${box.height + 8}" rx="12" fill="none" stroke="#8dc2ff" stroke-width="3"/></svg><div style="position:absolute;left:${lx}px;top:${ly}px;width:280px;padding:10px 14px;border-radius:10px;background:#dceaff;color:#102746;font:700 15px/1.35 system-ui;box-shadow:0 4px 18px #0005">${label}</div>`;
      document.body.appendChild(overlay);
    }, { box, label });
    await shot(name);
    await page.locator("#capture-annotation").evaluate((element) => element.remove());
  }
  await page.goto(base);
  await page.getByRole("heading", { name: "Welcome to PayRelief." }).waitFor();
  await shot("01-home");
  await annotate("02-language-guide", ".language-options", "Choose a language to start the guided session.");
  await page.getByRole("button", { name: "English" }).click();
  await shot("03-issue-picker");
  await page.getByRole("button", { name: /Show all/ }).click();
  await page.locator("#routePanel").screenshot({ path: path.join(output, "04-all-issues.png") });
  await page.locator('[data-issue="refund"]').click();
  await page.locator("#caseFile").waitFor();
  await page.locator(".message").last().scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(output, "05-refund-guidance.png"), fullPage: true });
  await page.locator("#caseFile").scrollIntoViewIfNeeded();
  await shot("06-case-file");
  await annotate("07-case-guide", "#caseFileGrid", "The case file groups the next action, timeline and proof.");
  await page.getByRole("button", { name: "View escalation template" }).click();
  await page.locator("#emailDrawer").waitFor();
  await page.locator("#emailDrawer").scrollIntoViewIfNeeded();
  await shot("08-email-template");
  await annotate("09-template-guide", "#emailOutput", "Edit the placeholders before copying the email.");
  await page.getByRole("button", { name: "New issue" }).click();
  await page.locator("#problemInput").fill("Paisa kat gaya par order nahi mila");
  await page.locator("#sendBtn").click();
  await page.locator("#caseFile").waitFor();
  await page.locator(".message").last().scrollIntoViewIfNeeded();
  await shot("10-typed-issue");
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await mobile.goto(base);
  await mobile.getByRole("heading", { name: "Welcome to PayRelief." }).waitFor();
  await mobile.screenshot({ path: path.join(output, "11-mobile.png"), fullPage: true });
  await browser.close();
}
capture().catch((error) => { console.error(error); process.exitCode = 1; });

