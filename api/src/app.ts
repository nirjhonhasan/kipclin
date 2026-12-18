import express from "express";
import cors from "cors";
import type { ErrorRequestHandler } from "express";
import router from "./routes/index.ts";
import { config } from "./config.ts";

const app = express();
app.use(cors({ origin: config.clientUrl }));
app.use(express.json());



app.get("/", (_req, res) => {
  res.json({ success: true, message: "Welcome to KipClin API" });
});



app.use("/api/v1", router);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});


const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);

  res.status(status).json({
    success: false,
    message: status < 500 ? error.message : "Something went wrong",
  });
};

app.use(errorHandler);

export default app;
