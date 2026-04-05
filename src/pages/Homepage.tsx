import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import HeadlineNews from "../components/news/HeadlineNews";
import PopulerNews from "../components/news/PopulerNews";
import RecomendationNews from "../components/news/RecomendationNews";
import useHeadline from "../services/api/useHeadline";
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

  // 3. Gunakan useMemo untuk filtering agar lebih efisien
  const filteredNews = useMemo(() => {
    const source = allCategorizedData?.rekomendasiData || [];
    if (!searchQuery) return source;

    return source.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, allCategorizedData]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!allCategorizedData) return <div>No Data</div>;

  return (
    <>
      {/* headline */}
      <section className="pt-30 max-w-7xl mx-auto h-auto">
        <HeadlineNews
          items={allCategorizedData.headlineData}
          classCondition={{
            direction: "flex-row",
            label: "Headline",
            width: "w-1/2",
            margin: "mt-15",
          }}
        />
      </section>

      {/* populer */}
      <section className="h-auto max-w-7xl mx-auto mt-20 mb-20">
        <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1">
          Berita Terpopuler
        </p>
        <PopulerNews
          items={allCategorizedData.populerData}
          allNews={data?.data}
          direction="grid-cols-3"
          margin="my-12"
          divide="divide-x-2 divide-gray-200"
        />
      </section>

      {/* rekomendasi */}
      <section className="h-auto max-w-7xl mx-auto mt-20">
        <div className="flex justify-between items-center">
          <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1">
            Rekomendasi Untuk Anda
          </p>
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Cari disini..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2.5 px-4 pr-10 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm"
            />
            <MagnifyingGlassIcon
              className="absolute right-3 top-2.5 text-gray-400"
              size={18}
            />
          </div>
        </div>

        {filteredNews.length > 0 ? (
          <RecomendationNews items={filteredNews} />
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 italic">
              Berita "{searchQuery}" tidak ditemukan.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
