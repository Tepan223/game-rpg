import { list } from "@vercel/blob";
import { NextResponse } from "next/server";

const FILE_NAME = "akun-game.json";
const TOKEN = process.env.BLOB_READ_WRITE_TOKEN;

// --- CEK TOKEN ---
if (!TOKEN) {
  console.error("❌ ERROR: BLOB_READ_WRITE_TOKEN tidak ada di .env.local");
}

async function readUsersFromBlob() {
  try {
    const { blobs } = await list({ token: TOKEN });

    const file = blobs.find(b => b.pathname === FILE_NAME);
    if (!file) {
      console.log("⚠️ File user belum ada.");
      return [];
    }

    const res = await fetch(file.url, { cache: "no-store" });
    if (!res.ok) return [];

    return await res.json();
  } catch (err) {
    console.error("❌ Gagal membaca Blob:", err);
    return [];
  }
}

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    console.log("===== LOGIN DEBUG =====");
    console.log("Input:", { username, password });

    const users = await readUsersFromBlob();
    console.log("Total user:", users.length);

    const foundUser = users.find(
      u => u.username === username && u.password === password
    );

    if (!foundUser) {
      console.log("❌ Login gagal");
      return NextResponse.json(
        { message: "Username atau Password salah" },
        { status: 401 }
      );
    }

    console.log("✅ Login sukses:", foundUser.username);

    return NextResponse.json(
      {
        message: "Login berhasil",
        user: {
          username: foundUser.username,
          email: foundUser.email
        }
      },
      { status: 200 }
    );

  } catch (err) {
    console.error("❌ Server error:", err);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
