"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/site-config";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";

const cards = [
  {
    image: "/images/campana-siembra.jpg",
    eyebrow: "Para personas",
    title: "Siembra un árbol con tu nombre",
    text: "Dona, adopta o regala un árbol nativo y sigue su crecimiento con tu propio código de siembra.",
    href: "/dona/",
    cta: "Dona o adopta",
  },
  {
    image: "/images/manos-siembra.jpg",
    eyebrow: "Para empresas",
    title: "Cumple la Ley 2173 con impacto real",
    text: "Bosques con Propósito, bonos de carbono ARR y compensación ambiental con impacto social.",
    href: "/empresas/",
    cta: "Ver proyectos empresariales",
  },
];

export function DualCta() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-gold font-extrabold text-sm uppercase tracking-[0.2em] mb-3">Sé parte del cambio</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-forest">
            Elige cómo quieres sembrar
          </h2>
        </Reveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {cards.map((card) => (
            <motion.div key={card.title} variants={staggerItem}>
              <Link href={card.href} className="group block">
                <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6">
                  <Image
                    src={asset(card.image)}
                    alt=""
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-forest-dark/10 to-transparent" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <p className="text-gold-light font-extrabold text-xs uppercase tracking-widest mb-2">
                      {card.eyebrow}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight max-w-sm">
                      {card.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm text-forest/70 leading-relaxed max-w-sm">{card.text}</p>
                  <span className="shrink-0 inline-flex items-center gap-1 text-sm font-extrabold text-forest group-hover:gap-2 transition-all whitespace-nowrap">
                    {card.cta} <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
