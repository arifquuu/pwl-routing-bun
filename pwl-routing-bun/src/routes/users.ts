// src/routes/users.ts
// Handler untuk route GET /users dan GET /users/:id

// Data dummy pengguna (simulasi database)
const users = [
  { id: 1, nama: "Budi Santoso", email: "budi@example.com", jurusan: "Teknik Informatika", angkatan: 2022 },
  { id: 2, nama: "Siti Rahayu", email: "siti@example.com", jurusan: "Sistem Informasi", angkatan: 2021 },
  { id: 3, nama: "Ahmad Fauzi", email: "ahmad@example.com", jurusan: "Teknik Informatika", angkatan: 2023 },
  { id: 4, nama: "Dewi Lestari", email: "dewi@example.com", jurusan: "Manajemen Informatika", angkatan: 2022 },
];

// Handler GET /users → tampilkan semua user
export function getAllUsersHandler(_req: Request): Response {
  const response = {
    success: true,
    total: users.length,
    data: users,
  };

  return new Response(JSON.stringify(response, null, 2), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// Handler GET /users/:id → tampilkan user berdasarkan ID
export function getUserByIdHandler(_req: Request, id: string): Response {
  const userId = parseInt(id);

  // Validasi: pastikan ID adalah angka yang valid
  if (isNaN(userId)) {
    return new Response(
      JSON.stringify({ success: false, message: "ID tidak valid, harus berupa angka" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const user = users.find((u) => u.id === userId);

  // Jika user tidak ditemukan, kembalikan 404
  if (!user) {
    return new Response(
      JSON.stringify({ success: false, message: `User dengan ID ${userId} tidak ditemukan` }),
      { status: 404, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({ success: true, data: user }, null, 2),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
