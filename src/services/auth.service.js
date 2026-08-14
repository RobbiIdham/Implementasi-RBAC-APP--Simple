import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.model.js";

export class AuthService {
  // register
  static async register({ name, email, password, role }) {
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      throw new Error("Email sudah terdaftar");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    });
    return { id: userId, name, email, role: role || "user" };
  }

  // login
  static async login(email, password) {
    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw new Error("email atau password salah");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("email atau password salah");
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
