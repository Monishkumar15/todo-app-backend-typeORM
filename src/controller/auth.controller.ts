import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/data-source";
import { User } from "../entity/User";
import { generateToken } from "../utils/jwt";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Required fields
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 2️⃣ Email format
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // 3️⃣ Password length
    if (password.length < MIN_PASSWORD_LENGTH) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const repo = AppDataSource.getRepository(User);

    // 4️⃣ Duplicate email
    const existingUser = await repo.findOneBy({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    // 5️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = repo.create({
      email,
      password: hashedPassword,
    });

    await repo.save(user);

    // 6️⃣ 201 Created (no password in response)
    return res.status(201).json({
      message: "User registered successfully",
    });

  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Required fields
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const repo = AppDataSource.getRepository(User);

    const user = await repo.findOneBy({ email });

    // 2️⃣ Same error for wrong email or password (security)
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 3️⃣ JWT → userId only + expiry
    const token = generateToken(user.id);

    return res.status(200).json({ token });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

