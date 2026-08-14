# Express.js Multi-Role Auth & User Management API (MVC Architecture)

![Node.js](https://img.shields.io/badge/Node.js-v22+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-v4+-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-v8+-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Protected-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

RESTful API backend siap produksi (*production-ready*) yang dibangun menggunakan **Node.js**, **Express.js**, dan **MySQL**. Aplikasi ini menerapkan **4-Tier Layered Architecture (MVC Lanjutan)** serta dilengkapi fitur **Autentikasi JWT (JSON Web Token)** dan **Role-Based Access Control (RBAC)** untuk memisahkan hak akses antara `admin` dan `user`.

---

## Arsitektur Sistem (4-Tier Layered MVC)

Aplikasi ini memisahkan tanggung jawab kode (*Separation of Concerns*) ke dalam 4 lapisan utama demi keamanan, kemudahan perawatan, dan skalabilitas:

```text
┌──────────────────────────────────────────────────────────┐
│                   HTTP Request (Postman/Client)          │
└────────────────────────────┬─────────────────────────────┘
                             │
                             ▼
┌──────────────────────────────────────────────────────────┐
│ 1. Routes Layer (src/routes)                             │
│    Pintu gerbang yang memetakan URL HTTP.                │
└────────────────────────────┬─────────────────────────────┘
                             │
                             ▼
┌──────────────────────────────────────────────────────────┐
│ 2. Controller Layer (src/controllers)                    │
│    Menerima req, memanggil service, mengembalikan res.   │
└────────────────────────────┬─────────────────────────────┘
                             │
                             ▼
┌──────────────────────────────────────────────────────────┐
│ 3. Service Layer (src/services)                          │
│    Otak bisnis: Aturan otorisasi RBAC & Hashing Password.│
└────────────────────────────┬─────────────────────────────┘
                             │
                             ▼
┌──────────────────────────────────────────────────────────┐
│ 4. Model Layer (src/models)                              │
│    Gudang data: Eksekusi SQL via Prepared Statements.    │
└────────────────────────────┬─────────────────────────────┘
                             │
                             ▼
┌──────────────────────────────────────────────────────────┐
│                   MySQL Database Server                  │
└──────────────────────────────────────────────────────────┘
Analogi Gedung Perusahaan 
ModernDatabase (MySQL): Arsip/Brankas Pusat penyimpanan dokumen.Model Layer: Petugas Arsiparis yang mengambil/menulis dokumen menggunakan Prepared Statements agar aman dari SQL Injection.Service Layer: Direktur Operasional yang mengecek aturan bisnis (misal: "Apakah user biasa ini mau mengedit datanya sendiri atau orang lain?").Controller Layer: Resepsionis yang menerima berkas tamu (HTTP Request) dan memberikan balasan resmi (HTTP Response JSON).Middleware Guard: Satpam Gedung yang memeriksa Token JWT dan warna ID-Card (Role: Admin vs User). Fitur Utama & Matriks Hak Akses (RBAC)Fitur / ActionEndpointUser Biasa (user)Administrator (admin)Register & Login/api/auth/* Monitoring All UsersGET /api/users(403 Forbidden)Get User DetailGET /api/users/:id Update User DataPUT /api/users/:id (Hanya data milik sendiri) (Bisa ubah data siapa saja)Delete User AccountDELETE /api/users/:id (Hanya akun milik sendiri) (Bisa hapus akun siapa saja) Struktur DirektoriPlaintextmy-rbac-app/

├── node_modules/
├── src/
│   ├── config/
│   │   └── database.js      # Koneksi Connection Pool MySQL
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   ├── middlewares/
│   │   └── auth.middleware.js # Middleware JWT & Role Authorization Guard
│   ├── models/
│   │   └── user.model.js    # Kueri SQL (Prepared Statements)
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── user.routes.js
│   ├── services/
│   │   ├── auth.service.js
│   │   └── user.service.js  # Business Logic & Otorisasi Kepemilikan
│   └── server.js            # Entry Point Server Express
├── .env                     # Variabel Lingkungan Rahasia
├── package.json
└── README.md

 Memulai (Getting Started)1. Prasyarat SistemPastikan komputer Anda telah terpasang:Node.js (Versi v18 LTS atau terbaru)MySQL Server (XAMPP / Laragon / Native MySQL)Client API seperti Postman / Insomnia / Thunder Client2. Instalasi ProyekKloning repository ini dan install
 dependensinya:Bashgit clone [https://github.com/USERNAME_KAMU/NAMA_REPOSITORY_KAMU.git](https://github.com/USERNAME_KAMU/NAMA_REPOSITORY_KAMU.git)

cd NAMA_REPOSITORY_KAMU
npm install

3. Konfigurasi Database MySQLJalankan perintah SQL berikut di klien MySQL Anda (phpMyAdmin / DBeaver / Terminal):SQLCREATE DATABASE IF NOT EXISTS db_rbac_mvc;
USE db_rbac_mvc;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

4. Setup Environment Variable (.env)Buat file .env di folder terluar (root directory), lalu sesuaikan kredensial database Anda:Cuplikan kodePORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=db_rbac_mvc
JWT_SECRET=rahasia_super_aman_fullstack_2026

5. Menjalankan ServerJalankan server dalam mode pengembangan (Development Mode) menggunakan Nodemon:Bashnpm run dev
Jika berhasil, terminal akan menampilkan: Server berjalan di http://localhost:8000 Dokumentasi Endpoint API (Postman)A. Endpoint Autentikasi (/api/auth)

1. Register User BaruHTTP Method: POSTURL: http://localhost:8000/api/auth/registerHeaders: Content-Type: application/jsonBody (JSON):JSON{
  "name": "Budi Santoso",
  "email": "budi@mail.com",
  "password": "user123456",
  "role": "user"
}
2. Login UserHTTP Method: POSTURL: http://localhost:8000/api/auth/loginHeaders: Content-Type: application/jsonBody (JSON):JSON{
  "email": "budi@mail.com",
  "password": "user123456"
}
Response Sukses (200 OK):JSON{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": { "id": 2, "name": "Budi Santoso", "email": "budi@mail.com", "role": "user" }
  }
}

B. Endpoint Manajemen User & CRUD (/api/users) Catatan Keamanan: Seluruh endpoint ini membutuhkan Header Autentikasi:Key: AuthorizationValue: Bearer <TOKEN_JWT_DARI_LOGIN>1. Monitoring All Users (Khusus Admin)HTTP Method: GETURL: http://localhost:8000/api/usersAkses: Restricted (admin only). user biasa akan menerima status 403 Forbidden.2. Get User By IDHTTP Method: GETURL: http://localhost:8000/api/users/:id3. Update User DataHTTP Method: PUTURL: http://localhost:8000/api/users/:idBody (JSON):JSON{
  "name": "Budi Santoso Updated",
  "email": "budi_baru@mail.com"
}
Aturan Otorisasi: User biasa hanya diperbolehkan mengubah data dengan ID miliknya sendiri. Jika mencoba mengubah data ID pengguna lain, server mengembalikan status 400 Bad Request.4. Delete User AccountHTTP Method: DELETEURL: http://localhost:8000/api/users/:idAturan Otorisasi: User biasa hanya dapat menghapus akun miliknya sendiri. Admin memiliki akses penuh menghapus akun pengguna manapun. Standar Keamanan AplikasiSQL Injection Prevention: Penggunaan Prepared Statements (?) melalui mysql2/promise memastikan input pengguna dipisahkan secara ketat dari sintaks kueri SQL.Password Hashing: Password dienkripsi menggunakan algoritma bcryptjs sebelum disimpan ke dalam database.Stateless Token-Based Authentication: Penggunaan jsonwebtoken (JWT) untuk memverifikasi identitas pengguna tanpa menyimpan sesi di memori server.Environment Isolation: Menyimpan kredensial sensitif di dalam file .env yang tidak diikutsertakan ke repositori publik via .gitignore. 

Penulis / AuthorNama: Robbi IDham Fawaid