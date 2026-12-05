export function formatDate(value, long = false) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: long ? "long" : "short",
    year: "numeric",
  });
}

export function detailUrl(news, categorySlug) {
  const params = new URLSearchParams({
    sumber: news.source,
    kategori: categorySlug,
    url: news.link,
  });
  return `/berita?${params}`;
}

export function mergeByDate(...lists) {
  return lists.flat().sort((a, b) => new Date(b.date) - new Date(a.date));
}
