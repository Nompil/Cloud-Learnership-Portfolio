const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { answerQuestion } = require("./profile");

test("matches systems analysis questions to portfolio evidence", () => {
  const result = answerQuestion("Why is Nompilo suitable for a Systems Analyst role?");
  assert.equal(result.matched, true);
  assert.equal(result.title, "Why is Nompilo suitable for a Systems Analyst role?");
  assert.ok(result.answer.some((paragraph) => paragraph.includes("business rule")));
  assert.ok(result.evidence.length > 0);
});

test("matches cybersecurity questions to relevant credential evidence", () => {
  const result = answerQuestion("What cybersecurity evidence is in the portfolio?");
  assert.equal(result.matched, true);
  assert.ok(result.answer.some((paragraph) => paragraph.includes("Google Cybersecurity Professional Certificate")));
  assert.ok(result.evidence.some((source) => source.href === "#certifications"));
});

test("answers cloud learnership questions without inventing assessment scores", () => {
  const result = answerQuestion("What did Nompilo learn during the cloud learnership?");
  assert.equal(result.matched, true);
  assert.ok(result.answer.some((paragraph) => paragraph.includes("six-month cloud learnership")));
  assert.ok(result.evidence.some((source) => source.href === "#programme"));
});

test("routes the suggested technical skills question to skills evidence", () => {
  const result = answerQuestion("What technical skills does Nompilo bring?");
  assert.equal(result.matched, true);
  assert.equal(result.title, "What technical skills does Nompilo bring?");
  assert.ok(result.answer.some((paragraph) => paragraph.includes("PostgreSQL")));
  assert.ok(result.evidence.some((source) => source.href === "#skills"));
});

test("describes the planned fair-ML project without claiming it is built", () => {
  const result = answerQuestion("How will I explore fairness in machine learning?");
  assert.equal(result.matched, true);
  assert.equal(result.title, "What is Nompilo's proposed responsible AI project?");
  assert.ok(result.answer.some((paragraph) => paragraph.includes("public or synthetic data")));
  assert.ok(result.answer.some((paragraph) => paragraph.includes("has not been built or trained yet")));
  assert.ok(result.answer.some((paragraph) => paragraph.includes("more than overall accuracy")));
  assert.ok(result.evidence.some((source) => source.href === "#next-project"));
});

test("points certification questions to the existing credential record", () => {
  const result = answerQuestion("What certifications has Nompilo earned?");
  assert.equal(result.matched, true);
  assert.ok(result.answer.some((paragraph) => paragraph.includes("completed DataCamp records")));
  assert.ok(result.answer.some((paragraph) => paragraph.includes("plan to take AI-901")));
  assert.ok(result.evidence.some((source) => source.href === "#certifications"));
});

test("describes the capstone and links its supplied project evidence", () => {
  const result = answerQuestion("What is Nompilo's cloud capstone?");
  assert.equal(result.matched, true);
  assert.ok(result.answer.some((paragraph) => paragraph.includes("existing capstone is FinTrust")));
  assert.ok(result.answer.some((paragraph) => paragraph.includes("1,181 passing Linux tests")));
  assert.ok(result.evidence.some((source) => source.href === "https://github.com/Nompil/fintrust"));
  assert.ok(result.evidence.some((source) => source.href === "https://qzgzopn8o4.execute-api.af-south-1.amazonaws.com/dev/"));
  assert.ok(result.evidence.some((source) => source.label === "Weeks 1-12 learning portfolio" && source.href === "https://github.com/Nompil/fintrust-cloud-portfolio"));
  assert.ok(result.evidence.some((source) => source.href === "https://github.com/Nompil/fintrust/tree/release%2Ffintrust-consolidated-20261016/docs/EVIDENCE/14-presentation-feedback-2026-10-22"));
});

test("does not invent an answer for an unsupported question", () => {
  const result = answerQuestion("What is Nompilo's favourite food?");
  assert.equal(result.matched, false);
  assert.match(result.title, /couldn’t find a direct portfolio match/i);
});

test("Q&A evidence links point to sections in the portfolio", () => {
  const portfolioPaths = [
    path.join(__dirname, "..", "frontend", "index.html"),
    path.join(__dirname, "..", "index.html"),
  ];
  const portfolioPath = portfolioPaths.find((filePath) => fs.existsSync(filePath));
  assert.ok(portfolioPath, "Portfolio HTML should exist beside the backend or under frontend/");
  const html = fs.readFileSync(portfolioPath, "utf8");
  const sectionIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const questions = [
    "What certifications has Nompilo earned?",
    "What did Nompilo learn during the cloud learnership?",
    "What technical skills does Nompilo bring?",
    "How will I explore fairness in machine learning?",
    "What is Nompilo's cloud capstone?",
    "Why is Nompilo suitable for a Systems Analyst role?",
    "What cybersecurity learning is in Nompilo's certification journey?",
    "What software development experience does Nompilo bring?",
    "What makes Nompilo stand out?",
    "What is Nompilo's availability?",
    "What is Nompilo's favourite food?",
  ];

  for (const question of questions) {
    for (const source of answerQuestion(question).evidence) {
      if (source.href.startsWith("#")) {
        assert.ok(sectionIds.has(source.href.slice(1)), `${question} links to missing section ${source.href}`);
      }
    }
  }
});
