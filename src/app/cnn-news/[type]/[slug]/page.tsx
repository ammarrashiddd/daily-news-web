"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PopulerNews from "@/components/news/PopulerNews";
import CommentSection from "@/components/layout/CommentSection";
import Image from "next/image";

function NewsDetailContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const title = params?.slug as string;
  const url = searchParams.get("url");
  
  const [newsItem, setNewsItem] = useState<any>(null);
  const [allItem, setAllItem] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from sessionStorage if available
    if (typeof window !== "undefined") {
      const storedItem = sessionStorage.getItem("currentNewsItem");
      const storedAll = sessionStorage.getItem("allNews");
      if (storedItem) setNewsItem(JSON.parse(storedItem));
      if (storedAll) setAllItem(JSON.parse(storedAll));
    }
  }, []);

  useEffect(() => {
    const getFullContent = async () => {
      const newsLink = newsItem?.link || url;
      if (!newsLink) return;

      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_INTERNAL_API_URL}/scrape?url=${encodeURIComponent(newsLink)}`
        );

        if (!response.ok) throw new Error("Server error");

        const data = await response.json();
        const rawContent = data.fullContent || "";

        const cleanedContent = rawContent
          .replace(/ADVERTISEMENT/g, "")
          .replace(/SCROLL TO CONTINUE WITH CONTENT/g, "")
          .replace(/\[Gambas:Video CNN\]/g, "")
          .replace(/\n\s*\n/g, "\n\n")
          .trim();

        setContent(cleanedContent);
        window.scrollTo(0, 0);
      } catch (err) {
        console.error("Scraping error:", err);
        setContent("");
      } finally {
        setLoading(false);
      }
    };

    if (newsItem?.link || url) {
      getFullContent();
    }
  }, [newsItem?.link, url, title]);

  const populeNews = allItem.slice(0, 6);

  const relatedNews = (() => {
    const newsLink = newsItem?.link || url;
    if (!allItem.length || !newsLink) return [];

    const currentCategory = newsLink.split("/")[3]?.toLowerCase();
    if (!currentCategory) return [];

    return allItem
      .filter((item) => {
        const itemCategory = item.link.split("/")[3]?.toLowerCase();
        return itemCategory === currentCategory && item.link !== newsLink;
      })
      .slice(0, 3);
  })();

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="pt-32 max-w-7xl mx-auto px-4 md:px-0 h-auto">
        <Breadcrumb />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-0 h-auto mb-20 flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3">
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-8 leading-tight text-dark-900">
              {loading ? (
                <div className="h-10 bg-gray-100 rounded-xl w-3/4 animate-pulse"></div>
              ) : (
                newsItem?.title || title?.replace(/-/g, " ")
              )}
            </h1>

            {/* Gambar Utama */}
            <div className="relative w-full aspect-video mb-10 overflow-hidden rounded-2xl shadow-xl">
              {loading ? (
                <div className="w-full h-full bg-gray-100 animate-pulse"></div>
              ) : (
                <img
                  src={newsItem?.image?.large}
                  className="w-full h-full object-cover"
                  alt={title}
                />
              )}
            </div>

            {/* Konten Berita */}
            <div className="text-dark-700 prose prose-lg max-w-none">
              {loading ? (
                <div className="space-y-6">
                  <div className="h-4 bg-gray-100 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-100 rounded w-5/6 animate-pulse"></div>
                  <div className="h-4 bg-gray-100 rounded w-4/5 animate-pulse"></div>
                  <div className="h-4 bg-gray-100 rounded w-full animate-pulse"></div>
                </div>
              ) : content ? (
                content.split("\n\n").map((para, index) => (
                  <p key={index} className="mb-8 leading-relaxed text-lg md:text-xl">
                    {para}
                  </p>
                ))
              ) : (
                <p className="text-xl italic text-gray-500">
                  {newsItem?.contentSnippet || "Konten tidak tersedia."}
                </p>
              )}
            </div>
          </div>

          <div className="mt-16">
            <CommentSection />
          </div>
        </div>

        <aside className="lg:w-1/3">
          <div className="sticky top-32">
            <p className="border-l-4 border-primary-500 body-medium-semibold pl-4 py-1 mb-8">
              Berita Terpopuler
            </p>
            {allItem.length > 0 ? (
              <PopulerNews
                items={populeNews}
                allNews={allItem}
                direction={"grid-cols-1"}
              />
            ) : (
              <div className="bg-gray-50 rounded-2xl p-8 text-center text-gray-400 italic">
                Memuat rekomendasi...
              </div>
            )}
          </div>
        </aside>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-0 h-auto mt-20">
        <p className="border-l-4 border-primary-500 body-medium-semibold pl-4 py-1 mb-10">
          Berita Terkait
        </p>
        {allItem.length > 0 ? (
          <PopulerNews
            items={relatedNews}
            allNews={allItem}
            direction={"grid-cols-1 md:grid-cols-3"}
          />
        ) : (
          <div className="bg-gray-50 rounded-2xl p-12 text-center text-gray-400 italic">
            Tidak ada berita terkait
          </div>
        )}
      </div>
    </div>
  );
}

export default function NewsDetailPage() {
  return (
    <Suspense fallback={<div className="pt-40 text-center h-screen">Loading detail...</div>}>
      <NewsDetailContent />
    </Suspense>
  );
}
