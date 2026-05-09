import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ category: string }> }
) {
  const { category } = await params;

  if (!category) {
    return NextResponse.json({ error: "Kategori diperlukan" }, { status: 400 });
  }

  try {
    const isTerbaru = category.toLowerCase() === "terbaru";
    const apiUrl = isTerbaru 
      ? `${process.env.NEXT_PUBLIC_EXTERNAL_API_URL}/cnn-news`
      : `${process.env.NEXT_PUBLIC_EXTERNAL_API_URL}/cnn-news/${category}`;

    const response = await axios.get(apiUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "application/json",
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
      timeout: 10000,
    });

    // Return data langsung dari API (sudah terfilter)
    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("Category API Error:", error.message);
    return NextResponse.json(
      { error: "Gagal mengambil daftar berita untuk kategori ini" },
      { status: 500 }
    );
  }
}
