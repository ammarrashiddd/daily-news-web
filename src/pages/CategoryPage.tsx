import { useParams } from "react-router";
import useCategory from "../services/api/useCategory";
import HeadlineNews from "../components/news/HeadlineNews";
import PopulerNews from "../components/news/PopulerNews";
import RecomendationNews from "../components/news/RecomendationNews";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import Breadcrumb from "../components/layout/Breadcrumb";

// Random data generator
const shuffledData = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function CategoryPage() {
  const { type } = useParams();
  const { data, loading, error } = useCategory(type || "");
  const [searchQuery, setSearchQuery] = useState("");

  const allCategorizedData = useMemo(() => {
    if (!data?.data) return null;

    const shuffled = shuffledData(data.data);

    return {
      headlineData: shuffled.slice(0, 6),
      populerData: shuffled.slice(6, 12),
      rekomendasiData: shuffled.slice(0, 100), // Gunakan full shuffled data untuk difilter
    };
  }, [data]); // Diacak ulang hanya jika data berubah atau pindah kategori (type)

  // 3. Gunakan useMemo untuk Filtering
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
      <div className="mt-30 mb-10 max-w-7xl mx-auto h-auto">
        <Breadcrumb />
      </div>

      {/* headline dan populer di atas, rekomendasi di bawah */}
      <div className="mb-20 max-w-7xl mx-auto h-auto flex flex-row">
        <section className="max-w-2/3 ">
          <HeadlineNews
            items={allCategorizedData.headlineData}
            classCondition={{
              direction: "flex-col-reverse",
              width: "w-full",
              padding: "pr-10",
              margin: "mt-5",
            }}
          />
        </section>
        <section className="max-w-1/3">
          <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1 mb-8">
            Berita Populer
          </p>
          <PopulerNews
            items={allCategorizedData.populerData}
            allNews={data?.data}
            direction="grid-rows-3"
          />
        </section>
      </div>

      {/* rekomendasi */}
      <div className="max-w-7xl mx-auto h-auto">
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
      </div>
    </>
  );
}
