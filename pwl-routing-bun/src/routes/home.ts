// src/routes/home.ts
// Handler untuk route GET /

export function homeHandler(_req: Request): Response {
  const html = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>PWL Routing - Bun.js</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 700px; margin: 60px auto; padding: 20px; background: #f5f5f5; }
        h1 { color: #333; }
        a { display: inline-block; margin: 8px 4px; padding: 10px 20px; background: #4f46e5; color: white; border-radius: 6px; text-decoration: none; }
        a:hover { background: #4338ca; }
        .card { background: white; border-radius: 10px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🚀 PWL Routing dengan Bun.js</h1>
        <p>Selamat datang! Ini adalah contoh implementasi routing menggunakan Bun.js tanpa framework tambahan.</p>
        <h3>Navigasi Tersedia:</h3>
        <a href="/">🏠 Home</a>
        <a href="/about">ℹ️ About</a>
        <a href="/users">👥 Users</a>
        <a href="/users/1">👤 User #1</a>
        <a href="/users/2">👤 User #2</a>
      </div>
    </body>
    </html>
  `;

  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html;charset=utf-8" },
  });
}
