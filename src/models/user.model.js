import { db } from "../config/database.js";

export class UserModel {
  // menambahkan user/pengguna baru
  static async create({ name, email, password, role = "user" }) {
    const [result] = await db.execute(
      "INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)",
      [name, email, password, role],
    );
    return result.insertId;
  }

  // mengambil data berdasarkan email
  static async findByEmail(email) {
    const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return rows[0];
  }

  // mengambil data berdasarkan id
  static async findById(id) {
    const [rows] = await db.execute(
      "SELECT id, name, email, role FROM users WHERE id = ?",
      [id],
    );
    return rows[0];
  }

  // mengambil semua data
  static async findAll() {
    const [rows] = await db.execute(
      "SELECT id, name, email, role, created_at FROM users",
    );
    return rows;
  }

  // update data
  static async update(id, { name, email }) {
    const [result] = await db.execute(
      "UPDATE users SET name = ?, email = ? WHERE id = ?",
      [name, email, id],
    );
    return result.affectedRows > 0;
  }

  // delete data
  static async delete(id) {
    const [result] = await db.execute("DELETE FROM users WHERE id =?", [id]);
    return result.affectedRows > 0;
  }
}
