"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { asset } from "@/lib/site-config";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src={asset("/images/rio-comunidad.jpg")} alt="" fill preload={true} className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/55 to-forest-dark/25" />
      </motion.div>

      <motion.div
        className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-36 pb-24 sm:pt-44 sm:pb-32"
        initial="hidden"
        animate="visible"
        variants={container}
      >
        <motion.p variants={item} className="text-gold-light font-extrabold text-sm uppercase tracking-[0.2em] mb-5">
          Fundación Saving The Amazon · 12+ años de experiencia
        </motion.p>
        <motion.h1
          variants={item}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white max-w-3xl leading-[1.03]"
        >
          Sembramos vida en la Amazonía.
        </motion.h1>
        <motion.p variants={item} className="text-cream/85 text-lg mt-6 max-w-xl leading-relaxed">
          Restauramos y conservamos la Amazonía y los manglares sembrando árboles nativos junto a comunidades
          indígenas, con geolocalización y monitoreo de cada árbol.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-4 mt-10">
          <Link href="/dona/">
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group bg-gold hover:bg-gold-light text-forest-dark font-extrabold px-7 py-4 rounded-full inline-flex items-center gap-2 transition-colors shadow-lg shadow-black/10"
            >
              Siembra un árbol
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.span>
          </Link>
          <Link
            href="/empresas/"
            className="text-white font-bold px-7 py-4 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
          >
            Soy una empresa
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
