"use client";

import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";

const allies = ["Siemens Energy", "Banco de Bogotá", "RCN Radio", "NTN24", "Puntos Verdes", "AATICAM"];

export function AlliesMarquee() {
  return (
    <section className="border-y border-forest/10 bg-cream/50">
      <div className="py-14">
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-center text-sm font-extrabold uppercase tracking-[0.2em] text-forest/50 mb-8">
            Conoce a las empresas y organizaciones que ya están sembrando
          </p>
        </Reveal>
        <Marquee
          items={allies.map((name) => (
            <span key={name} className="text-2xl font-display font-extrabold text-forest/30 whitespace-nowrap">
              {name}
            </span>
          ))}
        />
      </div>
    </section>
  );
}
