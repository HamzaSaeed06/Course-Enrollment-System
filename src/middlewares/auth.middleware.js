import jwt from "jsonwebtoken";
import configs from "../config/config.js";

async function verifyUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) return res.status(401).json({ message: "unauthorized" });

  try {
    const decoded = jwt.verify(token, configs.JWT_SECRET);
    console.log(decoded);
    req.user = {
      _id: decoded.id,
      email: decoded.email,
    };
    next();
  } catch {
    res.status(401).json({ message: "invalid token" });
  }
}

export default verifyUser;
