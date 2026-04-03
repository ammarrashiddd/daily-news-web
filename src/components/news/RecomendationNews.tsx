import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import useDetailNavigation from "../../hooks/utils/useDetailNavigation";

interface NewsItems {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: { small: string; large: string };
}

export default function RecomendationNews({ items }: { items: NewsItems[] }) {
  const [page, setPage] = useState(1);
  const item = items[page];
  const navigate = useNavigate();
  const { goToDetail } = useDetailNavigation();

  if (!item) return <div>No data available</div>;

  const displayItems = items.slice((page - 1) * 8, page * 8);
  const totalpage = Math.ceil(items.length / 8);

  return (
    <section className="max-w-7xl mx-auto py-12">
      <div
        className="grid grid-cols-4 gap-x-6 gap-y-10 mb-10 animate-fade"
        key={page}
      >
        {displayItems.map((item, index) => {
          const category = item.link?.split("/")[3] || "Nasional";

          return (
            <div key={index} className="cursor-pointer animate-fade">
              {/* Image */}
              <div className="aspect-4/3 overflow-hidden rounded-xl mb-4 bg-gray-100">
                <img
                  src={item.image.small}
                  alt={item.title}
                  onClick={() => goToDetail(item, items)}
                  className="w-full h-full object-cover hover:cursor-pointer hover:brightness-80"
                />
              </div>

              {/* text */}
              <div className="space-y-3">
                <h3
                  className="body-medium-semibold hover:cursor-pointer hover:underline underline-offset-2"
                  onClick={() => goToDetail(item, items)}
                >
                  {item.title}
                </h3>

                <div className="flex items-center gap-2 body-xs-regular">
                  <span
                    className="text-blue-500 uppercase tracking-wider hover:underline underline-offset-2 hover:cursor-pointer"
                    onClick={() => navigate(`/cnn-news/${category}`)}
                  >
                    {category}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-400">
                    {new Date(item.isoDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* pagination */}
      <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-gray-100 gap-4">
        <p className="text-sm text-gray-500">
          Showing {page} to {Math.min(page * 8, 100)} of 100 results
        </p>

        <div className="flex items-center gap-1">
          {page === 1 ? (
            ""
          ) : (
            <button
              className="p-2 text-gray-400 hover:text-primary-500 flex items-center gap-1 body-small-regular"
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            >
              <ArrowLeftIcon size={16} /> Previous
            </button>
          )}

          {page === totalpage ? (
            ""
          ) : (
            <button
              className="p-2 text-gray-400 hover:text-primary-500 flex items-center gap-1 body-small-regular"
              onClick={() => setPage((prev) => Math.min(prev + 1, totalpage))}
            >
              Next <ArrowRightIcon size={16} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
