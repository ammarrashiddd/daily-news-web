"use client";

import { ArrowLeft as ArrowLeftIcon, ArrowRight as ArrowRightIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import useDetailNavigation from "../../hooks/utils/useDetailNavigation";
import Link from "next/link";

interface NewsItems {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: { small: string; large: string };
}

export default function RecomendationNews({ items }: { items: NewsItems[] }) {
  const [page, setPage] = useState(1);
  const router = useRouter();
  const { goToDetail } = useDetailNavigation();

  if (!items.length) return <div className="py-20 text-center text-gray-400">Tidak ada berita yang ditemukan.</div>;

  const displayItems = items.slice((page - 1) * 8, page * 8);
  const totalpage = Math.ceil(items.length / 8);

  return (
    <section className="max-w-7xl mx-auto py-12">
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mb-12 animate-fade"
        key={page}
      >
        {displayItems.map((item, index) => {
          const category = item.link?.split("/")[3] || "Nasional";

          return (
            <div key={index} className="group animate-fade">
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-5 bg-gray-100 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                <img
                  src={item.image.small}
                  alt={item.title}
                  onClick={() => goToDetail(item, items)}
                  className="w-full h-full object-cover hover:cursor-pointer group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* text */}
              <div className="space-y-3">
                <h3
                  className="body-medium-semibold hover:cursor-pointer hover:text-primary-600 transition-colors duration-200 line-clamp-3"
                  onClick={() => goToDetail(item, items)}
                >
                  {item.title}
                </h3>

                <div className="flex items-center gap-2 text-xs">
                  <span
                    className="text-primary-500 uppercase tracking-wider font-bold hover:underline cursor-pointer"
                    onClick={() => router.push(`/cnn-news/${category}`)}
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
      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 gap-6">
        <p className="text-sm text-gray-400">
          Halaman {page} dari {totalpage}
        </p>

        <div className="flex items-center gap-4">
          <button
            disabled={page === 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              page === 1 
                ? "text-gray-200 cursor-not-allowed" 
                : "text-gray-600 hover:bg-gray-50 hover:text-primary-600 cursor-pointer"
            }`}
            onClick={() => {
              setPage((prev) => Math.max(prev - 1, 1));
            }}
          >
            <ArrowLeftIcon size={18} /> Previous
          </button>

          <button
            disabled={page === totalpage}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              page === totalpage 
                ? "text-gray-200 cursor-not-allowed" 
                : "text-gray-600 hover:bg-gray-50 hover:text-primary-600 cursor-pointer"
            }`}
            onClick={() => {
              setPage((prev) => Math.min(prev + 1, totalpage));
            }}
          >
            Next <ArrowRightIcon size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
