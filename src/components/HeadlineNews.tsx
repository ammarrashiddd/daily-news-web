import { useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
} from "@phosphor-icons/react";
import { useNavigate, useParams } from "react-router";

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
  const [page, setPage] = useState(1);
  const item = items[page];
  const navigate = useNavigate();
  const { type } = useParams();

  if (!item) return <div>No data available</div>;

  const handleDetail = (e: React.MouseEvent) => {
    e.preventDefault();

    // Eksplorasi tipe dari link asli jika params.type tidak ada
    const categoryFromLink = item.link.split("/")[3];
    const finalType = type || categoryFromLink;

    // Buat slug dari judul
    const slug = item.title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

    // Navigasi
    navigate(`/cnn-news/${finalType}/${slug}`, {
      state: { newsItem: item, allNews: items },
    });
  };

  return (
    <div className="max-w-7xl mx-auto h-auto">
      <div
        key={page}
        className={`flex ${classCondition.direction} justify-between animate-fade`}
      >
        <div
          className={`${classCondition.width} pr-10 flex flex-col items-start gap-5`}
        >
          <h3 className="body-large-semibold">{classCondition.label}</h3>
          <h3
            onClick={handleDetail}
            className="hover:cursor-pointer hover:underline underline-offset-4"
          >
            {item.title}
          </h3>
          <p>{item.contentSnippet}</p>
          <p className="flex gap-3 justify-center items-center body-medium-regular">
            <CalendarIcon size={28} />
            {new Date(item.isoDate).toLocaleString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
          <button
            onClick={handleDetail}
            className="text-primary-600 hover:underline"
          >
            Baca selengkapnya
          </button>
        </div>
        <div className={`${classCondition.width} ${classCondition.padding}`}>
          <img
            src={item.image?.large || ""}
            alt={item.title}
            onClick={handleDetail}
            className="rounded-xl hover:cursor-pointer hover:brightness-80"
          />
        </div>
      </div>

      <div
        className={`min-w-full flex justify-center items-center ${classCondition.margin} gap-8`}
      >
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
