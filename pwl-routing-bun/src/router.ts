// src/router.ts
// Router utama: mencocokkan URL yang masuk ke handler yang sesuai

import { homeHandler } from "./routes/home";
import { aboutHandler } from "./routes/about";
import { getAllUsersHandler, getUserByIdHandler } from "./routes/users";

// Fungsi utama router yang dipanggil oleh Bun server
export function router(req: Request): Response {
  const url = new URL(req.url);
  const path = url.pathname;
  const method = req.method;

  console.log(`[${new Date().toLocaleTimeString()}] ${method} ${path}`);

  // =====================
  // Definisi Route-Route
  // =====================

  // GET / → Home
  if (method === "GET" && path === "/") {
    return homeHandler(req);
  }

  // GET /about → About (JSON info aplikasi)
  if (method === "GET" && path === "/about") {
    return aboutHandler(req);
  }

  // GET /users → Daftar semua user
  if (method === "GET" && path === "/users") {
    return getAllUsersHandler(req);
  }

  // GET /users/:id → Detail satu user berdasarkan ID
  // Pola: /users/ diikuti angka atau string
  const userDetailMatch = path.match(/^\/users\/(.+)$/);
  if (method === "GET" && userDetailMatch) {
    const id = userDetailMatch[1]; // Ambil segment ID dari URL
    return getUserByIdHandler(req, id);
  }

  // === Fallback: Route tidak ditemukan (404) ===
  return new Response(
    JSON.stringify({
      success: false,
      status: 404,
      message: `Route '${path}' tidak ditemukan`,
      routes_tersedia: ["/", "/about", "/users", "/users/:id"],
    }, null, 2),
    {
      status: 404,
      headers: { "Content-Type": "application/json" },
    }
  );
}
