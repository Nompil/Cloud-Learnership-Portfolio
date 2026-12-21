const path = require("node:path");
const express = require("express");
const cors = require("cors");
const { answerQuestion } = require("./profile");

const app = express();
const port = Number(process.env.PORT || 3000);
const frontendPath = path.resolve(__dirname, "..", "frontend");
const allowedOrigins = (process.env.CORS_ORIGIN
  || "http://localhost:3000,http://127.0.0.1:3000,http://localhost:5500,http://127.0.0.1:5500,https://nompil.github.io")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    const error = new Error("This website origin is not allowed by the portfolio API.");
    error.status = 403;
    callback(error);
  },
}));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/ask", (request, response) => {
  const question = request.body?.question;
  if (typeof question !== "string" || !question.trim()) {
    response.status(400).json({ error: "Provide a non-empty question." });
    return;
  }
  if (question.length > 300) {
    response.status(400).json({ error: "Questions must be 300 characters or fewer." });
    return;
  }

  response.json(answerQuestion(question.trim()));
});

app.use("/api", (_request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});

app.use(express.static(frontendPath));

app.use((error, _request, response, _next) => {
  const status = error.status || 500;
  if (status >= 500) {
    console.error(error);
  }
  response.status(status).json({
    error: status === 500 ? "The portfolio API encountered an error." : error.message,
  });
});

app.listen(port, () => {
  console.log(`Portfolio website and API running at http://localhost:${port}`);
});
