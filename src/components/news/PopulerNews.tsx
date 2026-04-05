import { useNavigate } from "react-router";
import useDetailNavigation from "../../hooks/utils/useDetailNavigation";

interface NewsItems {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: { small: string; large: string };
}

export default function PopulerNews({
  items, // Berita yang akan ditampilkan (bisa sudah di-slice dari luar)
  allNews, // TAMBAHKAN INI: Seluruh daftar berita tanpa potongan
  direction,
  margin,
  divide,
}: {
  items: NewsItems[];
  allNews?: NewsItems[]; // Tambahkan props untuk menampung data master
  direction: string;
  margin?: string;
  divide?: string;
}) {
  const navigate = useNavigate();
  const { goToDetail } = useDetailNavigation();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className={` ${margin} w-full h-auto`}>
      <div className={`grid ${direction} gap-12 ${divide} justify-between`}>
        {items.map((item, index) => {
          const category = item.link.split("/")[3] || "Umum";

          return (
            <div
              key={index}
              className={`flex items-start gap-4 cursor-pointer relative pr-8`}
            >
              {/* Gambar */}
              <div className="relative shrink-0">
                <div className="w-32 h-20 md:w-36 md:h-24 overflow-hidden rounded-lg">
                  <img
                    src={item.image.small}
                    alt={item.title}
                    // GUNAKAN allNews (jika ada) agar data tidak berkurang
                    onClick={() => goToDetail(item, allNews || items)}
                    className="w-full h-full object-cover hover:brightness-80"
                  />
                </div>
                <div className="absolute -top-2 -left-2 w-7 h-7 bg-dark-500 text-white rounded-full flex items-center justify-center text-xs font-bold z-10">
                  {index + 1}
                </div>
              </div>

              {/* Teks */}
              <div className="flex flex-col justify-between">
                <p
                  className="body-medium-semibold hover:underline underline-offset-2"
                  // GUNAKAN allNews (jika ada) agar data tidak berkurang
                  onClick={() => goToDetail(item, allNews || items)}
                >
                  {item.title}
                </p>

                <div className="mt-2 flex items-center gap-2 text-gray-500 text-xs">
                  <span
                    className="text-blue-500 uppercase hover:underline cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation(); // Biar tidak trigger click detail
                      navigate(`/cnn-news/${category}`);
                    }}
                  >
                    {category}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span>{formatDate(item.isoDate)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
