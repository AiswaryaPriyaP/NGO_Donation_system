const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");

const app = express();

/* ---------- GLOBAL MIDDLEWARE ---------- */
app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);

/* ---------- HEALTH CHECK ---------- */
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is healthy" });
});

/* ---------- ROUTES ---------- */
app.get("/", (req, res) => {
  res.json({ message: "NGO Donation Backend API" });
});

module.exports = app;
const { authenticate } = require("./middleware/auth.middleware");

app.get("/api/protected", authenticate, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user
  });
});
