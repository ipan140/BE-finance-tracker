# Finance Tracker API

Backend **Modular Monolith** dengan **Clean Layered Architecture (N-Tier)** menggunakan **Bun**, **Elysia**, **Prisma**, dan **PostgreSQL**.

## Arsitektur

```text
src/
├── index.ts                # Entry point (Elysia, CORS, Swagger, Cron, Route Groups)
├── shared/
│   ├── database.ts         # Koneksi Prisma + PostgreSQL adapter
│   └── cache.ts            # In-memory TTL cache
├── jobs/
│   └── fetch-prices.job.ts # @elysiajs/cron untuk sinkronisasi harga aset harian
└── modules/
    ├── auth/               # JWT Auth (register, login, me, authGuard)
    ├── dashboard/          # Ringkasan pemasukan, pengeluaran & top kategori
    ├── portfolio/          # Ringkasan & manajemen aset (emas, saham, reksa dana)
    ├── transactions/       # API pemasukan & pengeluaran
    └── webhooks/           # Endpoint penerima notifikasi mutasi bank/e-wallet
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
   Salin `.env.example` menjadi `.env` lalu sesuaikan `DATABASE_URL` dan `JWT_SECRET`:
   ```bash
   cp .env.example .env
   ```

3. **Generate Prisma Client & Migrasi Database:**
   ```bash
   bunx prisma generate
   bunx prisma migrate dev --name init
   ```

4. **Jalankan server development:**
   ```bash
   bun run dev
   ```

## Dokumentasi API (Swagger / Scalar)

Setelah server berjalan, buka browser ke:
- **Swagger UI:** `http://localhost:3000/swagger`
- **Health Check:** `http://localhost:3000/health`

## Endpoint Utama (`/api/v1`)

| Method | Endpoint | Auth | Deskripsi |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Registrasi user baru |
| `POST` | `/auth/login` | Public | Login & mendapatkan JWT |
| `GET` | `/auth/me` | Bearer JWT | Profil user saat ini |
| `GET` | `/dashboard` | Bearer JWT | Ringkasan cashflow & top pengeluaran |
| `GET` | `/transactions` | Bearer JWT | Daftar transaksi (pagination & filter) |
| `POST` | `/transactions` | Bearer JWT | Tambah transaksi manual |
| `GET` | `/portfolio` | Bearer JWT | Ringkasan nilai aset & PnL |
| `POST` | `/portfolio/assets` | Bearer JWT | Tambah/update aset portofolio |
| `POST` | `/webhooks/bank-mutation` | Public | Terima notifikasi mutasi bank/e-wallet |
