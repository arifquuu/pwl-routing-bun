// index.ts
// Entry point aplikasi - memulai Bun HTTP Server

import { router } from "./src/router";

const PORT = 3000;

// Bun.serve() adalah built-in HTTP server dari Bun
// Tidak perlu install express atau library apapun!
const server = Bun.serve({
  port: PORT,

  // Fungsi fetch() dipanggil setiap kali ada request masuk
  fetch(req: Request): Response {
    return router(req);
  },
});

console.log("========================================");
console.log(`🚀 Server PWL Routing berjalan!`);
console.log(`📡 URL: http://localhost:${server.port}`);
console.log("========================================");
console.log("Routes yang tersedia:");
console.log("  GET /          → Halaman utama (HTML)");
console.log("  GET /about     → Info aplikasi (JSON)");
console.log("  GET /users     → Daftar semua user (JSON)");
console.log("  GET /users/:id → Detail user by ID (JSON)");
console.log("========================================");
