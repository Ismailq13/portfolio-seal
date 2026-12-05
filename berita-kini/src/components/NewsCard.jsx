import { Link } from "react-router-dom";
import { detailUrl } from "../utils/format.js";
import NewsImage from "./NewsImage.jsx";
import Meta from "./Meta.jsx";

export default function NewsCard({ news, category, label }) {
  return (
    <Link
      to={detailUrl(news, category)}
      state={{ news }}
      className="group block"
    >
      <NewsImage
        src={news.image}
        alt={news.title}
        className="aspect-[4/3] w-full rounded-lg"
      />
      <h3 className="mt-3 line-clamp-3 text-sm font-semibold text-gray-900 group-hover:text-primary">
        {news.title}
      </h3>
      <Meta label={label} date={news.date} />
    </Link>
  );
}
