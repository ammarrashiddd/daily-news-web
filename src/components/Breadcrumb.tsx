import { CaretRightIcon } from "@phosphor-icons/react";
import { Link, useLocation } from "react-router";

export default function Breadcrumb() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  // contoh: "/cnn-news/politik/korupsi" → ["cnn-news","politik","korupsi"]

  return (
    <nav className="flex items-center gap-2 text-xs md:text-sm mb-8 animate-fade">
      <Link
        to="/"
        className="text-gray-400 hover:text-primary-500 transition-colors"
      >
        Beranda
      </Link>

      {segments.map((segment, idx) => {
        // skip index ke-1
        if (idx === 0) return null;

        const to = "/" + segments.slice(0, idx + 1).join("/");
        const isLast = idx === segments.length - 1;

        return (
          <div key={idx} className="flex items-center gap-2">
            <CaretRightIcon size={12} weight="bold" className="text-gray-300" />
            {isLast ? (
              <span className="text-primary-600 font-bold capitalize">
                {segment.replace("-", " ")}
              </span>
            ) : (
              <Link
                to={to}
                className="text-gray-400 hover:text-primary-500 transition-colors capitalize"
              >
                {segment.replace("-", " ")}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
