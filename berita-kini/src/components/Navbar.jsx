import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { CATEGORIES } from "../data/categories.js";
import Logo from "./Logo.jsx";

const MENU = [
  { to: "/", label: "Beranda" },
  ...CATEGORIES.map((c) => ({ to: `/kategori/${c.slug}`, label: c.label })),
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  function linkClass({ isActive }) {
    if (solid)
      return isActive
        ? "font-bold text-white"
        : "text-white/80 hover:text-white";
    return isActive
      ? "font-semibold text-primary"
      : "text-gray-500 hover:text-primary";
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${solid ? "bg-primary shadow" : "bg-white"}`}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo light={solid} />
        </Link>
        <ul className="hidden gap-6 text-sm lg:flex">
          {MENU.map((m) => (
            <li key={m.to}>
              <NavLink to={m.to} end className={linkClass}>
                {m.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button
          className={`text-2xl lg:hidden ${solid ? "text-white" : "text-gray-700"}`}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
      {open && (
        <ul className="container-page flex flex-col gap-3 pb-4 text-sm lg:hidden">
          {MENU.map((m) => (
            <li key={m.to}>
              <NavLink
                to={m.to}
                end
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {m.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
