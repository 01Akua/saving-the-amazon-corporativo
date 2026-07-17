"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, TreePine, Users, Leaf, Calculator, ArrowRight, Award } from "lucide-react";
import { asset } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";
import { Marquee } from "@/components/Marquee";

type Segment = "empresas" | "fundaciones" | "carbono";

const segments: { id: Segment; label: string; text: string }[] = [
  {
    id: "empresas",
    label: "Empresas",
    text: "Cumple la Ley 2173, involucra a tus colaboradores y compensa tu huella con impacto social real.",
  },
  {
    id: "fundaciones",
    label: "Fundaciones",
    text: "Súmate como aliado estratégico a nuestros convenios con autoridades y comunidades indígenas.",
  },
  {
    id: "carbono",
    label: "Compradores de bonos de carbono",
    text: "Apoya nuestros proyectos de carbono ARR en desarrollo con comunidades de la Amazonía.",
  },
];

const allies = ["Siemens Energy", "Banco de Bogotá", "RCN Radio", "NTN24", "Puntos Verdes"];

const offerings = [
  {
    icon: TreePine,
    title: "Bosques con Propósito",
    text: "Convierte la huella de carbono de tu empresa en una huella de vida. Cada árbol sembrado en alianza con comunidades indígenas captura emisiones, protege la biodiversidad y asegura la conservación del agua.",
  },
  {
    icon: ShieldCheck,
    title: "Cumplimiento Ley 2173 de 2021",
    text: "Asesoramos y acompañamos a las empresas en el cumplimiento normativo de la Ley 2173, la compensación ambiental voluntaria y su transición hacia la sostenibilidad.",
  },
  {
    icon: Users,
    title: "Siembra presencial empresarial",
    text: "Une a tu equipo en un acto de agradecimiento a la Madre Tierra. Una jornada para fortalecer los lazos como equipo, sembrar tu bosque y marcar el árbol con tu nombre.",
  },
  {
    icon: Leaf,
    title: "Compensación ambiental con impacto social",
    text: "Apoyamos a las empresas a cumplir los requisitos técnicos y legales de las autoridades ambientales para la compensación forestal.",
  },
  {
    icon: Award,
    title: "Proyectos de carbono ARR",
    text: "Conoce y apoya nuestro proyecto ambiental y social de Bonos de Carbono ARR, que se viene desarrollando con las comunidades indígenas y trae beneficios para la Amazonía del Guainía y el planeta.",
  },
];

export default function EmpresasPage() {
  const [segment, setSegment] = useState<Segment>("empresas");
  const [footprint, setFootprint] = useState(50);
  const active = segments.find((s) => s.id === segment)!;

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src={asset("/images/aldea-amazonia.jpg")} alt="" fill preload={true} className="object-cover" />
            <div className="absolute inset-0 bg-forest-dark/70" />
          </div>
          <div className="relative mx-auto max-w-5xl px-5 sm:px-8 py-24 sm:py-32 text-center">
            <p className="text-gold-light font-extrabold text-sm uppercase tracking-[0.2em] mb-4">
              Proyectos para empresas
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
              Conoce nuestros proyectos ambientales y sociales
            </h1>
          </div>
        </section>

        {/* Segmentación por tipo de aliado */}
        <section className="bg-cream-soft border-b border-forest/10">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10">
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {segments.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSegment(s.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-colors ${
                    segment === s.id
                      ? "bg-forest text-white border-forest"
                      : "border-forest/20 text-forest/70 hover:border-forest/40"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <motion.p
              key={segment}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-forest/70 max-w-2xl mx-auto"
            >
              {active.text}
            </motion.p>
          </div>
        </section>

        {/* Oferta */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {offerings.map((o, i) => (
                <motion.div
                  key={o.title}
                  variants={staggerItem}
                  className={`bg-white rounded-2xl p-7 border border-forest/10 ${i === 0 ? "md:col-span-2" : ""}`}
                >
                  <div className="w-12 h-12 rounded-full bg-forest text-gold-light flex items-center justify-center mb-4">
                    <o.icon size={20} />
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-forest mb-2">{o.title}</h3>
                  <p className="text-sm text-forest/60 leading-relaxed max-w-2xl">{o.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Calculadora de huella (mockup visual) */}
        <section className="bg-forest py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal className="bg-white/[0.05] border border-white/10 rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-2">
                <Calculator className="text-gold-light" size={22} />
                <h2 className="font-display text-2xl font-extrabold text-white">Calcula y compensa tu huella</h2>
              </div>
              <p className="text-sm text-cream/60 mb-8">
                Mockup visual del simulador — la medición real de huella requiere integración con datos de la
                empresa en la fase de desarrollo.
              </p>

              <label className="block text-sm font-bold text-cream/80 mb-2">
                Toneladas de CO2 estimadas al año
              </label>
              <input
                type="range"
                min={1}
                max={500}
                value={footprint}
                onChange={(e) => setFootprint(Number(e.target.value))}
                className="w-full accent-gold mb-6"
              />

              <div className="flex items-end justify-between border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs text-cream/50">Huella estimada</p>
                  <p className="font-display text-3xl font-extrabold text-gold-light">{footprint} ton. CO2</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-cream/50">Árboles nativos equivalentes*</p>
                  <p className="font-display text-3xl font-extrabold text-white">
                    {(footprint * 22).toLocaleString("es-CO")}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-cream/40 mt-4">
                *Cálculo ilustrativo para el prototipo. La medición y implementación no tiene costo por tiempo
                limitado — el número final se define en el diagnóstico con nuestro equipo.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Aliados reales */}
        <section className="py-16 border-b border-forest/10">
          <Reveal className="text-center mb-8">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-forest/50">
              Convenios y alianzas · Empresas que ya están sembrando
            </p>
          </Reveal>
          <Marquee
            items={allies.map((name) => (
              <span key={name} className="text-xl font-display font-extrabold text-forest/30 whitespace-nowrap">
                {name}
              </span>
            ))}
          />
        </section>

        {/* Formulario comercial (UI only) */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
            <TextReveal
              as="h2"
              text="¡Únete a sembrar vida y demos fin a la pobreza!"
              className="font-display text-2xl sm:text-3xl font-extrabold text-forest mb-4"
            />
            <Reveal delay={0.15}>
              <p className="text-forest/60 mb-10">Envíanos tus datos y una persona de nuestro equipo comercial se pondrá en contacto.</p>
            </Reveal>
            <Reveal delay={0.25} className="bg-white rounded-3xl border border-forest/10 p-8 text-left space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input placeholder="Nombre completo" className="border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
                <input placeholder="Empresa que representas" className="border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
              </div>
              <input placeholder="Correo electrónico" type="email" className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
              <select className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold">
                <option>Ley 2173</option>
                <option>Bosques con Propósito</option>
                <option>Siembra presencial para empresas</option>
                <option>Proyectos de carbono ARR</option>
                <option>Compensación ambiental con impacto social</option>
              </select>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-gold hover:bg-gold-light text-forest-dark font-extrabold py-3.5 rounded-full transition-colors inline-flex items-center justify-center gap-2"
              >
                Habla con nuestro equipo comercial <ArrowRight size={16} />
              </motion.button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
