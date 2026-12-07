
"use client";

import { useState } from "react";
import {
  ArrowRight,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { messages } from "@/lib/translations";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Cases() {
  const { locale } = useLanguage();

  const t = messages[locale].cases;

  const cases = t.items.map((item) => ({
    ...item,
    images: item.images || [item.image],
  }));

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const [activeImages, setActiveImages] = useState(
    cases.map(() => 0)
  );

  const changeImage = (cardIndex, direction) => {
    const totalImages = cases[cardIndex].images.length;

    setActiveImages((prev) =>
      prev.map((current, index) => {
        if (index !== cardIndex) return current;

        return (current + direction + totalImages) % totalImages;
      })
    );
  };

  return (
    <section id="cases" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-semibold uppercase tracking-[0.3em] text-secondary">
              {t.badge}
            </span>

            <h2 className="mt-4 text-4xl font-bold text-primary lg:text-5xl">
              {t.title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-text">
              {t.description}
            </p>
          </div>

          <a
            href="https://www.instagram.com/fundacoesjama/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-secondary transition-all hover:gap-4"
          >
            {t.button}
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {cases.map((item, index) => {
            const images = item.images;
            const currentImage = activeImages[index];

            return (
              <article
                key={index}
                className="group overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-secondary hover:shadow-2xl"
              >

                {/* Carrossel */}
                <div className="relative h-80 overflow-hidden">

                  <img
                    key={currentImage}
                    src={`${basePath}${images[currentImage]}`}
                    alt={`${item.title} - imagem ${currentImage + 1}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

                  {/* Setas */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={() => changeImage(index, -1)}
                        aria-label="Imagem anterior"
                        className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition hover:scale-110 hover:bg-white"
                      >
                        <ChevronLeft size={22} />
                      </button>

                      <button
                        onClick={() => changeImage(index, 1)}
                        aria-label="Próxima imagem"
                        className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition hover:scale-110 hover:bg-white"
                      >
                        <ChevronRight size={22} />
                      </button>
                    </>
                  )}

                  {/* Indicadores */}
                  {images.length > 1 && (
                    <div className="absolute bottom-5 left-0 flex w-full justify-center gap-2">
                      {images.map((_, imageIndex) => (
                        <button
                          key={imageIndex}
                          onClick={() =>
                            setActiveImages((prev) =>
                              prev.map((current, cardIndex) =>
                                cardIndex === index
                                  ? imageIndex
                                  : current
                              )
                            )
                          }
                          aria-label={`Ir para imagem ${imageIndex + 1}`}
                          className={`h-2 rounded-full transition-all ${
                            currentImage === imageIndex
                              ? "w-6 bg-white"
                              : "w-2 bg-white/60 hover:bg-white"
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Contador */}
                  {images.length > 1 && (
                    <span className="absolute bottom-4 right-4 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white">
                      {currentImage + 1} / {images.length}
                    </span>
                  )}

                </div>

                {/* Conteúdo */}
                <div className="p-8">
                  <div className="flex items-center gap-2 text-sm text-text">
                    <MapPin size={16} className="text-secondary" />
                    {item.city}
                  </div>

                  <h3 className="mt-3 text-2xl font-bold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-text">
                    {item.description}
                  </p>
                </div>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
