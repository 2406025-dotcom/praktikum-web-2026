# Praktikum WEB NEXT.js (Pertemuan 8)

Next.js 16 + Prisma ORM + MySQL (Laragon).

## Pindah ke device baru

1. Copy folder project ke device baru (disarankan di bawah folder web Laragon, misalnya `C:\laragon\www\pertemuan_8`).
2. Pastikan Node.js 20+ terpasang.
3. Install dependensi:

   ```bash
   npm install
   ```

4. Nyalakan Laragon dan pastikan MySQL/MariaDB berjalan.
5. Siapkan file environment (jika `.env` belum ada):

   ```bash
   npm run setup
   ```

   Script ini membuat `.env` dari `.env.example` dan mencoba memastikan database MySQL ada.
   Jika Laragon memakai port/password berbeda, edit `.env` lalu jalankan ulang `npm run setup`.

6. Buat tabel database sesuai Prisma contract:

   ```bash
   npm run db:init
   ```

7. Bersihkan cache build lama (opsional, disarankan setelah pindah device):

   ```bash
   rmdir /s /q .next
   ```

8. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

   Buka `http://localhost:3000`.

## Script yang tersedia

- `npm run dev` — jalankan Next.js development server
- `npm run build` — build production
- `npm run start` — jalankan production build
- `npm run lint` — lint kode
- `npm run contract:emit` — regenerasi `contract.json` dan `contract.d.ts`
- `npm run setup` — siapkan `.env` dan database MySQL (Laragon)
- `npm run db:init` — inisialisasi tabel database
- `npm run db:status` — cek status migrasi

## Catatan portabilitas

- `node_modules` dan `.next` tidak perlu (dan tidak seharusnya) ikut dicopy; jalankan `npm install` ulang.
- `.env` tidak ikut dicopy (ada di `.gitignore`); buat ulang dengan `npm run setup`.
- Koneksi MySQL memakai `DATABASE_URL` di `.env`; sesuaikan host/port/user/password jika Laragon di device baru berbeda.
- `next.config.ts`, `prisma.config.ts`, `package.json`, dan `tsconfig.json` tidak perlu disesuaikan.
