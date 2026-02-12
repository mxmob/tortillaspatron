"use client";

import { useCountUp } from "@/hooks/useCountUp";

export default function Stats() {
  const s1 = useCountUp(500, 2000);
  const s2 = useCountUp(15, 1500);
  const s3 = useCountUp(50, 1800);

  const stats = [
    { ...s1, suffix: "+", label: "Restaurantes confían en nosotros" },
    { ...s2, suffix: " años", label: "De tradición artesanal" },
    { ...s3, suffix: "+", label: "Puntos de distribución" },
  ];

  return (
    <section className="bg-gradient-to-br from-gold to-gold-light py-16">
      <div className="max-w-[1240px] mx-auto px-9 grid grid-cols-1 sm:grid-cols-3 gap-7 text-center">
        {stats.map((s, i) => (
          <div key={i} ref={s.ref} className="py-4">
            <div className="font-display text-[52px] text-white font-normal leading-none">
              {s.count}
              {s.suffix}
            </div>
            <div className="font-body text-[15px] text-white/75 mt-2 tracking-[2px] uppercase">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
