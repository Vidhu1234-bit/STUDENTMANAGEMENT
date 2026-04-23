const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const cleanEmail = email.trim().toLowerCase();

    const oldUser = await User.findOne({ email: cleanEmail });

    if (oldUser) {
      return res.status(400).json({ msg: "User Already Exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email: cleanEmail,
      password: hash
    });

    await user.save();

    res.json({ msg: "Registered Successfully" });

  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const cleanEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return res.status(400).json({ msg: "User Not Found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Wrong Password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    );

    res.json({
      token,
      name: user.name
    });

  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

module.exports = router;