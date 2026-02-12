"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Productos", href: "#productos" },
  { label: "Tradición", href: "#tradicion" },
  { label: "Restaurantes", href: "#restaurantes" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/[0.92] backdrop-blur-2xl border-b border-brand-border"
          : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-[1240px] mx-auto px-9 flex items-center justify-between transition-all duration-400 ${
          scrolled ? "h-[70px]" : "h-[86px]"
        }`}
      >
        {/* Logo */}
        <Link href="#inicio" className="flex items-center gap-3.5 no-underline">
          <div className="w-11 h-11 rounded-full border-2 border-gold flex items-center justify-center font-display text-xl text-gold font-bold">
            P
          </div>
          <div>
            <div
              className={`font-display text-[17px] tracking-[3px] font-semibold uppercase transition-colors duration-400 ${
                scrolled ? "text-brand-text" : "text-white"
              }`}
            >
              El Patrón
            </div>
            <div
              className={`font-body text-[10.5px] tracking-[4px] uppercase transition-colors duration-400 ${
                scrolled ? "text-gold" : "text-white/75"
              }`}
            >
              Tortillas de Maíz
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`font-body text-[15px] tracking-[2px] uppercase no-underline border-b border-transparent pb-0.5 transition-all duration-300 hover:text-gold hover:border-gold ${
                scrolled ? "text-brand-mid" : "text-white/85"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#tienda"
            className={`px-6 py-2.5 font-body text-sm tracking-[3px] uppercase no-underline border transition-all duration-300 hover:bg-gold hover:text-white hover:border-gold ${
              scrolled
                ? "border-gold text-gold"
                : "border-white/50 text-white"
            }`}
          >
            Tienda
          </Link>
        </div>

        {/* Mobile btn */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`lg:hidden bg-transparent border-none text-2xl cursor-pointer transition-colors ${
            scrolled ? "text-brand-text" : "text-white"
          }`}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-cream px-9 py-5 flex flex-col gap-5 border-t border-brand-border">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-brand-mid no-underline font-body text-lg tracking-[2px] uppercase"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
