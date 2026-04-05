import express from "express";
import axios from "axios";
import * as cheerio from "cheerio";
import cors from "cors";

const app = express();

// 1. IZINKAN CORS UNTUK SEMUA (Sangat penting agar Vercel bisa akses)
app.use(cors());

// RUTE UNTUK SCRAPING ISI BERITA (DETAIL) ---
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

    $(".ad-label, .ads-wrapper, script, style").remove();

    let paragraphs = [];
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

    res.json({ fullContent: paragraphs.join("\n\n") });
  } catch (error) {
    console.error("Scrape Error:", error.message);
    res.status(500).json({ error: "Gagal mengambil konten berita" });
  }
});

// RUTE JEMBATAN API CNN (UNTUK HEADLINE/LIST BERITA) ---
// Frontend panggil ini: `${BACKEND_URL}/api/cnn-news`
app.get("/api/cnn-news", async (req, res) => {
  try {
    // Backend yang melakukan fetch ke API luar (ini tidak akan kena blokir CORS)
    const response = await axios.get(
      "https://berita-indo-api-next.vercel.app/api/cnn-news",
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
      },
    );

    // Kirim hasilnya ke Frontend
    res.setHeader("Content-Type", "application/json");
    res.json(response.data);
  } catch (error) {
    console.error("API Proxy Error:", error.message);
    res
      .status(500)
      .json({ error: "Gagal mengambil daftar berita dari sumber asli" });
  }
});

// RUTE UNTUK FILTER BERITA BERDASARKAN KATEGORI
// Frontend panggil ini: `${BACKEND_URL}/api/cnn-news/${category}`
app.get("/api/cnn-news/:category", async (req, res) => {
  const { category } = req.params;

  if (!category) {
    return res.status(400).json({ error: "Kategori diperlukan" });
  }

  try {
    // Fetch semua berita dari API
    const response = await axios.get(
      "https://berita-indo-api-next.vercel.app/api/cnn-news",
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
      },
    );

    // Filter berdasarkan kategori (kategori diambil dari path ke-3 di URL berita)
    const filteredData = {
      ...response.data,
      data: response.data.data.filter((item) => {
        const itemCategory = item.link.split("/")[3]?.toLowerCase();
        return itemCategory === category.toLowerCase();
      }),
    };

    res.setHeader("Content-Type", "application/json");
    res.json(filteredData);
  } catch (error) {
    console.error("Category Filter Error:", error.message);
    res
      .status(500)
      .json({ error: "Gagal mengambil daftar berita berdasarkan kategori" });
  }
});

// 2. PORT DINAMIS (Wajib untuk Cloud)
const PORT = process.env.PORT || 10000;

// Error handling global untuk unhandled rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

// 3. LISTEN PADA 0.0.0.0
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server Proxy jalan di port ${PORT}`);
  console.log(`📍 Access point: http://localhost:${PORT}`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("📛 SIGTERM received, shutting down gracefully");
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
});
