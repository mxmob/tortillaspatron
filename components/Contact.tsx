"use client";

import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

export default function Contact() {
  const { ref, visible } = useReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "informes",
    business: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // TODO: integrate with API
    await new Promise((r) => setTimeout(r, 1000));
    setSending(false);
    alert("Mensaje enviado correctamente");
    setFormData({ name: "", email: "", subject: "informes", business: "", message: "" });
  };

  const inputClass =
    "w-full py-3.5 bg-transparent border-0 border-b border-brand-border font-body text-[17px] text-brand-text outline-none transition-colors duration-300 focus:border-gold placeholder:text-brand-light/50";

  return (
    <section id="contacto" ref={ref} className="bg-white py-28 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-9">
        {/* Header */}
        <div
          className={`text-center mb-[72px] transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
          }`}
        >
          <span className="font-body text-sm text-gold tracking-[5px] uppercase">
            Hablemos
          </span>
          <h2 className="font-display text-[clamp(30px,4vw,46px)] text-brand-text font-normal mt-3">
            <span className="italic text-gold">Contacto</span>
          </h2>
          <div className="w-14 h-px bg-gold mx-auto mt-1" />
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-[72px] transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          {/* Info */}
          <div>
            <div className="mb-9">
              <h3 className="font-display text-[21px] text-brand-text font-normal mb-3.5">
                Tortillas El Patrón S.L.
              </h3>
              <div className="font-body text-[17px] text-brand-light leading-8">
                <p>Carretera Barcelona 647</p>
                <p>Sabadell, 08204</p>
                <p>Barcelona, España</p>
              </div>
            </div>

            <div className="mb-9">
              <div className="font-body text-[13px] text-gold tracking-[3px] uppercase mb-2.5">
                Teléfono
              </div>
              <a
                href="tel:613111453"
                className="font-display text-[22px] text-brand-text no-underline hover:text-gold transition-colors"
              >
                613 11 14 53
              </a>
            </div>

            <div>
              <div className="font-body text-[13px] text-gold tracking-[3px] uppercase mb-2.5">
                Síguenos
              </div>
              <div className="flex gap-2.5">
                {["Facebook", "Instagram"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="px-4 py-2 border border-brand-border font-body text-sm text-brand-light no-underline tracking-wide transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="font-body text-xs text-gold tracking-[3px] uppercase">
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-body text-xs text-gold tracking-[3px] uppercase">
                  Asunto
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="informes">Informes</option>
                  <option value="facturacion">Facturación</option>
                  <option value="ventas">Ventas</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-body text-xs text-gold tracking-[3px] uppercase">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-body text-xs text-gold tracking-[3px] uppercase">
                  Restaurante / Particular
                </label>
                <input
                  type="text"
                  value={formData.business}
                  onChange={(e) =>
                    setFormData({ ...formData, business: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="font-body text-xs text-gold tracking-[3px] uppercase">
                  Mensaje
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-9 px-12 py-4 bg-gold border-none text-white cursor-pointer font-body text-[15px] tracking-[3px] uppercase font-semibold transition-all duration-400 hover:bg-gold-light hover:-translate-y-0.5 disabled:opacity-60"
            >
              {sending ? "Enviando..." : "Enviar mensaje"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
