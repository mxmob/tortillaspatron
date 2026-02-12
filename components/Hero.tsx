"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setTimeout(() => setLoaded(true), 200);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* BG */}
      <Image
        src="https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=1920&q=80"
        alt="Tortillas de maíz artesanales"
        fill
        priority
        className={`object-cover brightness-[0.42] saturate-[0.85] transition-transform duration-[2000ms] ease-out ${
          loaded ? "scale-100" : "scale-[1.08]"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/35" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-[820px] px-8">
        <div
          className={`inline-flex items-center gap-3.5 mb-9 transition-all duration-700 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <div className="w-9 h-px bg-white/50" />
          <span className="font-body text-sm text-white/80 tracking-[5px] uppercase">
            Desde Sabadell para toda España
          </span>
          <div className="w-9 h-px bg-white/50" />
        </div>

        <h1
          className={`font-display text-[clamp(40px,7vw,82px)] text-white font-normal leading-[1.08] transition-all duration-1000 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-7"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          Tortillas y Totopos
          <br />
          <span className="italic text-gold-light">de Maíz</span>
        </h1>

        <p
          className={`font-body text-[clamp(18px,2.2vw,23px)] text-white/[0.78] leading-relaxed mt-6 max-w-[560px] mx-auto transition-all duration-700 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: "800ms" }}
        >
          100% puro maíz nixtamalizado, elaboradas artesanalmente sin
          conservadores ni añadidos
        </p>

        <div
          className={`flex gap-4 justify-center mt-11 flex-wrap transition-all duration-700 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: "1000ms" }}
        >
          <Link
            href="#tienda"
            className="px-10 py-4 bg-gold text-white no-underline font-body text-[15px] tracking-[3px] uppercase font-semibold transition-all duration-400 hover:bg-gold-light hover:-translate-y-0.5"
          >
            Comprar Ahora
          </Link>
          <Link
            href="#tradicion"
            className="px-10 py-4 border border-white/45 text-white no-underline font-body text-[15px] tracking-[3px] uppercase transition-all duration-400 hover:border-white"
          >
            Nuestra Historia
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-1000 ${
          loaded ? "opacity-55" : "opacity-0"
        }`}
        style={{ transitionDelay: "1500ms" }}
      >
        <span className="font-body text-[11px] text-white tracking-[3px] uppercase">
          Descubre
        </span>
        <div className="w-px h-9 bg-gradient-to-b from-white/60 to-transparent animate-scroll-pulse" />
      </div>
    </section>
  );
}
