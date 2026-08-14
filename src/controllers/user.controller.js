import { UserService } from "../services/user.service.js";

export class UserController {
  static async getAll(req, res) {
    try {
      const users = await UserService.getAllUsers();
      res.status(200).json({ success: true, data: users });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const user = await UserService.getUserById(req.params.id);
      res.status(200).json({ success: true, data: user });
    } catch (error) {
      res.status(404).json({ success: false, message: error.message });
    }
  }

  static async update(req, res) {
    try {
      const updateUser = await UserService.updateUser(
        req.params.id,
        req.body,
        req.user,
      );
      res.status(200).json({
        success: true,
        message: "Data berhasil diupdate",
        data: updateUser,
      });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async delete(req, res) {
    try {
      await UserService.deleteUser(req.params.id, req.user);
      res.status(200).json({ success: true, message: "Data berhasil dihapus" });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}
