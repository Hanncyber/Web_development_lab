const express = require("express");
const cors = require("cors");
const courseRouter = require("./routes/courseRouter");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/courses", courseRouter);

module.exports = app;
