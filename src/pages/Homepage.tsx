import HeadlineNews from "../components/HeadlineNews";
import useHeadline from "../services/api/useHeadline";

export default function Homepage() {
  const { data, loading, error } = useHeadline();
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Random data generator
  const suffhledData = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  // Ambil 6 data acak dari API untuk headline
  const randomData = data?.data ? suffhledData(data.data).slice(0, 6) : [];

  return (
    <>
      <section className="pt-30 w-full h-auto">
        <HeadlineNews items={randomData} />
      </section>

      <section className="h-screen max-w-7xl mx-auto mt-30">
        <p className="border-l-4 border-primary-500 body-medium-semibold pl-2 py-1">
          Berita Terpopuler
        </p>
      </section>
    </>
  );
}
