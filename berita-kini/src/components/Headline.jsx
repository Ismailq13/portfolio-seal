import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { detailUrl, formatDate } from "../utils/format.js";
import NewsImage from "./NewsImage.jsx";

export default function Headline({ items }) {
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;

  const news = items[index];
  const go = (step) => setIndex((index + step + items.length) % items.length);

  return (
    <section className="container-page py-10">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold text-gray-500">Headline</p>
          <h1 className="mt-3 text-2xl font-bold leading-snug text-gray-900 md:text-3xl">
            {news.title}
          </h1>
          <p className="mt-4 line-clamp-4 text-sm text-gray-500">
            {news.description}
          </p>
          <p className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <FiCalendar aria-hidden="true" /> {formatDate(news.date, true)}
          </p>
          <Link
            to={detailUrl(news, "terbaru")}
            state={{ news }}
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Baca Selengkapnya <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <NewsImage
          src={news.image}
          alt={news.title}
          className="aspect-[16/10] w-full rounded-2xl"
        />
      </div>
      <div className="mt-8 flex items-center justify-center gap-4 text-sm text-gray-600">
        <button onClick={() => go(-1)} aria-label="Headline sebelumnya">
          <FiChevronLeft />
        </button>
        <span>{index + 1}</span>
        <span className="text-gray-400">dari</span>
        <span>{items.length}</span>
        <button onClick={() => go(1)} aria-label="Headline berikutnya">
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}
