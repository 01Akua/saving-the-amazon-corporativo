"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import { TreePine, Waves, Leaf, Users, MapPinned, Globe2 } from "lucide-react";
import { asset } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";
import { CountUp } from "@/components/CountUp";

const stats = [
  { icon: TreePine, value: "+713.159", label: "Árboles sembrados", note: "Especies nativas de la Amazonía" },
  { icon: Waves, value: "+10.000", label: "Mangles sembrados", note: "Restauración de ecosistemas costeros" },
  { icon: Leaf, value: "+770.211", label: "Ton. de CO2 capturado", note: "Medición con geolocalización" },
  { icon: Users, value: "895", label: "Familias beneficiadas", note: "Mujeres cabeza de hogar y adultos mayores" },
  { icon: MapPinned, value: "54", label: "Comunidades beneficiadas", note: "En territorios de alta pobreza multidimensional" },
  { icon: Globe2, value: "3 países", label: "Colombia, Brasil y Perú", note: "Presencia en la cuenca amazónica" },
];

const ods = [
  { n: 1, color: "#E5243B", label: "Fin de la pobreza" },
  { n: 3, color: "#4C9F38", label: "Salud y bienestar" },
  { n: 6, color: "#26BDE2", label: "Agua limpia y saneamiento" },
  { n: 8, color: "#A21942", label: "Trabajo decente" },
  { n: 13, color: "#3F7E44", label: "Acción por el clima" },
  { n: 14, color: "#0A97D9", label: "Vida submarina" },
  { n: 15, color: "#56C02B", label: "Vida de ecosistemas terrestres" },
  { n: 17, color: "#19486A", label: "Alianzas para los objetivos" },
];

const regions = [
  { icon: "/images/icono-vaupes.png", name: "Vaupés", detail: "Comunidad Tayazú, etnia Wanano" },
  { icon: "/images/icono-guainia.png", name: "Guainía", detail: "Sede de los proyectos de carbono ARR" },
  { icon: "/images/icono-amazonas.png", name: "Amazonas", detail: "Reforestación de selva húmeda" },
  { icon: "/images/icono-choco.png", name: "Chocó", detail: "Siembra de manglares" },
  { icon: "/images/icono-brasil.png", name: "Brasil", detail: "Expansión regional amazónica" },
  { icon: "/images/icono-peru.png", name: "Perú", detail: "Expansión regional amazónica" },
];

export default function ImpactoPage() {
  const [region, setRegion] = useState(regions[0]);

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src={asset("/images/rio-comunidad.jpg")} alt="" fill preload={true} className="object-cover" />
            <div className="absolute inset-0 bg-forest-dark/70" />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 sm:px-8 py-24 sm:py-32 text-center">
            <p className="text-gold-light font-extrabold text-sm uppercase tracking-[0.2em] mb-4">Nuestro impacto</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              12 años sembrando datos, no solo árboles
            </h1>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {stats.map((s) => (
                <motion.div key={s.label} variants={staggerItem} className="bg-white rounded-2xl border border-forest/10 p-6">
                  <s.icon size={22} className="text-gold mb-4" />
                  <p className="font-display text-3xl font-extrabold text-forest">
                    <CountUp value={s.value} />
                  </p>
                  <p className="text-sm font-bold text-forest/70 mt-1">{s.label}</p>
                  <p className="text-xs text-forest/45 mt-1.5">{s.note}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Comunidades por región */}
        <section className="bg-cream py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-gold font-extrabold text-sm uppercase tracking-[0.2em] mb-3">
                Comunidades beneficiadas
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest">Impacto por región</h2>
            </Reveal>

            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {regions.map((r) => (
                <button
                  key={r.name}
                  onClick={() => setRegion(r)}
                  className={`px-4 py-2 rounded-full text-sm font-bold border transition-colors flex items-center gap-2 ${
                    region.name === r.name
                      ? "bg-forest text-white border-forest"
                      : "border-forest/20 text-forest/70 hover:border-forest/40"
                  }`}
                >
                  <Image src={asset(r.icon)} alt="" width={16} height={16} className="h-4 w-auto" />
                  {r.name}
                </button>
              ))}
            </div>

            <motion.div
              key={region.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-forest/10 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center"
            >
              <Image src={asset(region.icon)} alt={region.name} width={72} height={72} className="h-16 w-auto mx-auto" />
              <div>
                <h3 className="font-display text-xl font-extrabold text-forest mb-2">{region.name}</h3>
                <p className="text-sm text-forest/60 leading-relaxed">
                  {region.name === "Vaupés"
                    ? "La comunidad Tayazú, de la etnia Wanano, se sitúa a dos horas cuarenta y cinco minutos de Mitú. Sus miembros son expertos constructores, valorados por las comunidades vecinas por su gran habilidad en el desarrollo de viviendas y malocas de tipo ancestral y moderno."
                    : region.detail}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Geoforest */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal className="bg-forest rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/10 flex items-center justify-center">
                <MapPin className="text-gold-light" size={28} />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-extrabold text-white mb-2">Geoforest</h3>
                <p className="text-sm text-cream/70 leading-relaxed">
                  La plataforma externa de Saving The Amazon donde cualquier donante puede localizar su árbol, ver
                  su especie y conocer la comunidad que lo cuida. Este prototipo enlaza a Geoforest — no
                  reconstruye su funcionalidad.
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1.5 text-sm font-extrabold text-gold-light border border-gold-light/40 px-5 py-2.5 rounded-full">
                Ver en Geoforest <ExternalLink size={14} />
              </span>
            </Reveal>
          </div>
        </section>

        {/* ODS */}
        <section className="bg-cream-soft py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <TextReveal
              as="h2"
              text="Impacto en Objetivos de Desarrollo Sostenible"
              className="font-display text-2xl sm:text-3xl font-extrabold text-forest text-center mb-12"
            />
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {ods.map((o) => (
                <motion.div
                  key={o.n}
                  variants={staggerItem}
                  className="rounded-2xl p-5 text-white flex flex-col justify-between aspect-square"
                  style={{ backgroundColor: o.color }}
                >
                  <span className="font-display text-3xl font-extrabold">{o.n}</span>
                  <span className="text-xs font-bold leading-snug">{o.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
