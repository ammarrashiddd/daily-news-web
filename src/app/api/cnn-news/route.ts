import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_EXTERNAL_API_URL}/cnn-news`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept: "application/json",
          "Accept-Language": "en-US,en;q=0.9",
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
        timeout: 10000,
      }
    );

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("API Proxy Error:", error.message);
    return NextResponse.json(
      { error: "Gagal mengambil daftar berita dari sumber asli" },
      { status: 500 }
    );
  }
}
