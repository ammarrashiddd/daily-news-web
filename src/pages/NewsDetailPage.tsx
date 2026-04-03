import { useParams, useLocation } from "react-router";
import { useEffect, useState } from "react";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function NewsDetailPage() {
  const { title } = useParams();
  const location = useLocation();

  // Ambil data berita yang dikirim dari halaman sebelumnya
  const newsItem = location.state?.newsItem;
  // // ambil semua data untuk populer
  // const allNews = location.state?.allNews;

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getFullContent = async () => {
      if (!newsItem?.link) return;

      setLoading(true);
      try {
        // PANGGIL SERVER PROXY LOKAL ANDA
        const response = await fetch(
          `http://localhost:5000/scrape?url=${encodeURIComponent(newsItem.link)}`,
        );

        if (!response.ok) throw new Error("Server error");

        const data = await response.json();
        setContent(data.fullContent);
      } catch (err) {
        console.error("Scraping error:", err);
        // Fallback ke snippet jika gagal
        setContent("");
      } finally {
        setLoading(false);
      }
    };

    getFullContent();
  }, [newsItem]);

  return (
    <>
      <div className="mt-30 mb-10 max-w-7xl mx-auto h-auto">
        <Breadcrumb />
      </div>
      <div className="max-w-7xl mx-auto h-auto mb-20 flex flex-row">
        <div className="w-2/3 h-full mr-10">
          <div className="mb-10">
            <h2 className="text-4xl font-extrabold leading-tight mb-6">
              {newsItem?.title || title?.replace(/-/g, " ")}
            </h2>

            {/* Gambar Utama */}
            <img
              src={newsItem?.image?.large}
              className="w-full rounded-2xl mb-8 shadow-lg"
              alt={title}
            />

            {/* Konten Berita */}
            <div className="prose prose-lg max-w-none text-gray-700">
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
        <div className="w-1/3 h-full">suhdfdo</div>
      </div>
    </>
  );
}
