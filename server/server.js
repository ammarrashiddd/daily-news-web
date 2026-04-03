import express from "express";
import axios from "axios";
import * as cheerio from "cheerio";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/scrape", async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).send("URL diperlukan");

  try {
    const { data } = await axios.get(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    const $ = cheerio.load(data);

    let paragraphs = [];
    $(".detail-text p").each((_, el) => {
      const text = $(el).text().trim();
      if (text) paragraphs.push(text);
    });

    res.json({ fullContent: paragraphs.join("\n\n") });
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil konten berita" });
  }
});

app.listen(5000, () =>
  console.log("Server Proxy jalan di http://localhost:5000"),
);
