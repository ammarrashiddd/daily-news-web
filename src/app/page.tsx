"use client";

import { MagnifyingGlass as MagnifyingGlassIcon } from "@phosphor-icons/react";
import HeadlineNews from "@/components/news/HeadlineNews";
import PopulerNews from "@/components/news/PopulerNews";
import RecomendationNews from "@/components/news/RecomendationNews";
import useHeadline from "@/services/api/useHeadline";
import { useMemo, useState } from "react";

// Random data generator
const shuffledData = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function Homepage() {
  const { data, loading, error } = useHeadline();
  const [searchQuery, setSearchQuery] = useState("");

  // Data tidak akan berubah posisinya meskipun kita mengetik di search bar
  const allCategorizedData = useMemo(() => {
    if (!data?.data) return null;

    const shuffled = shuffledData(data.data);

    return {
      headlineData: shuffled.slice(0, 6),
      populerData: shuffled.slice(6, 9),
      rekomendasiData: shuffled, // Ambil semua untuk difilter nanti
    };
  }, [data]); // Hanya dijalankan ulang jika 'data' dari API berubah

  // Gunakan useMemo untuk filtering agar lebih efisien
  const filteredNews = useMemo(() => {
    const source = allCategorizedData?.rekomendasiData || [];
    if (!searchQuery) return source;

    return source.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, allCategorizedData]);

  if (loading) return <div className="pt-40 text-center h-screen">Loading...</div>;
  if (error) return <div className="pt-40 text-center h-screen text-red-500">Error: {error}</div>;
  if (!allCategorizedData) return <div className="pt-40 text-center h-screen">No Data</div>;

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* headline */}
      <section className="pt-32 max-w-7xl mx-auto px-4 md:px-0">
        <HeadlineNews
          items={allCategorizedData.headlineData}
          classCondition={{
            direction: "flex-col md:flex-row",
            label: "Headline",
            width: "w-full md:w-1/2",
            margin: "mt-12",
          }}
        />
      </section>

      {/* populer */}
      <section className="max-w-7xl mx-auto mt-24 px-4 md:px-0">
        <p className="border-l-4 border-primary-500 body-medium-semibold pl-4 py-1 mb-10">
          Berita Terpopuler
        </p>
        <PopulerNews
          items={allCategorizedData.populerData}
          allNews={data?.data || []}
          direction="grid-cols-1 md:grid-cols-3"
          margin="my-10"
          divide="divide-y-2 md:divide-y-0 md:divide-x-2 divide-gray-100"
        />
      </section>

      {/* rekomendasi */}
      <section className="max-w-7xl mx-auto mt-24 px-4 md:px-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <p className="border-l-4 border-primary-500 body-medium-semibold pl-4 py-1">
            Rekomendasi Untuk Anda
          </p>
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Cari berita..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3 px-5 pr-12 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-primary-50 focus:border-primary-400 transition-all text-sm shadow-sm"
            />
            <MagnifyingGlassIcon
              className="absolute right-4 top-3.5 text-gray-400"
              size={20}
            />
          </div>
        </div>

        {filteredNews.length > 0 ? (
          <RecomendationNews items={filteredNews} />
        ) : (
          <div className="text-center py-32 bg-gray-50 rounded-3xl">
            <p className="text-gray-400 italic text-lg">
              Berita "{searchQuery}" tidak ditemukan.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
