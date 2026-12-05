import { useState } from "react";
import { Link } from "react-router-dom";
import { FaYoutube, FaInstagram, FaFacebook } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { CATEGORIES } from "../data/categories.js";
import Logo from "./Logo.jsx";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email)) {
      setMessage("Format email belum benar.");
      return;
    }
    setMessage("Terima kasih, kamu sudah berlangganan.");
    setEmail("");
  }

  return (
    <footer className="bg-footer text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr_1.6fr]">
        <div>
          <Logo light size="text-xl" />
          <p className="mt-3 text-xs text-white/70">
            © 2023 Berita Kini. All Rights Reserved.
          </p>
          <p className="mt-8 text-sm font-semibold">Ikuti Kami</p>
          <div className="mt-3 flex gap-3 text-xl">
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Telusuri</h3>
          <ul className="mt-4 space-y-2 text-xs text-white/80">
            <li>
              <Link to="/" className="hover:text-white">
                Beranda
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/kategori/${c.slug}`} className="hover:text-white">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Bantuan</h3>
          <ul className="mt-4 space-y-2 text-xs text-white/80">
            <li>Kontak Kami</li>
            <li>Laporan Pembajakan</li>
            <li>Kebijakan</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Berlangganan Berita Terbaru</h3>
          <form
            onSubmit={handleSubmit}
            className="mt-4 flex rounded-md bg-white p-1"
            noValidate
          >
            <label htmlFor="email-langganan" className="sr-only">
              Email
            </label>
            <input
              id="email-langganan"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukan email"
              className="min-w-0 flex-1 px-2 text-sm text-gray-900 outline-none"
            />
            <button
              type="submit"
              className="rounded bg-primary px-3 py-2"
              aria-label="Berlangganan"
            >
              <FiSend />
            </button>
          </form>
          {message && (
            <p className="mt-2 text-xs text-white/80" role="status">
              {message}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
