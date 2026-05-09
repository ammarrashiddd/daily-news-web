"use client";

import { useState } from "react";
import {
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  Calendar as CalendarIcon,
} from "@phosphor-icons/react";
import useDetailNavigation from "../../hooks/utils/useDetailNavigation";

interface NewsItems {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: { small: string; large: string };
}

interface ClassCondition {
  direction: string;
  label?: string;
  width: string;
  padding?: string;
  margin: string;
}

export default function HeadlineNews({
  items,
  classCondition,
}: {
  items: NewsItems[];
  classCondition: ClassCondition;
}) {
  const [page, setPage] = useState(0);
  const item = items[page];
  const { goToDetail } = useDetailNavigation();

  if (!item) return <div className="py-20 text-center text-gray-400">Memuat headline...</div>;

  return (
    <div className="max-w-7xl mx-auto h-auto">
      <div
        key={page}
        className={`flex ${classCondition.direction} justify-between items-center gap-10 animate-fade`}
      >
        <div
          className={`${classCondition.width} flex flex-col items-start gap-6`}
        >
          {classCondition.label && (
            <span className="text-gray-400 text-sm font-semibold uppercase tracking-wide">
              {classCondition.label}
            </span>
          )}
          <h2
            onClick={() => goToDetail(item, items)}
            className="text-3xl md:text-5xl font-bold leading-tight hover:cursor-pointer hover:text-primary-600 transition-colors duration-200 text-dark-900"
          >
            {item.title}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed line-clamp-3">
            {item.contentSnippet}
          </p>
          <div className="flex flex-col items-start gap-4">
            <p className="flex gap-2.5 items-center text-gray-400 font-medium text-sm">
              <CalendarIcon size={20} />
              {new Date(item.isoDate).toLocaleString("id-ID", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </p>
            <button
              onClick={() => goToDetail(item, items)}
              className="text-primary-500 font-bold hover:underline flex items-center gap-2 cursor-pointer transition-all duration-200"
            >
              Baca Selengkapnya <span>↗</span>
            </button>
          </div>
        </div>
        <div className={`${classCondition.width} ${classCondition.padding} relative group`}>
          <div className="overflow-hidden rounded-3xl shadow-2xl aspect-[16/10]">
            <img
              src={item.image?.large || ""}
              alt={item.title}
              onClick={() => goToDetail(item, items)}
              className="w-full h-full object-cover hover:cursor-pointer group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>

      {/* button next dan prev sesuai gambar */}
      <div
        className={`flex items-center justify-center ${classCondition.margin} gap-6 text-gray-400`}
      >
        <button
          disabled={page === 0}
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          className={`hover:text-primary-600 transition-colors duration-200 cursor-pointer ${page === 0 ? "opacity-30 cursor-not-allowed" : ""}`}
        >
          <ArrowLeftIcon size={18} weight="bold" />
        </button>

        <div className="flex items-center gap-2 text-sm font-medium">
          <span>{page + 1}</span>
          <span className="text-gray-300">dari</span>
          <span>{items.length}</span>
        </div>

        <button
          disabled={page === items.length - 1}
          onClick={() => setPage((prev) => Math.min(prev + 1, items.length - 1))}
          className={`hover:text-primary-600 transition-colors duration-200 cursor-pointer ${page === items.length - 1 ? "opacity-30 cursor-not-allowed" : ""}`}
        >
          <ArrowRightIcon size={18} weight="bold" />
        </button>
      </div>
    </div>
  );
}
