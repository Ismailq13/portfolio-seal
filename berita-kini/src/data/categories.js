export const CATEGORIES = [
  { slug: "terbaru", label: "Terbaru", cnn: "terbaru", antara: "terbaru" },
  { slug: "nasional", label: "Nasional", cnn: "nasional", antara: "politik" },
  {
    slug: "internasional",
    label: "Internasional",
    cnn: "internasional",
    antara: "dunia",
  },
  { slug: "ekonomi", label: "Ekonomi", cnn: "ekonomi", antara: "ekonomi" },
  { slug: "olahraga", label: "Olahraga", cnn: "olahraga", antara: "olahraga" },
  { slug: "teknologi", label: "Teknologi", cnn: "teknologi", antara: "tekno" },
  { slug: "hiburan", label: "Hiburan", cnn: "hiburan", antara: "hiburan" },
  {
    slug: "gaya-hidup",
    label: "Gaya Hidup",
    cnn: "gayahidup",
    antara: "lifestyle",
  },
];

export const SOURCES = [
  { id: "cnn", label: "CNN Indonesia" },
  { id: "antara", label: "Antara" },
];

export function findCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function sourceLabel(id) {
  return SOURCES.find((s) => s.id === id)?.label ?? id;
}
