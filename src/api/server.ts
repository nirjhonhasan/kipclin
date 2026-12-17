import express from "express";

const app = express();
const port = Number(process.env.PORT) || 8000;

app.use(express.json());

app.get("/api/v1/health", (_req, res) => {
  res.json({ success: true, message: "KipClin API is running" });
});

app.listen(port, (error) => {
  if (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }

  console.log(`KipClin API listening on http://localhost:${port}`);
});
