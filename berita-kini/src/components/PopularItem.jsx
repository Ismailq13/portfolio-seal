import { Link } from "react-router-dom";
import { detailUrl } from "../utils/format.js";
import NewsImage from "./NewsImage.jsx";
import Meta from "./Meta.jsx";

export default function PopularItem({ news, rank, category, label }) {
  return (
    <Link
      to={detailUrl(news, category)}
      state={{ news }}
      className="group flex gap-4 md:px-4 md:first:pl-0"
    >
      <div className="relative shrink-0">
        <span className="absolute -left-2 -top-2 grid size-6 place-items-center rounded-full bg-gray-900 text-xs font-bold text-white">
          {rank}
        </span>
        <NewsImage src={news.image} alt="" className="h-20 w-28 rounded-lg" />
      </div>
      <div>
        <h3 className="line-clamp-3 text-sm font-semibold text-gray-900 group-hover:text-primary">
          {news.title}
        </h3>
        <Meta label={label} date={news.date} />
      </div>
    </Link>
  );
}
