import express from "express";
import User from "../models/User.js"

const router = express.Router();

router.post("/users", async (req, res) => {
  const { username, email } = req.body;
  try {
    if (!username || !email) {
      throw new Error("Username and email are required");
    }
    const user = new User({ username, email });
    await user.save();
    res.status(201).send(user);
  } catch (e) {
    res.status(400).send(e);
  }
});

router.get("/users", async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json({
      data: users,
    });
  } catch (e) {
    res.status(500).send(e);
  }
});

export default router;
