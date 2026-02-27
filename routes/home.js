const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

router.get("/", protect, (req, res) => {
  res.json({
    message: "Welcome to Home Page 🎉",
    userId: req.user.id,
  });
});

module.exports = router;