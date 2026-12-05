import { useEffect, useState } from "react";

const SLIDES = [
  {
    title: "Petualangan Edukatif bersama Malang Mbois City Tour!",
    text: "Petualangan Edukatif bersama Malang Mbois City Tour!",
    image: "",
  },
  {
    title: "Jelajah Kuliner Nusantara Akhir Pekan",
    text: "Temukan rasa khas dari berbagai daerah.",
    image: "",
  },
  {
    title: "Berlangganan Berita Kini, Gratis!",
    text: "Ringkasan berita terbaru setiap pagi.",
    image: "",
  },
];

export default function PromoBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      5000,
    );
    return () => clearInterval(id);
  }, []);

  const slide = SLIDES[index];

  return (
    <section className="container-page py-10" aria-label="Promo">
      <div className="grid min-h-56 items-center gap-6 rounded-2xl bg-promo px-8 py-10 text-white md:grid-cols-2 md:px-12">
        <div>
          <h2 className="text-2xl font-bold leading-tight md:text-4xl">
            {slide.title}
          </h2>
          <p className="mt-3 text-sm text-white/90">{slide.text}</p>
        </div>
        {slide.image && (
          <img src={slide.image} alt="" className="mx-auto max-h-52" />
        )}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setIndex(i)}
            aria-label={`Tampilkan promo ${i + 1}`}
            className={`size-2 rounded-full ${i === index ? "bg-primary" : "bg-gray-300"}`}
          />
        ))}
      </div>
    </section>
  );
}
