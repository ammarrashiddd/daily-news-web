import { useParams, useLocation } from "react-router";
import { useEffect, useState } from "react";
import Breadcrumb from "../components/layout/Breadcrumb";
import PopulerNews from "../components/news/PopulerNews";
import CommentSection from "../components/layout/CommentSection";

export default function NewsDetailPage() {
  const { title } = useParams();
  const location = useLocation();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // Ambil data berita yang dikirim dari halaman sebelumnya
  const newsItem = location.state?.newsItem;
  // ambil semua berita yg dikirm dari halaman sebelumnya
  const allItem = location.state?.allNews;

  // method untuk melakukan scrapping data dari link api
  useEffect(() => {
    const getFullContent = async () => {
      if (!newsItem?.link) return;

      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:10000/scrape?url=${encodeURIComponent(newsItem.link)}`,
        );

        if (!response.ok) throw new Error("Server error");

        const data = await response.json();

        // cleaning berita
        const rawContent = data.fullContent || "";

        const cleanedContent = rawContent
          .replace(/ADVERTISEMENT/g, "") // Hapus kata ADVERTISEMENT
          .replace(/SCROLL TO CONTINUE WITH CONTENT/g, "") // Hapus kalimat instruksi scroll
          .replace(/\[Gambas:Video CNN\]/g, "") // Hapus [Gambas:Video CNN]
          .replace(/\n\s*\n/g, "\n\n") // Rapikan spasi antar paragraf yang kosong
          .trim(); // Hapus spasi di awal & akhir konten

        setContent(cleanedContent);

        // Scroll ke atas halaman
        window.scrollTo(0, 0);
      } catch (err) {
        console.error("Scraping error:", err);
        setContent("");
      } finally {
        setLoading(false);
      }
    };

    getFullContent();
  }, [newsItem?.link, title]);

  // data untuk sidebar berita terpopuler
  const populeNews = (() => {
    // memastikan data sumber
    if (!allItem || !Array.isArray(allItem)) return [];

    return allItem.slice(0, 6);
  })();

  // data untuk footer berita terkait
  const relatedNews = (() => {
    // memastikan data sumber
    if (!allItem || !Array.isArray(allItem)) return [];

    // dapatkan link dan ambil array ke tiga dari link
    const currentCategory = newsItem?.link?.split("/")[3]?.toLowerCase();

    if (!currentCategory) return [];

    return allItem
      .filter((item) => {
        const itemCategory = item.link.split("/")[3]?.toLowerCase();
        // Cocokkan kategori & pastikan bukan berita yang sedang dibaca
        return itemCategory === currentCategory && item.link !== newsItem?.link;
      })
      .slice(0, 3);
  })();

  return (
    <>
      <div className="mt-30 mb-10 max-w-7xl mx-auto h-auto">
        <Breadcrumb />
      </div>
      <div className="max-w-7xl mx-auto h-auto mb-20 flex flex-row">
        <div className="w-2/3 h-full mr-10">
          <div className="mb-10">
            <h2 className="mb-6">
              {loading ? (
                <div className="h-10 bg-gray-200 rounded-md w-3/4 mb-6 animate-pulse"></div>
              ) : (
                newsItem?.title || title?.replace(/-/g, " ")
              )}
            </h2>

            {/* Gambar Utama */}
            {loading ? (
              <div className="w-full aspect-video bg-gray-200 rounded-2xl mb-8 animate-pulse shadow-sm"></div>
            ) : (
              <img
                src={newsItem?.image?.large}
                className="w-full rounded-2xl mb-8 shadow-lg"
                alt={title}
              />
            )}

            {/* Konten Berita */}
            <div className="text-dark-500">
              {loading ? (
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                </div>
              ) : content ? (
                // Pecah string teks menjadi paragraf HTML
                content.split("\n\n").map((para, index) => (
                  <p key={index} className="mb-6 leading-relaxed text-lg">
                    {para}
                  </p>
                ))
              ) : (
                <p>{newsItem?.contentSnippet}</p>
              )}
            </div>
          </div>
        </div>
        <div className="w-1/3 h-full">
          <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1 mb-8">
            Berita Terpopuler
          </p>
          {allItem && allItem.length > 0 ? (
            <PopulerNews
              items={populeNews}
              allNews={allItem}
              direction={"grid-cols-1"}
            />
          ) : (
            <div className="text-gray-500 text-center py-8">
              Tidak ada rekomendasi berita lainnya
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto h-auto">
        <CommentSection />
      </div>

      <div className="max-w-7xl mx-auto h-auto mb-20">
        <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1 mb-8">
          Berita Terkait
        </p>
        {allItem && allItem.length > 0 ? (
          <PopulerNews
            items={relatedNews}
            allNews={allItem}
            direction={"grid-cols-3"}
          />
        ) : (
          <div className="text-gray-500 text-center py-8">
            Tidak ada rekomendasi berita lainnya
          </div>
        )}
      </div>
    </>
  );
}
