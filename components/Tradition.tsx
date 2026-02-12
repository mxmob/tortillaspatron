"use client";

import Link from "next/link";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";

export default function Tradition() {
  const { ref, visible } = useReveal();

  return (
    <section id="tradicion" ref={ref} className="bg-sand overflow-hidden">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[640px]">
        {/* Image */}
        <div className="relative overflow-hidden min-h-[400px] lg:min-h-[480px]">
          <Image
            src="https://images.unsplash.com/photo-1604467707321-70d009801bf5?w=900&q=80"
            alt="Proceso de nixtamalización"
            fill
            className={`object-cover transition-transform duration-[1400ms] ${
              visible ? "scale-100" : "scale-[1.08]"
            }`}
          />
          <div
            className={`absolute top-8 left-8 right-8 bottom-8 border border-white/25 transition-opacity duration-1000 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: "500ms" }}
          />
        </div>

        {/* Content */}
        <div
          className={`flex flex-col justify-center px-10 py-16 lg:px-14 lg:py-[72px] transition-all duration-700 ${
            visible
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-9"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <span className="font-body text-sm text-gold tracking-[5px] uppercase">
            Nuestra esencia
          </span>

          <h2 className="font-display text-[clamp(30px,3.5vw,46px)] text-brand-text font-normal mt-3.5 leading-[1.2]">
            Aquí manda la
            <br />
            <span className="italic text-gold">tradición</span>
          </h2>

          <div className="w-12 h-px bg-gold my-7" />

          <p className="font-body text-lg text-brand-mid leading-[1.8]">
            En Tortillas El Patrón, ofrecemos lo mejor de la tradición culinaria
            mexicana. Nuestras tortillas y totopos son el resultado de un proceso
            artesanal, desde la siembra del maíz hasta la nixtamalización y la
            molienda, sin conservantes ni añadidos.
          </p>
          <p className="font-body text-lg text-brand-mid leading-[1.8] mt-4">
            Nuestra promesa de calidad y autenticidad es el compromiso que
            mantenemos con cada cliente. Las preferidas por los mejores chefs y
            restaurantes de comida mexicana.
          </p>

          <Link
            href="#contacto"
            className="inline-block self-start mt-9 px-9 py-3.5 border border-gold text-gold no-underline font-body text-[15px] tracking-[3px] uppercase transition-all duration-400 hover:bg-gold hover:text-white"
          >
            Haz tu pedido
          </Link>
        </div>
      </div>
    </section>
  );
}
