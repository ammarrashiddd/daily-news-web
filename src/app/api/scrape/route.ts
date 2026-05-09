import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import * as cheerio from "cheerio";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "URL diperlukan" }, { status: 400 });
  }

  try {
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });
    const $ = cheerio.load(data);

    $(".ad-label, .ads-wrapper, script, style").remove();

    let paragraphs: string[] = [];
    $(".detail-text p").each((_, el) => {
      const text = $(el).text().trim();
      if (
        text &&
        !text.includes("ADVERTISEMENT") &&
        !text.includes("SCROLL TO CONTINUE WITH CONTENT")
      ) {
        paragraphs.push(text);
      }
    });

    return NextResponse.json({ fullContent: paragraphs.join("\n\n") });
  } catch (error: any) {
    console.error("Scrape Error:", error.message);
    return NextResponse.json(
      { error: "Gagal mengambil konten berita" },
      { status: 500 }
    );
  }
}
