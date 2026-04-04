import express from "express";
import axios from "axios";
import * as cheerio from "cheerio";
import cors from "cors";

const app = express();

// 1. IZINKAN CORS UNTUK SEMUA (Agar Vercel bisa akses)
app.use(cors());

app.get("/scrape", async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).send("URL diperlukan");

  try {
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });
    const $ = cheerio.load(data);

    // Hapus elemen iklan atau teks sampah sebelum mengambil paragraf
    $(".ad-label, .ads-wrapper, script, style").remove();

    let paragraphs = [];
    $(".detail-text p").each((_, el) => {
      const text = $(el).text().trim();

      // Filter teks yang tidak diinginkan (seperti ADVERTISEMENT)
      if (
        text &&
        !text.includes("ADVERTISEMENT") &&
        !text.includes("SCROLL TO CONTINUE WITH CONTENT")
      ) {
        paragraphs.push(text);
      }
    });

    res.json({ fullContent: paragraphs.join("\n\n") });
  } catch (error) {
    console.error("Scrape Error:", error.message);
    res.status(500).json({ error: "Gagal mengambil konten berita" });
  }
});

// 2. GANTI PORT MENJADI DINAMIS (WAJIB UNTUK RENDER)
const PORT = process.env.PORT || 10000;

// 3. LISTEN PADA 0.0.0.0 (WAJIB UNTUK CLOUD DEPLOYMENT)
app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server Proxy jalan di port ${PORT}`),
);
