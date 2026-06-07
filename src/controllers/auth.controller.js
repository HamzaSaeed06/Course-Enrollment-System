import studentModel from "../models/student.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import configs from "../config/config.js";

const generateToken = (id, email) => {
  return jwt.sign({ id, email }, configs.JWT_SECRET, {
    expiresIn: "1d",
  });
};

async function signup(req, res) {
  try {
    const { name, email, phone, password } = req.body;

    const exists = await studentModel.findOne({ email });

    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await studentModel.create({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    const token = generateToken(student._id, student.email);

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
    });

    res.json({
      id: student._id,
      name: student.name,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const student = await studentModel.findOne({ email });

    if (!student) {
      return res.status(404).json({ message: "User not found" });
    }

    const matchPassword = await bcrypt.compare(password, student.password);

    if (!matchPassword) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = generateToken(student._id, student.email);

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
    });

    res.json({
      id: student._id,
      name: student.name,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
    });
  }
}

async function logout(req, res) {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "strict",
    });

    res.json({
      message: "Logged out successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
}

export { signup, login, logout };
