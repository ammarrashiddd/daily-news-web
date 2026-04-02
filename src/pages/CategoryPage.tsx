import { useParams } from "react-router";
import useCategory from "../services/api/useCategory";
import HeadlineNews from "../components/HeadlineNews";
import PopulerNews from "../components/PopulerNews";
import RecomendationNews from "../components/RecomendationNews";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

export default function CategoryPage() {
  const { type } = useParams();
  const { data, loading, error } = useCategory(type || "");

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Random data generator
  const suffhledData = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  // Ambil 6 data acak dari API untuk headline
  const headlineData = data?.data ? suffhledData(data.data).slice(0, 6) : [];

  // Ambil 5 data acak dari API untuk berita terpopuler
  const populerData = data?.data ? suffhledData(data.data).slice(0, 6) : [];

  // Ambil semua data acak dari API untuk rekomendasi berita
  const rekomendationData = data?.data
    ? suffhledData(data.data).slice(0, 100)
    : [];

  return (
    <>
      <div className="mt-30 mb-20 max-w-7xl mx-auto h-auto flex flex-row">
        <section className="max-w-2/3">
          <HeadlineNews
            items={headlineData}
            classCondition={{
              direction: "flex-col-reverse",
              width: "w-full",
              padding: "pr-10",
              margin: "mt-5",
            }}
          />
        </section>
        <section className="max-w-1/3">
          <PopulerNews items={populerData} direction="grid-rows-3" />
        </section>
      </div>

      <div className="max-w-7xl mx-auto h-auto">
        <div className="flex justify-between items-center">
          <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1">
            Rekomendasi Untuk Anda
          </p>
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Cari disini..."
              className="w-full py-2.5 px-4 pr-10 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm"
            />
            <MagnifyingGlassIcon
              className="absolute right-3 top-2.5 text-gray-400"
              size={18}
            />
          </div>
        </div>

        <RecomendationNews items={rekomendationData} />
      </div>
    </>
  );
}
