"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";

const products = [
  {
    name: "Tortilla Nº 12",
    size: "12 cm",
    desc: "Ideal para tacos pequeños y esquineros. Perfecta para degustaciones o porciones ágiles, sin perder sabor ni autenticidad.",
    img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
    tags: ["Tacos", "Degustación", "Street food"],
  },
  {
    name: "Tortilla Nº 14",
    size: "14 cm",
    desc: "La medida tradicional en la cocina mexicana. Perfecta para tacos clásicos, acompañar guisos o servir con tus platillos favoritos.",
    img: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=800&q=80",
    tags: ["Clásica", "Versátil", "Tradicional"],
  },
  {
    name: "Totopos de Maíz",
    size: "Triángulo",
    desc: "Crujientes y dorados, perfectos para acompañar con guacamole, salsa o como base para nachos. Mismo maíz nixtamalizado.",
    img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&q=80",
    tags: ["Snack", "Nachos", "Guacamole"],
  },
];

export default function Products() {
  const { ref, visible } = useReveal();
  const [hover, setHover] = useState(-1);

  return (
    <section
      id="productos"
      ref={ref}
      className="bg-white py-28 lg:py-32"
    >
      {/* Header */}
      <div
        className={`text-center mb-[72px] px-9 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-9"
        }`}
      >
        <span className="font-body text-sm text-gold tracking-[5px] uppercase">
          Lo que ofrecemos
        </span>
        <h2 className="font-display text-[clamp(34px,5vw,52px)] text-brand-text font-normal mt-3.5 leading-[1.15]">
          Nuestros{" "}
          <span className="italic text-gold">Productos</span>
        </h2>
        <div className="w-14 h-px bg-gold mx-auto mt-5" />
      </div>

      {/* Cards */}
      <div className="max-w-[1240px] mx-auto px-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {products.map((p, i) => (
          <div
            key={i}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(-1)}
            className={`bg-cream overflow-hidden border cursor-pointer transition-all duration-500 ${
              hover === i
                ? "border-gold shadow-[0_20px_44px_rgba(45,35,24,0.1)]"
                : "border-brand-border-light shadow-[0_2px_8px_rgba(45,35,24,0.04)]"
            } ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            {/* Image */}
            <div className="relative h-[300px] overflow-hidden">
              <Image
                src={p.img}
                alt={p.name}
                fill
                className={`object-cover transition-transform duration-600 ${
                  hover === i ? "scale-[1.06]" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-text/25 to-transparent" />
              <div className="absolute top-4 right-4 bg-white/[0.92] backdrop-blur-lg px-4 py-1.5 border border-brand-border">
                <span className="font-display text-sm text-gold">
                  {p.size}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-7 pb-8">
              <h3 className="font-display text-2xl text-brand-text font-normal">
                {p.name}
              </h3>
              <p className="font-body text-[17px] text-brand-light leading-relaxed mt-3.5 mb-4">
                {p.desc}
              </p>
              <div className="flex gap-2 flex-wrap mb-5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-0.5 border border-brand-border font-body text-[13px] text-brand-light tracking-wide"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <Link
                href="#tienda"
                className="inline-flex items-center gap-2.5 font-body text-[15px] text-gold no-underline tracking-[2px] uppercase font-semibold transition-all duration-300 hover:gap-4"
              >
                Comprar ahora <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
