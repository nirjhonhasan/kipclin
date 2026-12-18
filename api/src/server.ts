import app from "./app.ts";
import { connectToMongoDB, createIndexes } from "./db.ts";

const port = Number(process.env.PORT) || 8000;

try {
  await connectToMongoDB();
  await createIndexes();
} catch (err) {
  console.error("Could not connect to MongoDB:", err);
  process.exit(1);
}

// There is no login yet, so only this computer may connect
app.listen(port, "localhost", () => {
  console.log(`KipClin API listening on http://localhost:${port}`);
});
