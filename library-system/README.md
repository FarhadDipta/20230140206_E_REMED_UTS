# Library System with Geolocation

## Deskripsi
Aplikasi backend sederhana untuk manajemen perpustakaan berbasis REST API.
Aplikasi ini dikembangkan menggunakan Node.js, Express.js, dan Sequelize ORM
dengan database MySQL. Sistem mendukung simulasi role Admin dan User serta
mencatat lokasi (geolocation) saat proses peminjaman buku.

## Tujuan
Proyek ini dibuat untuk memenuhi tugas UCP 1 Mata Kuliah Pengembangan Aplikasi Web.

## Teknologi yang Digunakan
- Node.js
- Express.js
- MySQL
- Sequelize ORM
- Postman

## Struktur Folder
library-system/
├── config
├── controllers
├── middleware
├── models
├── routes
├── validators
├── app.js
├── package.json
└── README.md

## Cara Menjalankan Aplikasi
1. Pastikan MySQL Server sudah berjalan
2. Buat database dengan nama `library_db`
3. Jalankan perintah:
npm install
npm run dev

4. Server berjalan pada port `3000`

## Simulasi Role
- Admin:
- Header: `x-user-role = admin`
- User:
- Header:
 - `x-user-role = user`
 - `x-user-id = 1`

## Endpoint API
### Public
- GET /api/books
- GET /api/books/:id

### Admin
- POST /api/books
- PUT /api/books/:id
- DELETE /api/books/:id

### User
- POST /api/borrow
- GET /api/borrow/history

## Fitur Tambahan
- Validasi input terpisah
- Error handling terpusat
- Riwayat peminjaman user
- Pagination data buku

## Dokumentasi Pengujian
Pengujian API dilakukan menggunakan Postman dengan hasil berhasil (success).