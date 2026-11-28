# 🍲 Coto Ranukaya — Website Restoran Open Source

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748)

Website pemesanan restoran lengkap (customer + dashboard admin) — **open source** dengan brand & data fiksi, siap dipakai sebagai portofolio maupun template dasar untuk usaha kuliner.

> **Catatan:** "Coto Ranukaya" adalah brand fiksi. Semua data bisnis (alamat, telepon, rating, ulasan) adalah dummy dan tidak terafiliasi dengan bisnis manapun.

> ✅ **STATUS: SUDAH DIPERBAIKI & TERVERIFIKASI (28 Nov 2026)**
>
> - **CI GitHub Actions: ✅ SUCCESS** — https://github.com/zackly20/coto-ranukaya-website/actions
> - `package-lock.json` sudah sinkron dengan `package.json` (`npm ci` lolos)
> - Urutan CI diperbaiki: `.env` disalin sebelum install → `prisma generate` → migrate → seed → typecheck → build
> - **Hardening keamanan:** `AUTH_SECRET` wajib (tanpa fallback), `ADMIN_PASSWORD` wajib di production, rate limit login/order/ulasan, kode pesanan memakai RNG kriptografi, security headers (CSP, nosniff, frame deny)
> - **Bug order diperbaiki:** sebelumnya semua checkout gagal (500) karena field `notes` dikirim ke tabel `orders` padahal tidak ada kolomnya; sekarang catatan disimpan per item di `order_items`
> - **Bug homepage diperbaiki:** sebelumnya `/` menampilkan halaman starter Next.js default (`src/app/page.tsx`) karena bertabrakan dengan `app/(customer)/page.tsx`; file default dihapus sehingga homepage restoran sekarang tampil benar
> - `npm run typecheck` ✅ dan `npm run build` ✅ lolos
>
> **Hasil uji keamanan (28 Nov 2026):**
>
> | Pengujian | Hasil |
> |---|---|
> | `GET /api/admin/menus` tanpa login | ✅ 401 |
> | `PATCH /api/admin/settings` tanpa login | ✅ 401 |
> | Login password salah | ✅ 401 |
> | Brute-force login 6× | ✅ attempt ke-6 → 429 (`Retry-After`) |
> | Kirim harga palsu `price: 1` | ✅ total tetap dihitung dari DB (Rp50.000 untuk 2×Rp25.000) |
> | Kode pesanan | ✅ `CR-261128-XXXXXX` (6 digit, RNG kriptografi) |
> | Spam ulasan 6× | ✅ ke-6 → 429 |
> | Security header | ✅ `nosniff`, `DENY`, `Referrer-Policy`, `Permissions-Policy`, CSP |
>
> Silakan pakai repo ini sebagai template dengan mengikuti langkah setup di bawah.

## ✨ Fitur

### Untuk Pelanggan
- 🏠 **Homepage** — hero, layanan, menu andalan, promo, ulasan
- 🍜 **Menu & Detail Menu** — dikelompokkan per kategori, status tersedia/habis
- 🛒 **Keranjang** — ubah jumlah, catatan per item, subtotal otomatis
- 📦 **Checkout** — nama & WhatsApp + 3 jenis pesanan:
  - Makan di tempat (nomor meja)
  - Ambil di tepi jalan (waktu pengambilan)
  - Antar tanpa bertemu (alamat)
- 💰 **Metode bayar** — Bayar di tempat, Transfer, QRIS
- 🔎 **Status pesanan** — lacak dengan nomor pesanan, timeline real-time (polling)
- ⭐ **Ulasan** — tulis ulasan (moderasi admin sebelum tampil)
- 🖼️ **Galeri, Promo, Tentang, Lokasi, Kontak** (WhatsApp & telepon)
- 🟢 **Status Buka/Tutup** dihitung otomatis dari jam operasional di database

### Untuk Admin (`/admin`)
- 📊 Dashboard ringkasan (omzet hari ini, pesanan aktif)
- 🧾 Manajemen pesanan — ubah status, tandai lunas, detail item
- 🍜 CRUD Menu & Kategori
- 🏷️ Manajemen promo (aktif/nonaktif)
- ⭐ Moderasi ulasan
- 🖼️ Manajemen galeri
- ⚙️ Pengaturan informasi restoran & jam operasional 7 hari

## 🚀 Memulai

**Prasyarat:** Node.js ≥ 20 dan npm.

### 1. Clone & masuk ke folder aplikasi

```bash
git clone https://github.com/zackly20/coto-ranukaya-website.git
cd coto-ranukaya-website/web   # semua kode ada di folder web/
```

### 2. Buat file `.env` (WAJIB)

```bash
cp .env.example .env
```

Lalu edit `.env` dan isi dua nilai berikut:

| Variabel | Cara membuat | Keterangan |
|---|---|---|
| `AUTH_SECRET` | `openssl rand -base64 48` | Wajib minimal 32 karakter. Tanpa ini aplikasi **akan error** (tidak ada fallback). |
| `ADMIN_PASSWORD` | password kuat pilihan Anda | Wajib di production. Jika kosong di lokal, seed pakai `admin123`. |
| `DATABASE_URL` | `"file:./dev.db"` | SQLite, relatif terhadap folder `prisma/`. |

Contoh `.env`:

```env
AUTH_SECRET=" hasil openssl rand -base64 48 "
DATABASE_URL="file:./dev.db"
ADMIN_PASSWORD=" password-kuat-anda "
```

> ⚠️ **Jangan commit `.env` ke Git.** File ini sudah masuk `.gitignore`.

### 3. Install & setup database

```bash
npm install          # atau npm ci (lockfile sudah sinkron)
npx prisma generate  # generate Prisma Client
npm run db:setup     # migrate + seed (menu, promo, ulasan, admin)
npm run images       # generate 16 gambar SVG placeholder
```

Atau sekali jalan:

```bash
npm install && npx prisma generate && npm run setup
```

### 4. Jalankan

```bash
npm run dev
```

Buka **http://localhost:3000** — dashboard admin di **/admin**.

| Akun | Nilai |
|---|---|
| Email admin | `admin@cotoranukaya.com` |
| Password | nilai `ADMIN_PASSWORD` di `.env` (default lokal: `admin123`) |

### 5. Verifikasi (opsional, disarankan)

```bash
npm run typecheck   # cek TypeScript
npm run build       # build produksi
npm run lint        # ESLint
```

Semua perintah di atas sudah lolos di repo ini.

> ⚠️ Ganti kredensial default sebelum dipakai sungguhan. Untuk produksi, `ADMIN_PASSWORD` dan `AUTH_SECRET` **wajib** diisi, aktifkan HTTPS, dan simpan `.env` di luar repository.

### Perintah yang tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Build & produksi |
| `npm run typecheck` | Cek TypeScript |
| `npm run lint` | ESLint |
| `npm run db:setup` | Migrasi + seed database |
| `npm run db:studio` | Prisma Studio (lihat data) |
| `npm run images` | Regenerate gambar SVG placeholder |

## 🛠️ Tech Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** — UI mobile-first, warm & food-focused
- **Prisma + SQLite** — mudah dijalankan di mana saja; migrasi ke PostgreSQL hanya dengan ganti `datasource`
- **Autentikasi admin** — bcrypt + JWT httpOnly cookie (`jose`)

## 📁 Struktur

```
web/
├── prisma/
│   ├── schema.prisma        # 10 model: users, menus, orders, dst.
│   ├── seed.ts              # data awal (menu, promo, ulasan, admin)
│   └── migrations/
├── public/images/           # ilustrasi SVG placeholder
├── scripts/gen-images.js    # generator gambar placeholder
└── src/
    ├── app/
    │   ├── (customer)/      # 12 halaman publik
    │   ├── admin/           # dashboard (dilindungi login)
    │   └── api/             # REST API + guard admin
    ├── components/
    └── lib/                 # db, auth, settings, format
```

## 🔒 Keamanan

- Password di-hash bcrypt (12 round). `ADMIN_PASSWORD` **wajib** di-set saat seed production; default `admin123` hanya untuk lokal
- `AUTH_SECRET` **wajib** minimal 32 karakter — tidak ada fallback hardcoded, aplikasi akan gagal jika tidak di-set
- Sesi JWT httpOnly + `sameSite=lax` + `secure` di production, masa berlaku 7 hari
- Semua API admin diverifikasi server-side via `getAdmin()` (401 tanpa sesi)
- Rate limit in-memory: login 5/15 menit, order 10/10 menit, ulasan 5/10 menit per IP (429 + `Retry-After`)
- Kode pesanan `CR-YYMMDD-XXXXXX` memakai RNG kriptografi (`node:crypto.randomInt`), bukan `Math.random()`
- Harga pesanan dihitung ulang dari database (tidak percaya harga dari klien)
- Query parameterized via Prisma (anti SQL injection), output di-escape React (anti XSS)
- Validasi tipe & pembatasan panjang input di semua endpoint
- Security header: `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, CSP

> ⚠️ **Sebelum dipakai sungguhan:**
> 1. Generate `AUTH_SECRET`: `openssl rand -base64 48`, lalu isi `.env`
> 2. Set `ADMIN_PASSWORD` yang kuat sebelum `npm run db:setup`
> 3. Ganti kredensial default di `prisma/seed.ts` & `.env`
> 4. Rate limber yang dipakai **in-memory per-proses**. Untuk deploy multi-instance/serverless, ganti ke Redis/Upstash agar kuota terbagi.
> 5. Simpan `.env` di luar repository dan aktifkan HTTPS (cookie `secure` otomatis di production).

## 🗺️ Roadmap / Ide Kontribusi

Mudah memulai (good first issue):
- [ ] Upload gambar asli dari dashboard admin
- [ ] Notifikasi WhatsApp saat status pesanan berubah
- [ ] Riwayat pesanan by nomor WhatsApp

Menengah:
- [ ] Integrasi payment gateway (Midtrans/Xendit)
- [ ] Laporan penjualan + grafik di dashboard
- [ ] Voucher & paket makanan

Lanjutan:
- [ ] Akun pelanggan + loyalty point
- [ ] Multi-cabang, PWA

## 📋 Latar Belakang

Proyek ini diimplementasikan dari sebuah PRD (Product Requirements Document) website restoran yang bersifat privat — brand dalam website di-fiksikan menjadi "Coto Ranukaya" agar tidak terafiliasi dengan bisnis manapun.

## 🤝 Kontribusi

Kontribusi sangat welcome! Lihat [CONTRIBUTING.md](CONTRIBUTING.md) untuk panduan setup dan alur pull request. Harap patuhi [Kode Etik](CODE_OF_CONDUCT.md).

## 📄 Lisensi

Didistribusikan under [MIT License](LICENSE) — bebas digunakan untuk proyek pribadi maupun komersial.
