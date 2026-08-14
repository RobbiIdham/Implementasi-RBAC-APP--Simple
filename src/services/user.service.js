import { UserModel } from "../models/user.model.js";

export class UserService {
  // akses hanya dapat dilakukan oleh admin
  static async getAllUsers() {
    return await UserModel.findAll();
  }

  static async getUserById(id) {
    const user = await UserModel.findById(id);
    if (!user) {
      throw new Error("User tidak ditemukan");
    }
    return user;
  }

  // rbac admin dapat update semua user sedangkan user hanya dapat update dirinya sendiri
  static async updateUser(targetId, updateData, currentUser) {
    if (currentUser.role !== "admin" && currentUser.id !== parseInt(targetId)) {
      throw new Error(
        "Akses ditolak, anda hanya dapat mengupdate data anda sendiri",
      );
    }
    await this.getUserById(targetId);
    await UserModel.update(targetId, updateData);
    return { id: targetId, ...updateData };
  }

  // rbac admin dapat menghapus semua data user/pengguna sedangkan user hanya dapat menghapus dirinya sendiri

  static async deleteUser(targetId, currentUser) {
    if (currentUser.role !== "admin" && currentUser.id !== parseInt(targetId)) {
      throw new Error("Akses ditolak, anda hanya dapat menghapus data anda");
    }

    await this.getUserById(targetId);
    await UserModel.delete(targetId);
  }
}
