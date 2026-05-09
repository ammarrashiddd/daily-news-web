"use client";

import { useParams } from "next/navigation";
import useCategory from "@/services/api/useCategory";
import HeadlineNews from "@/components/news/HeadlineNews";
import PopulerNews from "@/components/news/PopulerNews";
import RecomendationNews from "@/components/news/RecomendationNews";
import { MagnifyingGlass as MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import Breadcrumb from "@/components/layout/Breadcrumb";

// Random data generator
const shuffledData = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function CategoryPage() {
  const params = useParams();
  const type = params?.type as string;
  const { data, loading, error } = useCategory(type || "");
  const [searchQuery, setSearchQuery] = useState("");

  const allCategorizedData = useMemo(() => {
    if (!data?.data) return null;

    const shuffled = shuffledData(data.data);

    return {
      headlineData: shuffled.slice(0, 6),
      populerData: shuffled.slice(6, 12),
      rekomendasiData: shuffled,
    };
  }, [data]);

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
      <div className="pt-32 max-w-7xl mx-auto px-4 md:px-0">
        <Breadcrumb />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-0 flex flex-col lg:flex-row gap-12 mb-20">
        <section className="lg:w-2/3">
          <HeadlineNews
            items={allCategorizedData.headlineData}
            classCondition={{
              direction: "flex-col-reverse",
              width: "w-full",
              padding: "md:pr-10",
              margin: "mt-8",
            }}
          />
        </section>
        <section className="lg:w-1/3">
          <p className="border-l-4 border-primary-500 body-medium-semibold pl-4 py-1 mb-10">
            Berita Populer
          </p>
          <PopulerNews
            items={allCategorizedData.populerData}
            allNews={data?.data || []}
            direction="grid-cols-1"
          />
        </section>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <p className="border-l-4 border-primary-500 body-medium-semibold pl-4 py-1">
            Rekomendasi Untuk Anda
          </p>
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Cari di kategori ini..."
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
      </div>
    </div>
  );
}
