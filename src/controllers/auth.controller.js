import { AuthService } from "../services/auth.service.js";

export class AuthController {
  // controller register
  static async register(req, res) {
    try {
      const result = await AuthService.register(req.body);
      res
        .status(201)
        .json({ success: true, message: "Register berhasil", data: result });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // controller login
  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);
      res
        .status(200)
        .json({ success: true, message: "Login berhasil", data: result });
    } catch (error) {
      res.status(401).json({ success: false, message: error.message });
    }
  }
}
