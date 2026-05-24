# pwl-routing-bun.js

Implementasi **HTTP Routing** menggunakan **Bun.js** built-in server dengan **TypeScript** — tanpa framework tambahan.

## 📁 Struktur Folder

```
pwl-routing-bun.js/
├── src/
│   ├── routes/
│   │   ├── home.ts      → Handler route /
│   │   ├── about.ts     → Handler route /about
│   │   └── users.ts     → Handler route /users dan /users/:id
│   └── router.ts        → Logic routing utama
├── index.ts             → Entry point & Bun server
├── package.json
└── tsconfig.json
```

## 🚀 Cara Menjalankan

### Prasyarat
Pastikan **Bun** sudah terinstall di komputer kamu:
```bash
curl -fsSL https://bun.sh/install | bash
```

### Install & Jalankan
```bash
# Clone repository
git clone https://github.com/Kings-Bilbil/pwl-routing-bun.js.git
cd pwl-routing-bun.js

# Install dependencies
bun install

# Jalankan server (mode normal)
bun start

# Jalankan server (mode development - auto-restart saat file berubah)
bun dev
```

Server akan berjalan di **http://localhost:3000**

## 🛣️ Daftar Route

| Method | Route        | Deskripsi                        | Response  |
|--------|-------------|-----------------------------------|-----------|
| GET    | `/`         | Halaman utama                     | HTML      |
| GET    | `/about`    | Informasi aplikasi                | JSON      |
| GET    | `/users`    | Daftar semua user                 | JSON      |
| GET    | `/users/:id`| Detail user berdasarkan ID        | JSON      |

## 📌 Contoh Response

### GET /users
```json
{
  "success": true,
  "total": 4,
  "data": [
    { "id": 1, "nama": "Budi Santoso", "email": "budi@example.com", ... },
    ...
  ]
}
```

### GET /users/1
```json
{
  "success": true,
  "data": { "id": 1, "nama": "Budi Santoso", "email": "budi@example.com", "jurusan": "Teknik Informatika", "angkatan": 2022 }
}
```

### GET /users/99 (tidak ditemukan)
```json
{
  "success": false,
  "message": "User dengan ID 99 tidak ditemukan"
}
```

## 🧠 Konsep yang Dipelajari

- **Bun.serve()** — built-in HTTP server Bun tanpa library eksternal
- **Routing manual** — mencocokkan URL path ke handler menggunakan kondisi dan regex
- **Dynamic route** — mengambil parameter dari URL (`/users/:id`)
- **HTTP Response** — mengembalikan HTML, JSON, dan status code yang tepat
- **Modularisasi** — memisahkan route handler ke file terpisah

## 📚 Mata Kuliah

Pemrograman Web Lanjut (PWL)
