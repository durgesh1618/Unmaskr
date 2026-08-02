const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const analyzeRoutes = require("./routes/analyzeRoutes");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const scanRoutes = require("./routes/scanRoutes");

dotenv.config();

const app = express();

connectDB();

app.use("/api/scans", scanRoutes);
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/analyze", analyzeRoutes);

app.get("/", (req, res) => {
  res.send("Unmaskr Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});