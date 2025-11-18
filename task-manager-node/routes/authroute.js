import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import user from "../models/userSchema.js";
import dotenv from 'dotenv';
dotenv.config()

const router = express.Router();
// const SECRET_KEY = "your_secret_key";

router.post('/register', async (req, res) => {
  const { name, age, email, phone, adress, password, role } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await user.create({
      name,
      age,
      email,
      phone,
      adress,
      password: hashedPassword,
      role: role || "user"
    });
    res.json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    res.status(400).json({ message: "Registration error", error: err });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  console.log(req.body)
  const existingUser = await user.findOne({ email });
  if (!existingUser) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, existingUser.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: existingUser._id, email: existingUser.email, role: existingUser.role },
    `${process.env.SECRET_KEY}`,
    { expiresIn: "1h" }
  );
  res.json({ token });
});


// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;
//   const existingUser = await user.findOne({ email });
//   if (!existingUser) return res.status(400).json({ message: "User not found" });

//   const isMatch = await bcrypt.compare(password, existingUser.password);
//   if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//   const token = jwt.sign({ id: existingUser._id }, SECRET_KEY, { expiresIn: "1h" });
//   res.json({ token });
// });


export default router;
