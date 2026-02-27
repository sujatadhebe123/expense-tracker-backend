const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// AUTH ROUTES
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// HOME ROUTES ✅
const homeRoutes = require("./routes/home");
app.use("/api/home", homeRoutes);

// EXPENSE ROUTES ✅
const expenseRoutes = require("./routes/expense");
app.use("/api/expenses", expenseRoutes);

app.get("/", (req, res) => {
  res.send("API running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});