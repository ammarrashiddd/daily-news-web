import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import HeadlineNews from "../components/HeadlineNews";
import PopulerNews from "../components/PopulerNews";
import RecomendationNews from "../components/RecomendationNews";
import useHeadline from "../services/api/useHeadline";
import Iklan from "../components/Iklan";

export default function Homepage() {
  const { data, loading, error } = useHeadline();
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Random data generator
  const suffhledData = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  // Ambil 6 data acak dari API untuk headline
  const headlineData = data?.data ? suffhledData(data.data).slice(0, 6) : [];

  // Ambil 5 data acak dari API untuk berita terpopuler
  const populerData = data?.data ? suffhledData(data.data).slice(0, 3) : [];

  // Ambil semua data acak dari API untuk rekomendasi berita
  const rekomendationData = data?.data
    ? suffhledData(data.data).slice(0, 100)
    : [];

  return (
    <>
      <section className="pt-30 max-w-7xl mx-auto h-auto">
        <HeadlineNews
          items={headlineData}
          classCondition={{
            direction: "flex-row",
            label: "Headline",
            width: "w-1/2",
            margin: "mt-15",
          }}
        />
      </section>

      <section className="h-auto max-w-7xl mx-auto mt-20 mb-20">
        <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1">
          Berita Terpopuler
        </p>
        <PopulerNews
          items={populerData}
          direction="grid-cols-3"
          margin="my-12"
          divide="divide-x-2 divide-gray-200"
        />
      </section>

      <section className="h-auto max-w-7xl mx-auto mt-20">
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
      </section>

      <section className="mt-20 mb-20 max-w-7xl mx-auto h-auto">
        <Iklan />
      </section>
    </>
  );
}
