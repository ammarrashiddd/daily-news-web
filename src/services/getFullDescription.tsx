const axios = require("axios");
const cheerio = require("cheerio");

async function getFullDescription(url) {
  try {
    // 1. Ambil HTML mentah dari URL berita
    const { data } = await axios.get(url);

    // 2. Muat HTML ke Cheerio (Pembersih)
    const $ = cheerio.load(data);

    // 3. Cari elemen yang berisi teks berita
    // Catatan: Selektor '.detail-text' atau 'p' mungkin berbeda tiap situs
    let fullText = [];

    $(".detail-text p").each((index, element) => {
      fullText.push($(element).text().trim());
    });

    // Gabungkan semua paragraf menjadi satu string
    return fullText.join("\n\n");
  } catch (error) {
    console.error("Gagal mengambil deskripsi:", error);
    return null;
  }
}

export default getFullDescription;
