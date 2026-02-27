const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const protect = require("../middleware/authMiddleware");


// ✅ ADD EXPENSE (POST) — AS IT IS
router.post("/", protect, async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (!title || !amount || !category) {
      return res.status(400).json({
        message: "Title, amount and category are required",
      });
    }

    const expense = new Expense({
      title,
      amount,
      category, // credit / debit
      date,
      user: req.user.id,
    });

    await expense.save();

    res.status(201).json({
      message: "Expense added successfully ✅",
      expense,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// ✅ GET ALL EXPENSES (GET) — AS IT IS
router.get("/", protect, async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json(expenses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// ✅ GET BALANCE SUMMARY (FINAL – NO CHANGE IN LOGIC)
router.get("/summary", protect, async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id });

    let credit = 0;
    let debit = 0;

    expenses.forEach((item) => {
      if (item.category === "credit") {
        credit += Number(item.amount);
      } 
      if (item.category === "debit") {
        debit += Number(item.amount);
      }
    });

    const balance = credit - debit;

    res.status(200).json({
      credit,
      debit,
      balance,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// 🔧 ONE-TIME FIX: FIX Capital Category (SAFE VERSION)
router.put("/fix-category", protect, async (req, res) => {
  try {
    // Credit → credit
    await Expense.updateMany(
      { user: req.user.id, category: "Credit" },
      { $set: { category: "credit" } }
    );

    // Debit → debit
    await Expense.updateMany(
      { user: req.user.id, category: "Debit" },
      { $set: { category: "debit" } }
    );

    res.status(200).json({
      message: "Category fixed successfully ✅",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;