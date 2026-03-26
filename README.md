# PT XYZ Automotive - Sistem Manajemen Inventori

Sistem manajemen inventori internal untuk **PT XYZ Automotive**, sebuah perusahaan otomotif yang menjual kendaraan bekas pakai (seperti SUV, Sedan, dll). Proyek ini dibangun menggunakan arsitektur modern berbasis microservices (Frontend & Backend terpisah).

## 🚀 Teknologi yang Digunakan

### Frontend (`/frontend`)
- **Framework**: Next.js 14+ (App Router)
- **Bahasa**: TypeScript
- **Styling**: Vanilla CSS (Premium Glassmorphism Design)

### Backend (`/backend`)
- **Framework**: NestJS
- **Bahasa**: TypeScript
- **Database**: PostgreSQL (via Docker)
- **ORM**: Prisma 7

---

## 📋 Prasyarat / Prerequisites

Sebelum menjalankan aplikasi, pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org/en/) (v18+)
- [Docker](https://www.docker.com/) & Docker Compose (untuk menjalankan PostgreSQL)
- Node Package Manager (`npm`)

---

## 🛠 Panduan Instalasi & Menjalankan Aplikasi

Aplikasi ini dibagi menjadi dua bagian utama: **Backend** dan **Frontend**. Anda harus menjalankan backend terlebih dahulu.

### 1. Menjalankan Backend (NestJS + PostgreSQL)

Buka terminal baru dan masuk ke direktori `backend`:
```bash
cd backend
```

**Jalankan Database PostgreSQL via Docker:**
```bash
docker compose up -d
```
*(Ini akan menjalankan container Postgres di port 5432).*

**Instal dependensi dan sinkronisasi Prisma:**
```bash
npm install
npx prisma migrate dev
npx prisma generate
```

**Jalankan Server Backend:**
```bash
npm run start:dev
```
*(Server akan berjalan di `http://localhost:3001`)*

### 2. Menjalankan Frontend (Next.js)

Buka terminal baru lagi dan masuk ke direktori `frontend`:
```bash
cd frontend
```

**Instal dependensi:**
```bash
npm install
```

**Jalankan Web Server Frontend:**
```bash
npm run dev
```
*(Aplikasi web akan berjalan di `http://localhost:3000`)*

---

## 🌐 Dokumentasi API Endpoints

Backend berjalan di `http://localhost:3001` dengan endpoint RESTful berikut:

- `GET /products` - Mengambil semua data kendaraan (Mendukung query parameter `?search=merek`)
- `GET /products/:id` - Mengambil detail satu kendaraan berdasarkan ID.
- `POST /products` - Menambahkan kendaraan baru. 
- `PUT /products/:id` - Mengubah kelengkapan data kendaraan.
- `DELETE /products/:id` - Menghapus data kendaraan secara permanen.

### Schema Payload `POST` & `PUT`:
```json
{
  "brand": "Toyota",
  "type": "SUV",
  "stock": 5,
  "price": 450000000,
  "description": "Kondisi mulus 95%, siap pakai."
}
```

---

## 📂 Struktur Proyek Terpenting

```text
product-management/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma        # Definisi tabel PostgreSQL
│   ├── src/
│   │   ├── prisma/              # Modul integrasi database
│   │   ├── products/            # Modul CRUD API Produk
│   │   └── main.ts              # Entry point NestJS
│   ├── docker-compose.yml       # Konfigurasi container DB
│   └── .env                     # Variabel environment (DATABASE_URL)
└── frontend/
    ├── src/
    │   └── app/
    │       ├── globals.css      # Styling Vanilla CSS (Root)
    │       ├── layout.tsx       # Root layout untuk NextJS
    │       ├── page.tsx         # Halaman utama (Tabel Kendaraan)
    │       ├── create/page.tsx  # Halaman formulir penambahan unit
    │       └── edit/[id]/page.tsx # Halaman formulir edit unit
```

## Hak Cipta
Dibuat sepenuhnya untuk kebutuhan demonstrasi sistem **PT XYZ Automotive**.
