const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("token");

  if (!token) {
    return res.status(401).json({ msg: "Access Denied. No Token Provided" });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verified;

    next();
  } catch (err) {
    return res.status(400).json({ msg: "Invalid Token" });
  }
};