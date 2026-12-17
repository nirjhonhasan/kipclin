import app from "./app.ts";

const port = Number(process.env.PORT) || 8000;

// There is no login yet, so only this computer may connect
app.listen(port, "localhost", (error) => {
  if (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }

  console.log(`KipClin API listening on http://localhost:${port}`);
});
