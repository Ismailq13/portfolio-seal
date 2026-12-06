import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiHome, FiChevronRight } from "react-icons/fi";
import useNews from "../hooks/useNews.jsx";
import { findCategory, SOURCES, sourceLabel } from "../data/categories.js";
import NewsCard from "../components/NewsCard.jsx";
import PopularItem from "../components/PopularItem.jsx";
import Pagination from "../components/Pagination.jsx";
import SearchBox from "../components/SearchBox.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { EmptyState, ErrorState, Skeleton } from "../components/StateBox.jsx";
import NotFound from "./NotFound.jsx";

const PER_PAGE = 9;

export default function CategoryPage() {
  const { slug } = useParams();
  return <Category key={slug} slug={slug} />;
}

function Category({ slug }) {
  const category = findCategory(slug);
  const [source, setSource] = useState("cnn");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const { items, loading, error, reload } = useNews(source, category?.[source]);

  if (!category) return <NotFound />;

  const popular = items.slice(0, 3);
  const keyword = query.trim().toLowerCase();
  const filtered = items.filter((n) => n.title.toLowerCase().includes(keyword));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ready = !loading && !error;

  function changeSource(id) {
    setSource(id);
    setPage(1);
  }

  function handleSearch(e) {
    setQuery(e.target.value);
    setPage(1);
  }

  return (
    <>
      <section className="bg-primary text-white">
        <div className="container-page py-10">
          <nav
            className="flex items-center gap-2 text-xs text-white/80"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="flex items-center gap-1 hover:text-white">
              <FiHome aria-hidden="true" /> Beranda
            </Link>
            <FiChevronRight aria-hidden="true" />
            <span aria-current="page">{category.label}</span>
          </nav>
          <h1 className="mt-3 text-3xl font-bold">{category.label}</h1>
        </div>
      </section>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_320px]">
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex gap-2"
              role="tablist"
              aria-label="Pilih sumber berita"
            >
              {SOURCES.map((s) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={source === s.id}
                  onClick={() => changeSource(s.id)}
                  className={`rounded-full px-4 py-1.5 text-sm ${source === s.id ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <SearchBox value={query} onChange={handleSearch} />
          </div>

          {loading && <Skeleton count={9} />}
          {error && <ErrorState onRetry={reload} />}
          {ready && visible.length === 0 && (
            <EmptyState
              text={
                query
                  ? `Tidak ada berita "${query}" di ${sourceLabel(source)}.`
                  : "Belum ada berita di kategori ini."
              }
            />
          )}
          {ready && visible.length > 0 && (
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3">
              {visible.map((news) => (
                <NewsCard
                  key={news.link}
                  news={news}
                  category={slug}
                  label={category.label}
                />
              ))}
            </div>
          )}
          {ready && (
            <Pagination
              page={page}
              totalItems={filtered.length}
              perPage={PER_PAGE}
              onChange={setPage}
            />
          )}
        </section>

        <aside>
          <SectionTitle>Berita Terpopuler</SectionTitle>
          <div className="space-y-6">
            {popular.map((news, i) => (
              <PopularItem
                key={news.link}
                news={news}
                rank={i + 1}
                category={slug}
                label={category.label}
              />
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
