"use client";

import { motion } from "framer-motion";
import { TreePine, Waves, Leaf, Users, MapPinned, Globe2 } from "lucide-react";
import { CountUp } from "@/components/CountUp";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";

const stats = [
  { icon: TreePine, value: "+713.159", label: "Árboles sembrados" },
  { icon: Waves, value: "+10.000", label: "Mangles sembrados" },
  { icon: Globe2, value: "3 países", label: "Colombia, Brasil y Perú" },
  { icon: Leaf, value: "+770.211", label: "Ton. de CO2 capturado" },
  { icon: Users, value: "895", label: "Familias beneficiadas" },
  { icon: MapPinned, value: "54", label: "Comunidades beneficiadas" },
];

export function StatsRow() {
  return (
    <section id="cifras" className="bg-forest text-white py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center mb-12">
          <p className="text-gold-light font-extrabold text-sm uppercase tracking-[0.2em] mb-3">Nuestras cifras</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold">El impacto, en números reales</h2>
        </Reveal>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={staggerItem}
              className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 flex flex-col gap-3"
            >
              <s.icon size={20} className="text-gold-light" />
              <div>
                <p className="text-2xl font-extrabold text-gold-light font-display">
                  <CountUp value={s.value} />
                </p>
                <p className="text-xs text-cream/60 mt-1 leading-snug">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
