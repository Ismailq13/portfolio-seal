import { Link, useLocation, useSearchParams } from "react-router-dom";
import { FiHome, FiChevronRight, FiExternalLink } from "react-icons/fi";
import useNews from "../hooks/useNews.jsx";
import { findCategory, SOURCES, sourceLabel } from "../data/categories.js";
import NewsCard from "../components/NewsCard.jsx";
import NewsImage from "../components/NewsImage.jsx";
import Meta from "../components/Meta.jsx";
import PopularItem from "../components/PopularItem.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { EmptyState, ErrorState, Skeleton } from "../components/StateBox.jsx";
import Comments from "../components/Comments.jsx";

export default function Detail() {
  const [params] = useSearchParams();
  const location = useLocation();
  const url = params.get("url");
  const sourceId = params.get("sumber");
  const category =
    findCategory(params.get("kategori")) ?? findCategory("terbaru");
  const source = SOURCES.some((s) => s.id === sourceId) ? sourceId : null;

  const { items, loading, error, reload } = useNews(
    source,
    source ? category[source] : null,
  );

  const fromState = location.state?.news;
  const news =
    fromState?.link === url ? fromState : items.find((n) => n.link === url);
  const others = items.filter((n) => n.link !== url);

  if (!news && loading) {
    return (
      <section className="container-page py-10">
        <Skeleton count={4} />
      </section>
    );
  }
  if (!news && error) {
    return (
      <section className="container-page py-16">
        <ErrorState onRetry={reload} />
      </section>
    );
  }
  if (!news) {
    return (
      <section className="container-page py-16 text-center">
        <EmptyState text="Berita tidak ditemukan. Bisa jadi berita ini sudah tidak ada di daftar terbaru." />
        <Link
          to="/"
          className="mt-6 inline-block text-sm text-primary hover:underline"
        >
          Kembali ke Beranda
        </Link>
      </section>
    );
  }

  const sourceName = sourceLabel(news.source);

  return (
    <div className="container-page py-8">
      <nav
        className="flex flex-wrap items-center gap-2 text-xs text-gray-500"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="flex items-center gap-1 hover:text-primary">
          <FiHome aria-hidden="true" /> Beranda
        </Link>
        <FiChevronRight aria-hidden="true" />
        <Link to={`/kategori/${category.slug}`} className="hover:text-primary">
          {category.label}
        </Link>
        <FiChevronRight aria-hidden="true" />
        <span aria-current="page">Detail</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_320px]">
        <article>
          <h1 className="text-2xl font-bold leading-snug text-gray-900 md:text-3xl">
            {news.title}
          </h1>
          <Meta label={category.label} date={news.date} />
          <NewsImage
            src={news.image}
            alt={news.title}
            className="mt-6 aspect-[16/10] w-full rounded-xl"
          />
          <p className="mt-2 text-xs text-gray-400">
            Foto dan berita: {sourceName}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-gray-700">
            {news.description}
          </p>
          <a
            href={news.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-white hover:opacity-90"
          >
            Baca artikel lengkap di {sourceName}{" "}
            <FiExternalLink aria-hidden="true" />
          </a>

          <Comments key={news.link} articleId={news.link} />

          <section className="mt-14">
            <SectionTitle
              right={
                <Link
                  to={`/kategori/${category.slug}`}
                  className="rounded-md border border-primary px-3 py-1 text-xs text-primary hover:bg-primary hover:text-white"
                >
                  Lihat Semua
                </Link>
              }
            >
              Berita Terkait
            </SectionTitle>
            {loading && <Skeleton count={3} />}
            {!loading && others.length === 0 && (
              <EmptyState text="Belum ada berita terkait." />
            )}
            {!loading && others.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-3">
                {others.slice(0, 3).map((n) => (
                  <NewsCard
                    key={n.link}
                    news={n}
                    category={category.slug}
                    label={category.label}
                  />
                ))}
              </div>
            )}
          </section>
        </article>

        <aside>
          <SectionTitle>Berita Terpopuler</SectionTitle>
          <div className="space-y-6">
            {others.slice(3, 6).map((n, i) => (
              <PopularItem
                key={n.link}
                news={n}
                rank={i + 1}
                category={category.slug}
                label={category.label}
              />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
