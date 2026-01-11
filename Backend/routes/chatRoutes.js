const express = require("express");
const Message = require("../models/Message");

const router = express.Router();

///////////// For Getting all chat messages //////////
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
