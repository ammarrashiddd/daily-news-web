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
  items,
  direction,
  margin,
  divide,
}: {
  items: NewsItems[];
  direction: string;
  margin?: string;
  divide?: string;
}) {
  const navigate = useNavigate();
  const { goToDetail } = useDetailNavigation();

  // Format tanggal ke format Indonesia
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className={` ${margin} w-full h-auto}`}>
      <div className={`grid ${direction} gap-12 ${divide} justify-between`}>
        {items.slice(0, 6).map((item, index) => {
          // Ambil kategori dari link berita
          const category = item.link.split("/")[3] || "Umum";

          return (
            <div
              key={index}
              className={`flex items-start gap-4 cursor-pointer relative pr-8`}
            >
              {/* gambar */}
              <div className="relative shrink-0">
                <div className="w-32 h-20 md:w-36 md:h-24 overflow-hidden rounded-lg">
                  <img
                    src={item.image.small}
                    alt={item.title}
                    onClick={() => goToDetail(item, items)}
                    className="w-full h-full object-cover hover:cursor-pointer hover:brightness-80"
                  />
                </div>
                {/* Nomor */}
                <div className="absolute -top-2 -left-2 w-7 h-7 bg-dark-500 text-white body-small-semibold rounded-full flex items-center justify-center text-xs font-bold z-10">
                  {index + 1}
                </div>
              </div>

              {/* Teks */}
              <div className="flex flex-col justify-between">
                <p
                  className="body-medium-semibold hover:underline underline-offset-2"
                  onClick={() => goToDetail(item, items)}
                >
                  {item.title}
                </p>

                <div className="mt-2 flex items-center gap-2 body-xs-medium text-gray-500">
                  <span
                    className="text-blue-500 uppercase hover:underline underline-offset-2"
                    onClick={() => navigate(`/cnn-news/${category}`)}
                  >
                    {category}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-400">
                    {formatDate(item.isoDate)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
