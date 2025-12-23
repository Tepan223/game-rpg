import { list, put } from "@vercel/blob";
import { NextResponse } from "next/server";

const FILE_NAME = "akun-game.json";
const TOKEN = process.env.BLOB_READ_WRITE_TOKEN;

async function readUsers() {
  try {
    const { blobs } = await list({ token: TOKEN });
    const file = blobs.find(b => b.pathname === FILE_NAME);

    if (!file) return [];

    const res = await fetch(file.url, { cache: "no-store" });
    if (!res.ok) return [];

    return await res.json();
  } catch {
    return [];
  }
}

export async function POST(req) {
  try {
    const { username, email, password } = await req.json();

    if (!username || !email || !password) {
      return NextResponse.json(
        { message: "Data tidak lengkap" },
        { status: 400 }
      );
    }

    const users = await readUsers();

    if (users.find(u => u.username === username)) {
      return NextResponse.json(
        { message: "Username sudah terdaftar" },
        { status: 400 }
      );
    }

    users.push({
      username,
      email,
      password, // ⚠️ plaintext (lihat catatan bawah)
      createdAt: new Date().toISOString()
    });

    await put(
      FILE_NAME,
      JSON.stringify(users, null, 2),
      {
        access: "private",
        token: TOKEN
      }
    );

    return NextResponse.json(
      { message: "Register berhasil" },
      { status: 201 }
    );

  } catch (err) {
    console.error("❌ Register error:", err);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
