import { useParams, useLocation } from "react-router";
import { useEffect, useMemo, useState } from "react";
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
  // Ambil semua berita untuk fitur 'Berita Terkait' & 'Populer'
  const allItem = location.state?.allNews;

  // Konfigurasi URL API (Ganti localhost dengan URL Render di .env)
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    // 1. Auto scroll ke atas setiap kali berita berubah
    window.scrollTo(0, 0);

    const getFullContent = async () => {
      if (!newsItem?.link) return;

      setLoading(true);
      try {
        const response = await fetch(
          `${API_URL}/scrape?url=${encodeURIComponent(newsItem.link)}`,
        );

        if (!response.ok) throw new Error("Server error");

        const data = await response.json();

        // 2. Cleaning konten (Opsional, karena backend sudah dibersihkan)
        const rawContent = data.fullContent || "";
        const cleanedContent = rawContent
          .replace(/ADVERTISEMENT/g, "")
          .replace(/SCROLL TO CONTINUE WITH CONTENT/g, "")
          .replace(/\n\s*\n/g, "\n\n")
          .trim();

        setContent(cleanedContent);
      } catch (err) {
        console.error("Scraping error:", err);
        setContent("");
      } finally {
        setLoading(false);
      }
    };

    getFullContent();
  }, [newsItem, API_URL]);

  // 3. Logika Filter Berita Terkait (Kategori Sama & Maksimal 3)
  const relatedNews = useMemo(() => {
    if (!allItem || !Array.isArray(allItem) || !newsItem?.link) return [];

    const currentCategory = newsItem.link.split("/")[3]?.toLowerCase();

    return allItem
      .filter((item) => {
        const itemCategory = item.link.split("/")[3]?.toLowerCase();
        // Filter: Kategori sama && Bukan berita yang sedang dibuka
        return itemCategory === currentCategory && item.link !== newsItem.link;
      })
      .slice(0, 3); // Hanya ambil 3 berita
  }, [allItem, newsItem]);

  return (
    <>
      {/* Container Atas */}
      <div className="mt-30 mb-10 max-w-7xl mx-auto px-4 md:px-0">
        <Breadcrumb />
      </div>

      <div className="max-w-7xl mx-auto mb-20 flex flex-col md:flex-row px-4 md:px-0">
        {/* Kolom Utama (Konten) */}
        <div className="w-full md:w-2/3 md:mr-10">
          <div className="mb-10">
            <h2 className="mb-6 text-3xl font-bold leading-tight">
              {loading ? (
                <div className="h-10 bg-gray-200 rounded-md w-3/4 mb-6 animate-pulse"></div>
              ) : (
                newsItem?.title || title?.replace(/-/g, " ")
              )}
            </h2>

            {/* Gambar Utama */}
            <div className="relative overflow-hidden rounded-2xl mb-8 shadow-lg">
              {loading ? (
                <div className="w-full aspect-video bg-gray-200 animate-pulse"></div>
              ) : (
                <img
                  src={newsItem?.image?.large}
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                  alt={title}
                />
              )}
            </div>

            {/* Konten Berita */}
            <div className="text-dark-500">
              {loading ? (
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-4/6 animate-pulse"></div>
                </div>
              ) : content ? (
                content.split("\n\n").map((para, index) => (
                  <p
                    key={index}
                    className="mb-6 leading-relaxed text-lg text-gray-700"
                  >
                    {para}
                  </p>
                ))
              ) : (
                <p className="italic text-gray-500">
                  {newsItem?.contentSnippet || "Konten tidak tersedia."}
                </p>
              )}
            </div>
          </div>

          {/* Bagian Komentar */}
          <div className="mt-16">
            <CommentSection />
          </div>
        </div>

        {/* Sidebar (Berita Terpopuler) */}
        <div className="w-full md:w-1/3 mt-10 md:mt-0">
          <div className="sticky top-24">
            <p className="border-l-4 border-primary-500 font-bold text-xl pl-3 py-1 mb-8">
              Berita Terpopuler
            </p>
            {allItem && allItem.length > 0 ? (
              <PopulerNews
                items={allItem.slice(0, 5)}
                direction={"grid-cols-1"}
              />
            ) : (
              <div className="text-gray-400 text-center py-8 border border-dashed rounded-xl">
                Tidak ada rekomendasi berita
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bagian Bawah (Berita Terkait) */}
      <div className="max-w-7xl mx-auto mb-20 px-4 md:px-0 border-t pt-16">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-1.5 h-6 bg-primary-500 rounded-full" />
          <p className="font-bold text-2xl">Berita Terkait</p>
        </div>

        {relatedNews.length > 0 ? (
          <PopulerNews
            items={relatedNews}
            direction={"grid-cols-1 md:grid-cols-3"}
          />
        ) : (
          <div className="bg-gray-50 rounded-2xl py-12 text-center border border-dashed border-gray-200">
            <p className="text-gray-400 italic">
              Tidak ada berita terkait di kategori ini.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
