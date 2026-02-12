"use client";

import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";

const images = [
  {
    url: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
    alt: "Tacos de maíz artesanales",
    span: "col-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?w=600&q=80",
    alt: "Tortillas frescas",
    span: "col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?w=600&q=80",
    alt: "Preparación de tacos",
    span: "col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&q=80",
    alt: "Tortillas de maíz",
    span: "col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=600&q=80",
    alt: "Nachos y totopos",
    span: "col-span-2",
  },
];

export default function Gallery() {
  const { ref, visible } = useReveal();

  return (
    <section ref={ref} className="bg-white py-24 lg:py-28">
      <div
        className={`text-center mb-14 px-9 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
        }`}
      >
        <span className="font-body text-sm text-gold tracking-[5px] uppercase">
          Inspiración
        </span>
        <h2 className="font-display text-[clamp(30px,4vw,46px)] text-brand-text font-normal mt-3">
          Tus recetas merecen un sabor{" "}
          <span className="italic text-gold">auténtico</span>
        </h2>
      </div>

      <div className="max-w-[1240px] mx-auto px-9 grid grid-cols-2 lg:grid-cols-3 gap-3.5">
        {images.map((img, i) => (
          <div
            key={i}
            className={`relative overflow-hidden h-[200px] sm:h-[260px] lg:h-[300px] ${img.span} group ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-9"
            }`}
            style={{
              transition: `all 0.6s ease ${i * 100}ms`,
            }}
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
