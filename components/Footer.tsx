import Link from "next/link";

const navLinks = ["Inicio", "Tienda", "Productos", "Nuestra historia"];
const infoLinks = [
  "Blog de la Tortilla",
  "Preguntas Frecuentes",
  "Términos y Condiciones",
  "Aviso de Privacidad",
];

export default function Footer() {
  return (
    <footer className="bg-cream pt-[72px] border-t border-brand-border">
      <div className="max-w-[1240px] mx-auto px-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 lg:gap-[52px]">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3.5 mb-5">
            <div className="w-11 h-11 rounded-full border-2 border-gold flex items-center justify-center font-display text-xl text-gold">
              P
            </div>
            <div>
              <div className="font-display text-lg text-brand-text tracking-[3px]">
                El Patrón
              </div>
              <div className="font-body text-[11px] text-gold tracking-[4px] uppercase">
                Tortillas
              </div>
            </div>
          </div>
          <p className="font-body text-base text-brand-light leading-[1.8] max-w-[280px]">
            Fabricantes de tortillas y totopos de maíz 100% natural. Desde
            Sabadell, vendemos a toda España.
          </p>
        </div>

        {/* Nav links */}
        <div>
          <div className="font-body text-xs text-gold tracking-[3px] uppercase mb-5">
            Navegación
          </div>
          {navLinks.map((l) => (
            <Link
              key={l}
              href="#"
              className="block font-body text-base text-brand-light no-underline mb-2.5 transition-colors duration-300 hover:text-gold"
            >
              {l}
            </Link>
          ))}
        </div>

        {/* Info links */}
        <div>
          <div className="font-body text-xs text-gold tracking-[3px] uppercase mb-5">
            Información
          </div>
          {infoLinks.map((l) => (
            <Link
              key={l}
              href="#"
              className="block font-body text-base text-brand-light no-underline mb-2.5 transition-colors duration-300 hover:text-gold"
            >
              {l}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <div className="font-body text-xs text-gold tracking-[3px] uppercase mb-5">
            Contacto
          </div>
          <div className="font-body text-base text-brand-light leading-8">
            <p>Ctra. Barcelona 647</p>
            <p>Sabadell, 08204</p>
            <p className="mt-1.5">
              <a
                href="tel:613111453"
                className="text-brand-text no-underline font-medium hover:text-gold transition-colors"
              >
                613 11 14 53
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1240px] mx-auto mt-[52px] px-9 py-5 border-t border-brand-border-light flex justify-between items-center flex-wrap gap-3.5">
        <span className="font-body text-sm text-brand-light">
          © {new Date().getFullYear()} Tortillas El Patrón S.L. Todos los
          derechos reservados.
        </span>
        <div className="flex gap-5">
          {["Facebook", "Instagram"].map((s) => (
            <a
              key={s}
              href="#"
              className="font-body text-sm text-brand-light no-underline transition-colors duration-300 hover:text-gold"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
