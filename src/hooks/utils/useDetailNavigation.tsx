import { useNavigate, useParams } from "react-router";

// Samakan interface dengan data API Anda
interface NewsItems {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: { small: string; large: string };
}

export default function useDetailNavigation() {
  const navigate = useNavigate();
  const { type } = useParams(); // Mengambil :type dari URL jika ada

  const goToDetail = (item: NewsItems, allNews: NewsItems[]) => {
    // 1. Ambil kategori dari link (index ke-3 setelah split '/')
    const categoryFromLink = item.link.split("/")[3];
    const finalType = type || categoryFromLink;

    // 2. Buat slug dari judul agar URL cantik
    const slug = item.title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

    // 3. Eksekusi Navigasi dengan membawa state
    navigate(`/cnn-news/${finalType}/${slug}`, {
      state: {
        newsItem: item,
        allNews: allNews,
      },
    });
  };

  // Kembalikan fungsi agar bisa dipanggil di komponen
  return { goToDetail };
}
