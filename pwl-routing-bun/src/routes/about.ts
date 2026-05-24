// src/routes/about.ts
// Handler untuk route GET /about

export function aboutHandler(_req: Request): Response {
  const data = {
    aplikasi: "PWL Routing Bun.js",
    deskripsi: "Implementasi HTTP routing menggunakan Bun.js built-in server",
    teknologi: ["Bun.js", "TypeScript", "HTTP"],
    versi: "1.0.0",
    dibuat_oleh: "Mahasiswa PWL",
    tahun: 2024,
  };

  return new Response(JSON.stringify(data, null, 2), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
