export default function ValueStrip() {
  const values = [
    { icon: "🌽", title: "100% Natural", desc: "Sin aditivos artificiales" },
    { icon: "⚗️", title: "Nixtamalizado", desc: "Proceso ancestral mexicano" },
    { icon: "🍃", title: "Sin Conservadores", desc: "Ingredientes puros" },
    { icon: "👨‍🍳", title: "Artesanal", desc: "Elaboración tradicional" },
  ];

  return (
    <section className="bg-cream border-b border-brand-border-light">
      <div className="max-w-[1240px] mx-auto px-9 py-13 grid grid-cols-2 md:grid-cols-4 gap-6">
        {values.map((v, i) => (
          <div
            key={i}
            className={`text-center py-3.5 px-3 ${
              i < values.length - 1
                ? "md:border-r md:border-brand-border-light"
                : ""
            }`}
          >
            <div className="text-[30px] mb-2.5">{v.icon}</div>
            <div className="font-display text-[15px] text-brand-text tracking-[2px] uppercase mb-1">
              {v.title}
            </div>
            <div className="font-body text-[15px] text-brand-light">
              {v.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
