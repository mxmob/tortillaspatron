"use client";

import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

const benefits = [
  "Precios especiales por volumen",
  "Entrega regular programada",
  "Refrigerador/mostrador incluido",
  "Asesoramiento personalizado",
];

const cards = [
  {
    icon: "🏪",
    title: "Conviértete en distribuidor",
    desc: "Si tienes una tienda o restaurante y quieres ser parte de nuestra red de distribución, te equipamos con un refrigerador y excelentes planes para comenzar.",
  },
  {
    icon: "✨",
    title: "Calidad garantizada",
    desc: "Cada tortilla pasa por estrictos controles de calidad. Textura perfecta, sabor inconfundible, consistencia en cada entrega.",
  },
];

export default function Restaurants() {
  const { ref, visible } = useReveal();

  return (
    <section id="restaurantes" ref={ref} className="bg-sand py-28 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-9 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-[72px] items-center">
        {/* Text */}
        <div
          className={`transition-all duration-700 ${
            visible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-9"
          }`}
        >
          <span className="font-body text-sm text-gold tracking-[5px] uppercase">
            Para profesionales
          </span>
          <h2 className="font-display text-[clamp(30px,3.5vw,46px)] text-brand-text font-normal mt-3.5 leading-[1.2]">
            Servicio a
            <br />
            <span className="italic text-gold">restaurantes</span>
          </h2>
          <div className="w-12 h-px bg-gold my-5" />
          <p className="font-body text-lg text-brand-mid leading-[1.8]">
            ¿Eres propietario de un restaurante? Descubre nuestras ofertas
            especiales para negocios. Garantiza la calidad y autenticidad de tus
            platillos con nuestras tortillas y totopos.
          </p>

          <div className="flex flex-col gap-3.5 mt-7">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-gold rotate-45 shrink-0" />
                <span className="font-body text-[17px] text-brand-mid">
                  {b}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="#contacto"
            className="inline-block mt-9 px-10 py-4 bg-gold text-white no-underline font-body text-[15px] tracking-[3px] uppercase font-semibold transition-all duration-400 hover:bg-gold-light hover:-translate-y-0.5"
          >
            Solicitar información
          </Link>
        </div>

        {/* Cards */}
        <div
          className={`flex flex-col gap-5 transition-all duration-700 ${
            visible
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-9"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          {cards.map((c, i) => (
            <div
              key={i}
              className="bg-white border border-brand-border-light p-9 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(45,35,24,0.08)]"
            >
              <div className="text-[32px] mb-3.5">{c.icon}</div>
              <h3 className="font-display text-[22px] text-brand-text font-normal mb-2.5">
                {c.title}
              </h3>
              <p className="font-body text-[17px] text-brand-light leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
