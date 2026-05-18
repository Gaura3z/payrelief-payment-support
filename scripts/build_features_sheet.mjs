import fs from "node:fs/promises";
import path from "node:path";
import { Workbook, SpreadsheetFile } from "@oai/artifact-tool";

const workspaceRoot = "E:/hexforce-razor-relief - 12";
const outputDir = path.join(workspaceRoot, "outputs", "features-sheet");
const previewDir = path.join(outputDir, "preview");

const rows = [
  ["Feature", "Category", "Summary", "User Benefit", "Status"],
  [
    "Guided chatbot-first startup",
    "UX",
    "The app opens directly into the support chatbot flow instead of a static dashboard.",
    "Users start solving their payment issue immediately with less confusion.",
    "Implemented",
  ],
  [
    "Hyper-local vernacular support",
    "AI / Language",
    "The mock engine understands English, Hinglish, and Marathi payment slang.",
    "Makes the prototype feel usable for real Indian customers who do not describe issues in formal English.",
    "Implemented",
  ],
  [
    "RBI-aware escalation workflow",
    "Support Ops",
    "Refund cases generate a ready-to-edit Level 3 Nodal Officer escalation email template.",
    "Users can escalate faster with the right proof fields and complaint structure.",
    "Implemented",
  ],
  [
    "Zero-latency no-API architecture",
    "Architecture",
    "The demo runs fully offline with a mock AI engine and no external APIs or servers.",
    "Reliable hackathon demo experience even without Wi-Fi or API setup.",
    "Implemented",
  ],
  [
    "AI Case File Generator",
    "Core Product",
    "Every diagnosis creates a structured case file with proof checklist, timeline, next action, and support summary.",
    "Turns the chatbot into a payment-resolution tool instead of only a reply bot.",
    "Implemented",
  ],
  [
    "Multi-issue red-flag triage",
    "Risk / Routing",
    "Mixed complaints in one message are detected and routed into a case-separation warning flow.",
    "Prevents wrong routing and helps users handle one payment issue at a time.",
    "Implemented",
  ],
  [
    "Expanded issue route coverage",
    "Coverage",
    "The bot now handles refund, failed order, UPI app, double debit, fraud, KYC, settlement, AutoPay, wrong QR, dispute, and international payment cases.",
    "Broader support coverage makes the demo feel more complete and realistic.",
    "Implemented",
  ],
  [
    "Proper Hindi and Marathi UI copy",
    "Localization",
    "The interface includes Devanagari Hindi and Marathi instead of rough transliteration.",
    "Improves trust and readability for regional-language users.",
    "Implemented",
  ],
  [
    "Mobile-first low-end device polish",
    "Frontend",
    "Responsive CSS, guided issue reveal, and reduced tap-highlight friction improve the small-screen experience.",
    "Makes the prototype easier to demo and use on typical mobile devices.",
    "Implemented",
  ],
];

const workbook = Workbook.create();
const sheet = workbook.worksheets.add("New Features");

sheet.getRange("A1:E10").values = rows;

const inspectResult = await workbook.inspect({
  kind: "table",
  range: "New Features!A1:E10",
  include: "values",
  tableMaxRows: 12,
  tableMaxCols: 6,
});

const errorScan = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 50 },
  summary: "final formula error scan",
});

await fs.mkdir(previewDir, { recursive: true });
try {
  const preview = await workbook.render({
    sheetName: "New Features",
    range: "A1:E10",
    scale: 2,
    format: "png",
  });
  const previewBytes = Buffer.from(await preview.arrayBuffer());
  await fs.writeFile(path.join(previewDir, "new-features-preview.png"), previewBytes);
} catch (error) {
  console.warn(`Preview render skipped: ${error.message}`);
}

await fs.mkdir(outputDir, { recursive: true });
const file = await SpreadsheetFile.exportXlsx(workbook);
const outputPath = path.join(outputDir, "razor-relief-new-features.xlsx");
await file.save(outputPath);

console.log(JSON.stringify({
  outputPath,
  inspect: inspectResult?.ndjson ?? null,
  errorScan: errorScan?.ndjson ?? null,
}, null, 2));
