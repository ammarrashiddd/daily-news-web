"use client";

import { CaretRight as CaretRightIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center gap-2 text-xs md:text-sm mb-8 animate-fade">
      <Link
        href="/"
        className="text-gray-400 hover:text-primary-500 transition-colors"
      >
        Beranda
      </Link>

      {segments.map((segment, idx) => {
        // skip index ke-0 (cnn-news)
        if (idx === 0) return null;

        const href = "/" + segments.slice(0, idx + 1).join("/");
        const isLast = idx === segments.length - 1;
        const displayText = segment.replace(/-/g, " ");

        // Jika ini halaman detail (3 segments: cnn-news/category/slug), tampilkan "Detail"
        // Jika ini halaman category (2 segments: cnn-news/category), tampilkan nama category
        const isDetailPage = segments.length === 3 && isLast;

        return (
          <div key={idx} className="flex items-center gap-2">
            <CaretRightIcon size={12} weight="bold" className="text-gray-300" />
            {isLast ? (
              <span className="text-primary-600 font-bold capitalize">
                {isDetailPage ? "Detail" : displayText}
              </span>
            ) : (
              <Link
                href={href}
                className="text-gray-400 hover:text-primary-500 transition-colors capitalize"
              >
                {displayText}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
