export const DUMMY = Array.from({ length: 24 }, (_, i) => ({
  title: `Contoh judul berita nomor ${i + 1} untuk mengecek tampilan kartu berita`,
  link: `https://example.com/berita-${i + 1}`,
  description: "Ringkasan berita contoh. Nanti diganti data asli dari API.",
  date: "2024-01-22T08:00:00.000Z",
  image: `https://picsum.photos/seed/berita${i}/600/400`,
  source: i % 2 === 0 ? "cnn" : "antara",
}));
