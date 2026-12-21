const test = require("node:test");
const assert = require("node:assert/strict");
const { createGuidanceService, parseGuidance } = require("../server/gemini.cjs");
const issue = "The merchant issued a refund but the credit is missing";
const valid = { candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify({
  summary: "Compare the refund confirmation with the statement.",
  steps: ["Check the statement", "Ask the merchant for the reference"]
}) }] } }] };

test("unconfigured service returns local fallback without a provider call", async () => {
  const generate = createGuidanceService({ fetchImpl: () => { throw new Error("Unexpected call"); } });
  assert.deepEqual(await generate(issue), { mode: "local", reason: "not-configured" });
});
test("valid structured guidance is returned for an accepted local prediction", async () => {
  let request;
  const generate = createGuidanceService({ apiKey: "test-placeholder", fetchImpl: async (url, options) => {
    request = { url, options };
    return { ok: true, json: async () => valid };
  } });
  const result = await generate(issue);
  assert.equal(result.mode, "gemini");
  assert.equal(result.guidance.steps.length, 2);
  assert.ok(request.url.endsWith(":generateContent"));
  const body = JSON.parse(request.options.body);
  assert.equal(body.generationConfig.responseMimeType, "application/json");
  assert.ok(body.contents[0].parts[0].text.includes("references"));
});
test("provider failures and malformed results fall back locally", async () => {
  for (const fetchImpl of [
    async () => { throw new Error("Unavailable"); },
    async () => ({ ok: false }),
    async () => ({ ok: true, json: async () => ({ candidates: [] }) })
  ]) {
    const generate = createGuidanceService({ apiKey: "test-placeholder", fetchImpl });
    const result = await generate(issue);
    assert.equal(result.mode, "local");
    assert.ok(["unavailable", "invalid-response"].includes(result.reason));
  }
  assert.equal(parseGuidance({ candidates: [{ content: { parts: {} } }] }), null);
});
test("review cases and capacity limits avoid provider calls", async () => {
  let calls = 0;
  const generate = createGuidanceService({ apiKey: "test-placeholder", dailyLimit: 1,
    fetchImpl: async () => { calls++; return { ok: true, json: async () => valid }; } });
  assert.equal((await generate("My refund has not reached my bank account and I was charged twice for the same order")).reason, "review");
  assert.equal((await generate("")).reason, "invalid-input");
  assert.equal((await generate(issue)).mode, "gemini");
  assert.equal((await generate(issue)).reason, "capacity");
  assert.equal(calls, 1);
});
