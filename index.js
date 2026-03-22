import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/dashboard", dashboardRoutes);

app.use((req, res, next) => {
  const t0 = Date.now();
  console.log(`➡️  ${req.method} ${req.originalUrl}`);
  res.on("finish", () => {
    const ms = Date.now() - t0;
    console.log(
      `⬅️  ${res.statusCode} ${req.method} ${req.originalUrl} (${ms}ms)`
    );
  });
  next();
});

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ Mongo connected");
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`🚀 API listening on :${port}`));
})();
