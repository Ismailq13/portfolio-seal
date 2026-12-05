import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="text-5xl font-extrabold text-primary">404</p>
      <p className="mt-3 text-gray-600">
        Halaman yang kamu cari tidak ditemukan.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm text-white"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}
