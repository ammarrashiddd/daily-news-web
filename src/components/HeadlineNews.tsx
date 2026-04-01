import { useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
} from "@phosphor-icons/react";

interface NewsItems {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: { small: string; large: string };
}

export default function HeadlineNews({ items }: { items: NewsItems[] }) {
  const [page, setPage] = useState(1);
  const item = items[page];
  if (!item) return <div>No data available</div>;

  return (
    <div className="max-w-7xl mx-auto h-auto">
      <div key={page} className="flex flex-row justify-between animate-fade">
        <div className="w-1/2 pr-10 flex flex-col items-start gap-5">
          <h3 className="body-large-semibold">Headline</h3>
          <h3>{item.title}</h3>
          <p>{item.contentSnippet}</p>
          <p className="flex gap-3 justify-center items-center body-medium-regular">
            <CalendarIcon size={28} />
            {new Date(item.isoDate).toLocaleString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            Baca selengkapnya
          </a>
        </div>
        <div className="w-1/2">
          <img
            src={item.image?.large || ""}
            alt={item.title}
            className="rounded-xl"
          />
        </div>
      </div>

      <div className="min-w-full flex justify-center items-center mt-15 gap-8">
        {page === 1 ? null : (
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            className="text-dark-400 hover:cursor-pointer hover:text-blue-500 hover:scale-110 transition-transform duration-150"
          >
            <ArrowLeftIcon size={22} />
          </button>
        )}

        <p className="body-small-regular text-dark-400">{page}</p>
        <p className="body-small-regular text-dark-400">dari</p>
        <p className="body-small-regular text-dark-400">5</p>

        {page === 5 ? null : (
          <button
            onClick={() =>
              setPage((prev) => Math.min(prev + 1, items.length - 1))
            }
            className="text-dark-400 hover:cursor-pointer hover:text-blue-500 hover:scale-110 transition-transform duration-150"
          >
            <ArrowRightIcon size={22} />
          </button>
        )}
      </div>
    </div>
  );
}
