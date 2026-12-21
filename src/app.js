"use strict";

const icons = {
  overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  scan: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><path d="M7 12h10m-5-5v10"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',
  chart: '<path d="M4 20h17M6 16v-4m5 4V7m5 9V4m5 12v-6"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  gauge: '<path d="M4 18a9 9 0 1 1 16 0M12 13l4-5"/><circle cx="12" cy="13" r="1.5"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  spark: '<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="8" cy="18" r="2" fill="currentColor"/>',
  file: '<path d="M6 3h8l5 5v13H6V3Zm8 0v6h5M9 13h7m-7 4h7"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  play: '<path d="m8 4 12 8-12 8V4Z"/>',
  link: '<path d="m10 13 4-4m-6 7-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 1 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" transform="translate(2 0)"/>'
};
function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
}
document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });

const data = PayReliefData;
const model = PayReliefModel;
const runtime = PayReliefEngine.createRuntime(model, data.intents);
const evaluation = PayReliefEngine.evaluate(runtime, data.intents);
const baseline = PayReliefEngine.evaluateBaseline(model, data.intents);
const boundary = PayReliefEngine.evaluateBoundary(runtime, data.outOfScope);
const byId = (id) => document.getElementById(id);
const intent = (id) => data.intents.find((i) => i.id === id);
const nameOf = (id) => intent(id)?.name || id;
const esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
const percent = (value) => (value * 100).toFixed(1) + "%";
const samples = [
  "Paisa kat gaya par order nahi mila",
  "The merchant issued a refund but the credit is missing",
  "I was charged twice for the same order",
  "Our merchant payout is still pending settlement",
  "My card was declined at checkout",
  "My refund has not reached my bank account and I was charged twice for the same order"
];
const pageNames = { overview: "Overview", triage: "Triage console", history: "Run history", evaluation: "Evaluation", knowledge: "Knowledge base" };
let page = "overview";
let input = samples[0];
let activeResult = null;
let runs = [];
let selectedCell = null;
let knowledgeQuery = "";
let knowledgeFilter = "all";
let nextId = 1;
let useGemini = false;
const aiEnabled = Boolean(window.PayReliefConfig?.aiEnabled);

function makeRun(text, source) {
  const result = runtime.analyze(text);
  return { id: nextId++, text, result, source, time: new Date(), review: "", guidance: { mode: "local", reason: "not-requested" } };
}
[samples[1], samples[2], samples[3]].forEach((text) => runs.unshift(makeRun(text, "Example")));
function showToast(message) {
  byId("toast").textContent = message;
  byId("toast").classList.add("visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => byId("toast").classList.remove("visible"), 2200);
}
function navigate(destination) {
  if (!pageNames[destination]) destination = "overview";
  page = destination;
  byId("pageCrumb").textContent = pageNames[page];
  document.querySelectorAll("[data-nav]").forEach((el) => {
    const current = el.dataset.nav === page;
    el.classList.toggle("active", current);
    if (current) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
  });
  document.body.classList.remove("nav-open");
  byId("menuToggle").setAttribute("aria-expanded", "false");
  render();
  window.scrollTo(0, 0);
}
function go(destination) {
  if (location.hash === "#" + destination) navigate(destination);
  else location.hash = destination;
}
function render() {
  const views = { overview: overviewView, triage: triageView, history: historyView, evaluation: evaluationView, knowledge: knowledgeView };
  byId("mainContent").innerHTML = views[page]();
  if (page === "knowledge") renderKnowledgeResults();
}
function neuralArt() {
  const layers = [0, 1, 2, 3].map((z) => Array.from({ length: 16 }, (_, n) => {
    const i = n % 4, j = Math.floor(n / 4);
    return [205 + (i - j) * 23, 129 + (i + j - 3) * 10 - z * 24];
  }));
  const line = (a, b, opacity, color = "#a5b7ff") => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1"/>`;
  let art = "";
  layers.forEach((points, z) => {
    if (z) points.forEach((p, i) => {
      [i, (i + 1) % 16, (i + 4) % 16].forEach((j, k) => { art += line(layers[z - 1][j], p, k === 0 ? .37 : .12, "#a9b3ff"); });
    });
    const corners = [points[0], points[3], points[15], points[12]];
    art += `<polygon points="${corners.map((p) => p.join(",")).join(" ")}" fill="#7285f9" fill-opacity="${.06 + z * .025}" stroke="#a6b7ff" stroke-opacity=".6"/>`;
    points.forEach((p, i) => {
      if (i % 4 !== 3) art += line(p, points[i + 1], .24);
      if (i < 12) art += line(p, points[i + 4], .24);
      art += `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 3 === 0 ? 3.2 : 2.3}" fill="${z === 3 ? "#dce5ff" : "#849bff"}" opacity=".95"/>`;
    });
  });
  return `<svg class="neural-art" viewBox="0 0 410 220" aria-hidden="true">
    <defs>
      <radialGradient id="glow"><stop stop-color="#7187ff" stop-opacity=".55"/><stop offset="1" stop-color="#5068f0" stop-opacity="0"/></radialGradient>
      <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#b6c4ff" opacity=".27"/></pattern>
    </defs>
    <rect width="410" height="220" fill="url(#dots)"/>
    <ellipse cx="209" cy="111" rx="180" ry="107" fill="url(#glow)"/>
    <g opacity=".5" stroke="#8295ff" fill="none"><path d="m37 155 46-24 45 24-45 24Z"/><path d="m296 70 35-18 35 18-35 18Z"/></g>
    ${art}
    <g fill="#c0ccff"><circle cx="49" cy="71" r="2"/><circle cx="352" cy="132" r="2.5"/><circle cx="315" cy="174" r="2"/><circle cx="102" cy="37" r="2"/></g>
  </svg>`;
}
function metricCard(label, value, detail, symbol, tone, fraction) {
  return `<article class="metric-card"><div class="metric-top"><span>${label}</span><span class="metric-icon ${tone}">${icon(symbol, 18)}</span></div>
    <strong class="metric-value">${value}</strong><p>${detail}</p><div class="metric-track"><span class="${tone}" style="width:${Math.min(100, fraction * 100)}%"></span></div></article>`;
}
function qualityBars(limit = 6) {
  return [...evaluation.perClass].sort((a, b) => a.f1 - b.f1).slice(0, limit).map((row) => {
    const item = intent(row.id);
    return `<div class="quality-row"><span>${esc(item.name)}</span><div class="quality-track"><i style="width:${row.f1 * 100}%;background:${item.color}"></i></div><strong>${percent(row.f1)}</strong></div>`;
  }).join("");
}
function pipeline() {
  const steps = [
    ["01", "Vectorize", "Word and character TF-IDF features", "layers"],
    ["02", "Classify", "Multiclass logistic regression", "sliders"],
    ["03", "Retrieve", "Rank matching knowledge articles", "book"],
    ["04", "Review", "Apply confidence and margin gates", "target"]
  ];
  return steps.map(([n, title, desc, symbol]) => `<div class="pipeline-step"><span class="pipeline-icon">${icon(symbol, 17)}</span><div><strong>${title}</strong><small>${desc}</small></div><span class="pipeline-number">${n}</span></div>`).join("");
}
function runRows(list) {
  return list.map((run) => `<tr><td><button class="table-link" data-open-run="${run.id}"><span class="run-id">#${String(run.id).padStart(3, "0")}</span></button></td>
    <td class="run-text">${esc(run.text)}<small class="run-source">${esc(run.source)}${run.review ? " · Reviewed as " + esc(nameOf(run.review)) : ""}</small></td><td><span class="intent-tag"><i style="background:${intent(run.result.best).color}"></i>${esc(nameOf(run.result.best))}</span></td>
    <td><span class="decision ${run.result.accepted ? "accepted" : "review"}">${run.result.accepted ? "Accepted" : "Review"}</span></td>
    <td class="table-end"><button class="icon-button" data-open-run="${run.id}" aria-label="Open run ${run.id}">${icon("chevron", 16)}</button></td></tr>`).join("");
}
function runsTable(list) {
  return `<div class="table-scroll"><table><thead><tr><th>Run</th><th>Input</th><th>Predicted intent</th><th>Decision</th><th></th></tr></thead><tbody>${runRows(list)}</tbody></table></div>`;
}
function overviewView() {
  return `<div class="content-wrap">
    <section class="hero">
      <div class="hero-copy"><div class="hero-kicker"><span></span> AI ENGINEERING WORKSPACE</div>
      <h1>Payment intelligence lab</h1>
      <p>Inspect payment intent predictions, retrieve supporting evidence, and evaluate the model in one workspace.</p>
      <div class="hero-actions"><button class="primary-button" data-go="triage">Open triage console ${icon("arrow", 17)}</button><button class="hero-link" data-go="evaluation">View evaluation ${icon("chevron", 15)}</button></div></div>
      <div class="hero-art">${neuralArt()}</div>
    </section>
    <div class="section-heading"><div><p class="overline">MODEL SNAPSHOT</p><h2>Evaluation at a glance</h2></div><span class="subtle-badge">${icon("file", 15)} ${evaluation.total} held-out examples</span></div>
    <section class="metrics-grid" aria-label="Model metrics">
      ${metricCard("Accuracy", percent(evaluation.accuracy), "Top-1 on held-out set", "target", "blue", evaluation.accuracy)}
      ${metricCard("Macro F1", percent(evaluation.macroF1), "Equal weight per intent", "chart", "violet", evaluation.macroF1)}
      ${metricCard("Auto coverage", percent(evaluation.coverage), "Above decision thresholds", "gauge", "teal", evaluation.coverage)}
      ${metricCard("Training samples", String(model.trainingCount), data.intents.length + " intent classes", "database", "amber", 1)}
    </section>
    <div class="dashboard-grid">
      <section class="panel quality-panel"><div class="panel-heading"><div><p class="overline">CLASS PERFORMANCE</p><h2>F1 by intent</h2></div><button class="small-link" data-go="evaluation">View all ${icon("arrow", 15)}</button></div>
      <div class="quality-list">${qualityBars()}</div><p class="panel-foot">Lowest six F1 scores · Held-out synthetic examples</p></section>
      <section class="panel pipeline-panel"><div class="panel-heading"><div><p class="overline">SYSTEM DESIGN</p><h2>Inference pipeline</h2></div><span class="panel-icon">${icon("layers", 19)}</span></div>
      <div class="pipeline-list">${pipeline()}</div></section>
    </div>
    <section class="panel runs-panel"><div class="panel-heading"><div><p class="overline">SESSION ACTIVITY</p><h2>Recent runs</h2></div><button class="small-link" data-go="history">All runs ${icon("arrow", 15)}</button></div>${runsTable(runs.slice(0, 3))}</section>
    <p class="page-note">Synthetic portfolio dataset · Local inference · Model ${model.fingerprint}</p>
  </div>`;
}
function pageIntro(kicker, title, description, action = "") {
  return `<div class="page-intro"><div><p class="overline">${kicker}</p><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}
function triageView() {
  return `<div class="content-wrap">
    ${pageIntro("INFERENCE WORKSPACE", "Triage console", "Run a payment description through the local classifier and inspect its evidence.")}
    <div class="triage-grid">
      <section class="panel form-panel"><div class="panel-heading"><div><p class="overline">INPUT</p><h2>Payment description</h2></div><span class="panel-icon">${icon("file", 19)}</span></div>
      <form id="triageForm"><label for="triageInput">Issue text</label><textarea id="triageInput" maxlength="1500" rows="7" required placeholder="Describe a fictional payment issue…">${esc(input)}</textarea>
      <div class="input-meta"><span>English, Hindi or Marathi</span><span id="charCount">${input.length}/1500</span></div>
      <label for="sampleSelect">Load an example</label><select id="sampleSelect"><option value="">Choose a sample…</option>${samples.map((s, i) => `<option value="${i}">${esc(s)}</option>`).join("")}</select>
      ${aiEnabled ? `<label class="ai-option"><input type="checkbox" id="useGemini" ${useGemini ? "checked" : ""}><span>Use Gemini for guidance<small>Sends this fictional description and matching references to Google.</small></span></label>`
        : '<p class="ai-availability">Gemini is not configured. Local guidance remains available.</p>'}
      <button class="primary-button run-button" type="submit">${icon("play", 17)} Run inference</button></form>
      <div class="info-box">${icon("info", 17)}<span>Use fictional text. Runs remain in this page session and are cleared on reload.</span></div></section>
      <div id="resultArea">${resultView(activeResult)}</div>
    </div>
  </div>`;
}
function resultView(run) {
  if (!run) return `<section class="panel empty-result"><span class="empty-icon">${icon("scan", 29)}</span><h2>Awaiting inference</h2><p>Run an example to see intent scores, supporting articles, and contributing text features.</p></section>`;
  const r = run.result;
  return `<section class="panel result-panel"><div class="panel-heading"><div><p class="overline">MODEL OUTPUT · #${String(run.id).padStart(3, "0")}</p><h2>Prediction</h2></div><span class="decision ${r.accepted ? "accepted" : "review"}">${r.accepted ? "Accepted" : "Review required"}</span></div>
    <div class="prediction-box"><span>${r.accepted ? "Top intent" : "Candidate intent · human review required"}</span><strong>${esc(nameOf(r.best))}</strong><small>${percent(r.ranking[0].score)} model score · ${r.ms.toFixed(1)} ms</small></div>
    ${r.multiIntent.length ? `<div class="info-box multi-notice">${icon("info", 17)}<span>Multiple intents detected · ${r.multiIntent.map((id) => esc(nameOf(id))).join(" and ")}. Review each issue separately.</span></div>` : ""}
    <h3 class="minor-heading">Ranked intents</h3>
    <div class="ranking-list">${r.ranking.slice(0, 3).map((item) => `<div class="rank-row"><div><span>${esc(nameOf(item.id))}</span><strong>${percent(item.score)}</strong></div><div class="rank-track"><i style="width:${item.score * 100}%"></i></div></div>`).join("")}</div>
    <p class="muted-note">Score margin ${percent(r.margin)} · Acceptance requires score ≥ 43%, margin ≥ 13%, and no detected multiple intents. Scores are uncalibrated.</p>
    <h3 class="minor-heading">Contributing features</h3><div class="feature-chips">${r.contributions.length ? r.contributions.map((c) => `<span>${esc(c.term)}</span>`).join("") : "<span>No known word features</span>"}</div>
    <h3 class="minor-heading">Retrieved evidence</h3>
    ${r.evidence.length ? r.evidence.map((doc) => `<article class="evidence-card"><div><strong>${esc(doc.title)}</strong><span>${doc.score.toFixed(2)} sim.</span></div><p>${esc(doc.text)}</p></article>`).join("") : '<p class="muted-note">No matching article features found.</p>'}
    <div id="guidanceArea">${guidanceView(run.guidance)}</div>
    <form id="reviewForm" class="review-form"><label for="reviewLabel">Human review label</label><div><select id="reviewLabel" required><option value="">Select actual intent</option>${data.intents.map((i) => `<option value="${i.id}" ${run.review === i.id ? "selected" : ""}>${esc(i.name)}</option>`).join("")}</select><button class="secondary-button" type="submit">Save label</button></div></form>
    <details class="output-details"><summary>Support case summary</summary>
      <label for="caseSummary">Copy-ready case</label><textarea id="caseSummary" rows="6" readonly>${esc(caseSummary(run))}</textarea>
      <button class="secondary-button" data-copy="caseSummary">Copy summary</button></details>
    ${r.best === "refund" && r.accepted ? `<details class="output-details"><summary>Refund escalation template</summary>
      <p class="muted-note">Verify the official recipient and replace the placeholders before sending.</p>
      <label for="emailTemplate">Editable email</label><textarea id="emailTemplate" rows="8">Subject: Refund status request · [Order reference]

Hello Support,

My refund for [order reference] has not appeared in my account. The merchant confirmed the refund on [date].

Please confirm the refund status and share the available reference.

Thank you,
[Name]</textarea><button class="secondary-button" data-copy="emailTemplate">Copy email</button></details>` : ""}
  </section>`;
}
function guidanceView(guidance) {
  if (guidance.mode === "pending") return '<div class="guidance-card"><strong>Gemini is preparing guidance…</strong><p>Local results remain available above.</p></div>';
  if (guidance.mode === "gemini") return `<div class="guidance-card"><span class="guidance-label">Gemini guidance</span>
    <p>${esc(guidance.guidance.summary)}</p><ol>${guidance.guidance.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
    <small>Generated from the retrieved references. Verify before use.</small></div>`;
  const reasons = { unavailable: "Gemini was unavailable", "invalid-response": "Gemini returned an unusable response",
    capacity: "The demo capacity limit was reached", review: "This case requires human review", "not-configured": "Gemini is not configured" };
  const reason = reasons[guidance.reason];
  return `<div class="guidance-card local-guidance"><span class="guidance-label">Local guidance</span>
    <p>${reason ? esc(reason) + ". " : ""}Use the retrieved references above.${guidance.reason === "review" ? " Review the intent before proceeding." : ""}</p></div>`;
}
async function requestGuidance(run) {
  run.guidance = { mode: "pending" };
  if (page === "triage" && activeResult === run) byId("guidanceArea").innerHTML = guidanceView(run.guidance);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(new URL("./api/guidance", location.href), {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: run.text }), signal: controller.signal
    });
    if (!response.ok) throw new Error("Guidance unavailable");
    const value = await response.json();
    const g = value.guidance;
    if (value.mode === "gemini" && typeof g?.summary === "string" && g.summary.length <= 500 &&
      Array.isArray(g.steps) && g.steps.length > 0 && g.steps.length <= 4 &&
      g.steps.every((s) => typeof s === "string" && s.length <= 280)) {
      run.guidance = { mode: "gemini", guidance: g };
    } else {
      run.guidance = { mode: "local", reason: value.mode === "local" ? value.reason : "invalid-response" };
    }
  } catch { run.guidance = { mode: "local", reason: "unavailable" }; }
  finally {
    clearTimeout(timer);
    if (page === "triage" && activeResult === run && byId("guidanceArea")) {
      byId("guidanceArea").innerHTML = guidanceView(run.guidance);
      if (byId("caseSummary")) byId("caseSummary").value = caseSummary(run);
    }
  }
}
function caseSummary(run) {
  const r = run.result;
  return `PayRelief case #${run.id}
Reported issue: ${run.text}
Suggested intent: ${nameOf(r.best)}
Decision: ${r.accepted ? "Accepted" : "Human review required"}
Model score: ${percent(r.ranking[0].score)} (uncalibrated)
Owner: ${intent(r.best).owner}
Reference guidance:
${r.evidence.map((doc) => "- " + doc.title + ": " + doc.text).join("\n")}
Review label: ${run.review ? nameOf(run.review) : "Not assigned"}${run.guidance.mode === "gemini"
    ? "\n\nGemini guidance: " + run.guidance.guidance.summary + "\n" + run.guidance.guidance.steps.map((s) => "- " + s).join("\n") : ""}`;
}
function historyView() {
  return `<div class="content-wrap">${pageIntro("SESSION ACTIVITY", "Run history", "Inspect the analyses generated in this browser session.",
    '<button class="primary-button" data-go="triage">New analysis ' + icon("arrow", 16) + '</button>')}
    <section class="panel runs-panel"><div class="panel-heading"><div><p class="overline">LOCAL SESSION</p><h2>All runs <span class="count-pill">${runs.length}</span></h2></div>
    <button class="secondary-button" id="clearRuns" ${runs.length ? "" : "disabled"}>Clear history</button></div>
    ${runs.length ? runsTable(runs) : '<div class="empty-inline">No runs yet. Open the triage console to create one.</div>'}</section>
  </div>`;
}
function evaluationView() {
  const maxCell = Math.max(...evaluation.matrix.flat());
  const labels = data.intents;
  const cells = evaluation.matrix.map((row, i) => `<tr><th title="${esc(labels[i].name)}">${String(i + 1).padStart(2, "0")}</th>${row.map((n, j) =>
    `<td><button class="matrix-cell ${i === j ? "diagonal" : ""}" data-cell="${i},${j}" style="--strength:${n / maxCell}" aria-label="${esc(labels[i].name)} predicted as ${esc(labels[j].name)}: ${n}">${n || "·"}</button></td>`).join("")}</tr>`).join("");
  return `<div class="content-wrap">${pageIntro("MODEL LAB", "Model evaluation", "Recomputed from a separate synthetic holdout set using the current model.")}
    <section class="metrics-grid">
    ${metricCard("Accuracy", percent(evaluation.accuracy), evaluation.correct + " / " + evaluation.total + " correct", "target", "blue", evaluation.accuracy)}
    ${metricCard("Macro F1", percent(evaluation.macroF1), "Across all intents", "chart", "violet", evaluation.macroF1)}
    ${metricCard("Coverage", percent(evaluation.coverage), "Accepted by decision gate", "gauge", "teal", evaluation.coverage)}
    ${metricCard("Selective accuracy", percent(evaluation.selectiveAccuracy), "Among accepted examples", "check", "amber", evaluation.selectiveAccuracy)}
    </section>
    <section class="panel matrix-panel"><div class="panel-heading"><div><p class="overline">ERROR ANALYSIS</p><h2>Confusion matrix</h2></div><span class="subtle-badge">Actual × predicted</span></div>
    <p class="muted-note">Select a cell to inspect its held-out examples. Rows are actual labels and columns are predictions.</p>
    <div class="matrix-layout"><div class="matrix-scroll"><table class="matrix"><thead><tr><th></th>${labels.map((_, i) => `<th>${String(i + 1).padStart(2, "0")}</th>`).join("")}</tr></thead><tbody>${cells}</tbody></table></div>
    <div class="matrix-legend">${labels.map((i, n) => `<span><b>${String(n + 1).padStart(2, "0")}</b> ${esc(i.name)}</span>`).join("")}</div></div>
    <div id="cellDetails"></div></section>
    <section class="panel"><div class="panel-heading"><div><p class="overline">PER-CLASS METRICS</p><h2>Precision and recall</h2></div></div>
    <div class="table-scroll"><table><thead><tr><th>Intent</th><th>Precision</th><th>Recall</th><th>F1</th><th>Support</th></tr></thead><tbody>
    ${evaluation.perClass.map((r) => `<tr><td>${esc(nameOf(r.id))}</td><td>${percent(r.precision)}</td><td>${percent(r.recall)}</td><td>${percent(r.f1)}</td><td>${r.support}</td></tr>`).join("")}
    </tbody></table></div></section>
    <div class="dashboard-grid">
      <section class="panel"><div class="panel-heading"><div><p class="overline">BASELINE COMPARISON</p><h2>Holdout accuracy</h2></div></div>
        <div class="rank-row"><div><span>Logistic regression</span><strong>${percent(evaluation.accuracy)}</strong></div><div class="rank-track"><i style="width:${evaluation.accuracy * 100}%"></i></div></div>
        <div class="rank-row"><div><span>TF-IDF nearest centroid</span><strong>${percent(baseline.accuracy)}</strong></div><div class="rank-track"><i style="width:${baseline.accuracy * 100}%;background:#9275d6"></i></div></div>
        <p class="muted-note">Both models use the same training examples and held-out labels.</p></section>
      <section class="panel"><div class="panel-heading"><div><p class="overline">BOUNDARY CHECK</p><h2>Out-of-scope rejection</h2></div></div>
        <strong class="boundary-value">${boundary.rejected} / ${boundary.total}</strong><p class="muted-note">Unrelated examples sent to review.</p>
        <details class="output-details"><summary>Inspect boundary examples</summary>${boundary.rows.map((r) => `<p class="boundary-row">${esc(r.text)} <b>${r.accepted ? "Accepted" : "Review"}</b></p>`).join("")}</details>
      </section>
    </div>
    <p class="page-note">Small synthetic holdout. These results do not establish real-world performance or score calibration.</p>
  </div>`;
}
function knowledgeView() {
  return `<div class="content-wrap">${pageIntro("RETRIEVAL WORKSPACE", "Knowledge base", "Explore the local reference articles used to ground retrieved evidence.")}
    <section class="panel"><div class="knowledge-filters"><label class="search-field">${icon("search", 18)}<input id="knowledgeSearch" type="search" placeholder="Search articles…" value="${esc(knowledgeQuery)}"></label>
    <select id="knowledgeFilter" aria-label="Filter by intent"><option value="all">All intents</option>${data.intents.map((i) => `<option value="${i.id}" ${knowledgeFilter === i.id ? "selected" : ""}>${esc(i.name)}</option>`).join("")}</select></div>
    <div id="knowledgeResults"></div></section></div>`;
}
function renderKnowledgeResults() {
  const query = knowledgeQuery.toLowerCase().trim();
  const docs = runtime.docs.filter((d) => (knowledgeFilter === "all" || d.intent === knowledgeFilter) &&
    (d.title + " " + d.text + " " + nameOf(d.intent)).toLowerCase().includes(query));
  byId("knowledgeResults").innerHTML = `<p class="results-count">${docs.length} articles</p><div class="knowledge-grid">${docs.map((d) =>
    `<article class="knowledge-card"><span class="intent-tag"><i style="background:${intent(d.intent).color}"></i>${esc(nameOf(d.intent))}</span>
    <h3>${esc(d.title)}</h3><p>${esc(d.text)}</p><small>Owner · ${esc(intent(d.intent).owner)}</small></article>`).join("") || '<p class="empty-inline">No articles match your search.</p>'}</div>`;
}
document.addEventListener("click", (event) => {
  const copy = event.target.closest("[data-copy]");
  if (copy) {
    const field = byId(copy.dataset.copy);
    if (navigator.clipboard) navigator.clipboard.writeText(field.value).then(() => showToast("Copied to clipboard")).catch(() => { field.select(); showToast("Text selected for copying"); });
    else { field.select(); showToast("Text selected for copying"); }
    return;
  }
  const goButton = event.target.closest("[data-go]");
  if (goButton) { go(goButton.dataset.go); return; }
  const open = event.target.closest("[data-open-run]");
  if (open) {
    const run = runs.find((r) => r.id === Number(open.dataset.openRun));
    if (run) { activeResult = run; input = run.text; go("triage"); }
    return;
  }
  const cell = event.target.closest("[data-cell]");
  if (cell) {
    const [i, j] = cell.dataset.cell.split(",").map(Number);
    const actual = data.intents[i].id, predicted = data.intents[j].id;
    const rows = evaluation.rows.filter((r) => r.actual === actual && r.predicted === predicted);
    selectedCell = [i, j];
    document.querySelectorAll(".matrix-cell").forEach((el) => el.classList.toggle("selected", el === cell));
    byId("cellDetails").innerHTML = `<div class="cell-details"><strong>${esc(nameOf(actual))} → ${esc(nameOf(predicted))}</strong>
      ${rows.length ? rows.map((r) => `<p>${esc(r.text)} · ${r.accepted ? "Accepted" : "Review"}</p>`).join("") : "<p>No examples in this cell.</p>"}</div>`;
    return;
  }
  if (event.target.closest("#clearRuns")) { runs = []; activeResult = null; render(); showToast("Session history cleared"); }
});
document.addEventListener("submit", (event) => {
  if (event.target.id === "triageForm") {
    event.preventDefault();
    input = byId("triageInput").value.trim();
    if (!input) { showToast("Enter an issue description"); return; }
    activeResult = makeRun(input, "Manual");
    runs.unshift(activeResult);
    if (aiEnabled && useGemini && !activeResult.result.accepted) activeResult.guidance = { mode: "local", reason: "review" };
    byId("resultArea").innerHTML = resultView(activeResult);
    if (aiEnabled && useGemini && activeResult.result.accepted) requestGuidance(activeResult);
    if (window.innerWidth < 900) byId("resultArea").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (event.target.id === "reviewForm") {
    event.preventDefault();
    if (activeResult) {
      activeResult.review = byId("reviewLabel").value;
      if (byId("caseSummary")) byId("caseSummary").value = caseSummary(activeResult);
      showToast("Review label saved for this session");
    }
  }
});
document.addEventListener("input", (event) => {
  if (event.target.id === "triageInput") { input = event.target.value; byId("charCount").textContent = input.length + "/1500"; }
  if (event.target.id === "knowledgeSearch") { knowledgeQuery = event.target.value; renderKnowledgeResults(); }
});
document.addEventListener("change", (event) => {
  if (event.target.id === "useGemini") useGemini = event.target.checked;
  if (event.target.id === "sampleSelect" && event.target.value !== "") {
    input = samples[Number(event.target.value)];
    byId("triageInput").value = input;
    byId("charCount").textContent = input.length + "/1500";
  }
  if (event.target.id === "knowledgeFilter") { knowledgeFilter = event.target.value; renderKnowledgeResults(); }
});
byId("menuToggle").addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  byId("menuToggle").setAttribute("aria-expanded", String(open));
});
window.addEventListener("hashchange", () => navigate(location.hash.slice(1)));
navigate(location.hash.slice(1) || "overview");
