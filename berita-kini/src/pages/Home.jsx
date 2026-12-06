import { useState } from "react";
import Headline from "../components/Headline.jsx";
import PopularItem from "../components/PopularItem.jsx";
import NewsCard from "../components/NewsCard.jsx";
import Pagination from "../components/Pagination.jsx";
import PromoBanner from "../components/PromoBanner.jsx";
import SearchBox from "../components/SearchBox.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { EmptyState, ErrorState, Skeleton } from "../components/StateBox.jsx";
import { sourceLabel } from "../data/categories.js";
import useNews from "../hooks/useNews.jsx";
import { mergeByDate } from "../utils/format.js";

const PER_PAGE = 8;

export default function Home() {
  const cnn = useNews("cnn", "terbaru");
  const antara = useNews("antara", "terbaru");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const loading = cnn.loading || antara.loading;
  const allFailed = cnn.error && antara.error;
  const items = mergeByDate(cnn.items, antara.items);

  if (loading) {
    return (
      <section className="container-page py-10">
        <Skeleton />
      </section>
    );
  }
  if (allFailed) {
    const retry = () => {
      cnn.reload();
      antara.reload();
    };
    return (
      <section className="container-page py-16">
        <ErrorState onRetry={retry} />
      </section>
    );
  }
  if (items.length === 0) {
    return (
      <section className="container-page py-16">
        <EmptyState text="Belum ada berita untuk ditampilkan." />
      </section>
    );
  }

  const headline = items.slice(0, 5);
  const popular = items.slice(5, 8);
  const rest = items.slice(8);

  const keyword = query.trim().toLowerCase();
  const filtered = rest.filter((n) => n.title.toLowerCase().includes(keyword));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function handleSearch(e) {
    setQuery(e.target.value);
    setPage(1);
  }

  return (
    <>
      <Headline items={headline} />

      <section className="container-page py-10">
        <SectionTitle>Berita Terpopuler</SectionTitle>
        <div className="grid gap-8 md:grid-cols-3 md:divide-x md:divide-gray-100">
          {popular.map((news, i) => (
            <PopularItem
              key={news.link}
              news={news}
              rank={i + 1}
              category="terbaru"
              label={sourceLabel(news.source)}
            />
          ))}
        </div>
      </section>

      <section className="container-page py-10">
        <SectionTitle
          right={<SearchBox value={query} onChange={handleSearch} />}
        >
          Rekomendasi Untuk Anda
        </SectionTitle>
        {visible.length === 0 ? (
          <EmptyState text={`Tidak ada berita yang cocok dengan "${query}".`} />
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {visible.map((news) => (
              <NewsCard
                key={news.link}
                news={news}
                category="terbaru"
                label={sourceLabel(news.source)}
              />
            ))}
          </div>
        )}
        <Pagination
          page={page}
          totalItems={filtered.length}
          perPage={PER_PAGE}
          onChange={setPage}
        />
      </section>

      <PromoBanner />
    </>
  );
}
