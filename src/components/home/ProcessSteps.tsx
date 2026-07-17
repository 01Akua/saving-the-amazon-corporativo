"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sprout, Trees, Tag, MapPin, Mail, ShieldCheck, Satellite } from "lucide-react";
import { TextReveal } from "@/components/TextReveal";
import { Reveal } from "@/components/Reveal";

const steps = [
  { icon: Sprout, title: "Viveros", text: "La comunidad recolecta las semillas y plántulas nativas." },
  { icon: Trees, title: "Siembra", text: "La comunidad siembra los árboles y/o los mangles." },
  { icon: Tag, title: "Marcación", text: "La comunidad marca con tu nombre el árbol sembrado." },
  { icon: MapPin, title: "Geolocalización", text: "La comunidad registra las coordenadas del árbol." },
  { icon: Mail, title: "Notificación", text: "Enviamos a tu correo la fotografía y el certificado del árbol." },
  { icon: ShieldCheck, title: "Mantenimiento", text: "Las comunidades cuidan tu árbol durante 36 meses." },
  { icon: Satellite, title: "Geoforest", text: "En esta plataforma puedes ver tus árboles sembrados." },
];

export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="proceso" className="mx-auto max-w-5xl px-5 sm:px-8 py-24">
      <div className="text-center mb-16">
        <Reveal>
          <p className="text-gold font-extrabold text-sm uppercase tracking-[0.2em] mb-3">Cómo funciona</p>
        </Reveal>
        <TextReveal
          as="h2"
          text="Nuestro proceso de siembra"
          className="font-display text-3xl sm:text-4xl font-extrabold text-forest"
        />
      </div>

      <div ref={ref} className="relative pl-16 sm:pl-20">
        <div className="absolute left-6 sm:left-8 top-2 bottom-2 w-px bg-forest/10" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-6 sm:left-8 top-2 w-px bg-gold origin-top"
        />

        <div className="space-y-10">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.05} className="relative">
              <div className="absolute -left-16 sm:-left-20 top-0 w-11 h-11 rounded-full bg-forest text-gold-light flex items-center justify-center border-4 border-cream-soft shadow-sm">
                <step.icon size={18} />
              </div>
              <span className="text-xs font-extrabold text-gold uppercase tracking-widest">0{i + 1}</span>
              <h3 className="font-display font-extrabold text-lg text-forest mt-0.5 mb-1.5">{step.title}</h3>
              <p className="text-sm text-forest/70 leading-relaxed max-w-md">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
