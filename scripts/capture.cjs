const { chromium } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const output = path.resolve(__dirname, "../docs/screenshots");
async function capture() {
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch(fs.existsSync(chrome) ? { executablePath: chrome } : {});
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const base = "http://127.0.0.1:4173/";
  const shot = (name) => page.screenshot({ path: path.join(output, name + ".png") });
  async function annotate(name, selector, label) {
    const target = page.locator(selector).first();
    await target.scrollIntoViewIfNeeded();
    const box = await target.boundingBox();
    await page.evaluate(({ box, label }) => {
      const overlay = document.createElement("div");
      overlay.id = "capture-annotation";
      overlay.style.cssText = "position:fixed;inset:0;z-index:9999;pointer-events:none";
      const x = Math.max(20, Math.min(innerWidth - 20, box.x + box.width / 2));
      const y = Math.max(20, Math.min(innerHeight - 20, box.y + box.height / 2));
      const lx = x > innerWidth / 2 ? 260 : innerWidth - 330;
      const ly = Math.max(85, Math.min(innerHeight - 70, y - 65));
      overlay.innerHTML = `<svg width="100%" height="100%" style="position:absolute;inset:0"><defs><marker id="a" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#6156dc"/></marker></defs><rect x="${box.x-4}" y="${box.y-4}" width="${box.width+8}" height="${box.height+8}" rx="10" fill="none" stroke="#6156dc" stroke-width="3"/><path d="M${lx < x ? lx+245 : lx} ${ly+25} L${x} ${y}" fill="none" stroke="#6156dc" stroke-width="3" marker-end="url(#a)"/></svg><div style="position:absolute;left:${lx}px;top:${ly}px;width:245px;padding:10px 12px;background:#eeeaff;color:#30278d;border:1px solid #9c90ed;border-radius:10px;font:650 14px/1.35 'Segoe UI',sans-serif;box-shadow:0 4px 15px #1b22432b">${label}</div>`;
      document.body.appendChild(overlay);
    }, { box, label });
    await shot(name);
    await page.locator("#capture-annotation").evaluate((e) => e.remove());
  }
  await page.goto(base);
  await page.getByRole("heading", { name: "Payment intelligence lab" }).waitFor();
  await shot("01-overview");
  await annotate("02-overview-annotated", ".metrics-grid", "Metrics are calculated from the held-out dataset.");
  await page.getByRole("button", { name: "Open triage console" }).click();
  await shot("03-triage-input");
  await page.getByRole("button", { name: "Run inference" }).click();
  await page.locator(".prediction-box").waitFor();
  await shot("04-triage-result");
  await annotate("05-evidence-annotated", ".evidence-card", "Retrieved articles ground the suggested case guidance.");
  await page.getByRole("link", { name: "Evaluation" }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot("06-evaluation");
  await page.locator(".matrix-panel").scrollIntoViewIfNeeded();
  await shot("07-confusion-matrix");
  await page.getByRole("link", { name: "Knowledge base" }).click();
  await shot("08-knowledge");
  await page.getByRole("link", { name: "Run history" }).click();
  await shot("09-history");
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await mobile.goto(base);
  await mobile.getByRole("heading", { name: "Payment intelligence lab" }).waitFor();
  await mobile.screenshot({ path: path.join(output, "10-mobile.png") });
  await browser.close();
}
capture().catch((e) => { console.error(e); process.exitCode = 1; });
