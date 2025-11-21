# Database Knowledge

## Instalasi

1. Clone atau unduh file proyek.
2. Navigasi ke direktori proyek.
3. Jalankan perintah berikut untuk menginstal dependensi:

   ```
   npm install
   ```

## Setup

1. Buka `db.js` dan update password database di field `password` agar sesuai dengan setup PostgreSQL Anda. Default diset ke "admin", tapi Anda harus mengubahnya ke password database aktual Anda.

2. Pastikan database PostgreSQL berjalan dan database bernama "tht" ada (atau update field `database` di `db.js` sesuai).

3. Jalankan script seed untuk membuat tabel dan memasukkan data dummy:

   ```
   node seed.js
   ```

   Ini akan membuat tabel berikut:
   - `students`
   - `subjects`
   - `student_scores`

## Menjalankan Aplikasi

Untuk mensimulasikan dan melihat hasil, jalankan script utama:

```
node exam-2.js
```

## Catatan

- Pastikan PostgreSQL berjalan di localhost:5432.
- Aplikasi menggunakan ES modules (`"type": "module"` di package.json).
- Data dummy termasuk 10 siswa dan 3 mata pelajaran dengan skor sampel.

