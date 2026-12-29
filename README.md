# Finance Tracker API (FinTrack BE)

Backend **Modular Monolith** dengan **Clean Layered Architecture (N-Tier)** menggunakan **Bun**, **Elysia**, **Prisma**, dan **PostgreSQL**.

## Arsitektur

```text
src/
├── index.ts                    # Entry point (Elysia, CORS, Swagger, Cron, Route Groups)
├── shared/
│   ├── database.ts             # Koneksi Prisma + PostgreSQL adapter
│   └── cache.ts                # In-memory TTL cache
├── jobs/
│   ├── fetch-prices.job.ts     # @elysiajs/cron untuk sinkronisasi harga aset harian (placeholder)
│   └── process-recurring.job.ts# @elysiajs/cron untuk mencatat transaksi rutin bulanan
└── modules/
    ├── auth/                   # JWT Auth (register, login, me, authGuard)
    ├── budgets/                # Batas anggaran bulanan per kategori (CRUD)
    ├── dashboard/              # Ringkasan pemasukan, pengeluaran & top kategori
    ├── portfolio/              # Ringkasan & manajemen aset (emas, saham, reksadana) (CRUD)
    ├── recurring/              # Aturan transaksi rutin bulanan (CRUD)
    ├── savings-goals/          # Target tabungan & progress deposit (CRUD)
    ├── transactions/           # API uang masuk/keluar, saldo & export CSV (CRUD)
    └── webhooks/               # Endpoint penerima notifikasi mutasi bank/e-wallet
```

Setiap modul mengikuti pemisahan lapisan:
`*.routes.ts` → `*.controller.ts` → `*.service.ts` → `*.repository.ts` → `*.schema.ts`

## Tech Stack

- **Runtime:** Bun
- **Framework:** Elysia (`@elysiajs/cors`, `@elysiajs/jwt`, `@elysiajs/swagger`, `@elysiajs/cron`)
- **Database:** PostgreSQL + Prisma 7 (`@prisma/adapter-pg`)

## Menjalankan Proyek

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Konfigurasi environment:**
   Buat file `.env` lalu sesuaikan `DATABASE_URL` dan `JWT_SECRET` (serta `PORT` jika port `3000` sedang dipakai):
   ```env
   DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/finance_tracker"
   JWT_SECRET="rahasia-jwt-anda"
   PORT=3001
   ```

3. **Generate Prisma Client & Sinkronisasi Database:**
   ```bash
   bun run prisma generate
   bun run prisma db push
   ```

4. **Jalankan server development:**
   ```bash
   bun run dev
   ```

## Dokumentasi API (Swagger / Scalar)

Setelah server berjalan (misal di port `3001`), buka browser ke:
- **Swagger UI:** `http://localhost:3001/docs`
- **Health Check:** `http://localhost:3001/health`

## Endpoint Utama (`/api/v1`)

| Method | Endpoint | Auth | Deskripsi |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Registrasi user baru & dapatkan JWT |
| `POST` | `/auth/login` | Public | Login & dapatkan JWT |
| `GET` | `/auth/me` | Bearer JWT | Profil user saat ini |
| `GET` | `/dashboard` | Bearer JWT | Ringkasan cashflow & top pengeluaran |
| `GET` | `/transactions` | Bearer JWT | Daftar transaksi (filter, search & pagination) |
| `POST` | `/transactions` | Bearer JWT | Tambah transaksi manual (uang masuk/keluar) |
| `PATCH` | `/transactions/:id` | Bearer JWT | Edit data transaksi |
| `DELETE` | `/transactions/:id` | Bearer JWT | Hapus transaksi |
| `GET` | `/transactions/balance` | Bearer JWT | Ringkasan total uang masuk, keluar & saldo |
| `GET` | `/transactions/export` | Bearer JWT | Export riwayat transaksi ke CSV |
| `GET` | `/budgets` | Bearer JWT | Daftar anggaran bulanan & pemakaiannya |
| `POST` | `/budgets` | Bearer JWT | Buat/update batas anggaran kategori |
| `PATCH` | `/budgets/:id` | Bearer JWT | Edit batas anggaran |
| `DELETE` | `/budgets/:id` | Bearer JWT | Hapus anggaran |
| `GET` | `/savings-goals` | Bearer JWT | Daftar target tabungan & progress |
| `POST` | `/savings-goals` | Bearer JWT | Buat target tabungan baru |
| `POST` | `/savings-goals/:id/deposit` | Bearer JWT | Tambah saldo ke target tabungan |
| `PATCH` | `/savings-goals/:id` | Bearer JWT | Edit target tabungan |
| `DELETE` | `/savings-goals/:id` | Bearer JWT | Hapus target tabungan |
| `GET` | `/recurring` | Bearer JWT | Daftar aturan transaksi rutin bulanan |
| `POST` | `/recurring` | Bearer JWT | Buat aturan transaksi rutin bulanan |
| `PATCH` | `/recurring/:id` | Bearer JWT | Edit aturan transaksi rutin |
| `DELETE` | `/recurring/:id` | Bearer JWT | Hapus aturan transaksi rutin |
| `GET` | `/portfolio` | Bearer JWT | Ringkasan nilai aset & unrealized PnL |
| `POST` | `/portfolio/assets` | Bearer JWT | Tambah/update aset portofolio |
| `PATCH` | `/portfolio/assets/:id` | Bearer JWT | Edit aset portofolio |
| `DELETE` | `/portfolio/assets/:id` | Bearer JWT | Hapus aset portofolio |
| `POST` | `/webhooks/bank-mutation` | Public | Terima notifikasi mutasi bank/e-wallet |

> **Catatan Portfolio:** Method `syncMarketPrices()` di [portfolio.service.ts](./src/modules/portfolio/portfolio.service.ts) saat ini masih berupa placeholder; harga aset diinput/diperbarui melalui endpoint CRUD portofolio sampai API pasar eksternal (misal Twelve Data / Yahoo Finance) diintegrasikan.
