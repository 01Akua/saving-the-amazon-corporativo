"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Gift,
  Sparkles,
  Flower2,
  Cake,
  Baby,
  Gem,
  PawPrint,
  GraduationCap,
  Leaf,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { asset } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";

const types = [
  { icon: Heart, title: "Árbol para mí", text: "Un homenaje vivo con tu nombre." },
  { icon: Gift, title: "Árbol de obsequio", text: "Un regalo sostenible para alguien especial." },
  { icon: Sparkles, title: "Árbol de agradecimiento", text: "Dile gracias con algo que crece." },
  { icon: Flower2, title: "Árbol de condolencias", text: "Un homenaje que honra la memoria." },
  { icon: Cake, title: "Árbol de cumpleaños", text: "Celebra un año más sembrando vida." },
  { icon: Baby, title: "Árbol de nacimiento", text: "Marca la llegada de una nueva vida." },
  { icon: Gem, title: "Árbol de matrimonio", text: "Sella un compromiso con algo que perdura." },
  { icon: PawPrint, title: "Árbol para mascotas", text: "Honra a tu compañero de vida." },
  { icon: GraduationCap, title: "Árbol para grados", text: "Celebra un logro académico." },
  { icon: Leaf, title: "Compensación de huella", text: "Convierte tu huella de carbono en huella de vida." },
];

const amounts = [65000, 130000, 195000];

export default function DonaPage() {
  const [amount, setAmount] = useState(amounts[0]);
  const [isCustom, setIsCustom] = useState(false);
  const [customAmount, setCustomAmount] = useState("");
  const [motive, setMotive] = useState(types[0].title);
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [submitted, setSubmitted] = useState(false);

  const finalAmount = isCustom ? Number(customAmount) || 0 : amount;

  function scrollToSimulator(nextFrequency: "once" | "monthly") {
    setFrequency(nextFrequency);
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src={asset("/images/campana-siembra.jpg")} alt="" fill preload={true} className="object-cover" />
            <div className="absolute inset-0 bg-forest-dark/70" />
          </div>
          <div className="relative mx-auto max-w-5xl px-5 sm:px-8 py-24 sm:py-32 text-center">
            <p className="text-gold-light font-extrabold text-sm uppercase tracking-[0.2em] mb-4">Dona / Adopta</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
              Un árbol es un homenaje vivo
            </h1>
            <p className="text-cream/85 mt-5 max-w-xl mx-auto">
              Adopta un árbol nativo en la Amazonía y dedícalo a tu nombre o al de un ser querido. Cada árbol tiene
              un código único para que lo localices y descargues tu certificado de siembra.
            </p>
          </div>
        </section>

        <section className="bg-cream-soft py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <TextReveal
              as="h2"
              text="Elige el motivo de tu árbol"
              className="font-display text-2xl sm:text-3xl font-extrabold text-forest text-center mb-12"
            />
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {types.map((t) => (
                <motion.button
                  key={t.title}
                  variants={staggerItem}
                  onClick={() => setMotive(t.title)}
                  className={`text-left rounded-2xl p-5 border transition-colors ${
                    motive === t.title
                      ? "bg-forest border-forest text-white"
                      : "bg-white border-forest/10 text-forest hover:border-forest/30"
                  }`}
                >
                  <t.icon size={22} className={motive === t.title ? "text-gold-light" : "text-gold"} />
                  <h3 className="font-display font-extrabold text-sm mt-3">{t.title}</h3>
                  <p className={`text-xs mt-1 leading-relaxed ${motive === t.title ? "text-cream/70" : "text-forest/50"}`}>
                    {t.text}
                  </p>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal id="simulador" className="bg-white rounded-3xl border border-forest/10 p-8 sm:p-10 shadow-sm">
              <h2 className="font-display text-2xl font-extrabold text-forest mb-1">Simula tu donación</h2>
              <p className="text-sm text-forest/50 mb-6">
                Motivo seleccionado: <strong className="text-forest">{motive}</strong>
              </p>

              {!submitted && (
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setFrequency("once")}
                    className={`flex-1 py-2.5 rounded-full text-sm font-bold border transition-colors ${
                      frequency === "once" ? "bg-forest text-white border-forest" : "border-forest/20 text-forest/70"
                    }`}
                  >
                    Única vez
                  </button>
                  <button
                    onClick={() => setFrequency("monthly")}
                    className={`flex-1 py-2.5 rounded-full text-sm font-bold border transition-colors ${
                      frequency === "monthly" ? "bg-forest text-white border-forest" : "border-forest/20 text-forest/70"
                    }`}
                  >
                    Mensual (Apadrinar)
                  </button>
                </div>
              )}

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-10"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16 }}
                    >
                      <CheckCircle2 className="text-gold mx-auto mb-4" size={48} />
                    </motion.div>
                    <h3 className="font-display text-xl font-extrabold text-forest mb-2">
                      ¡Gracias por sembrar con nosotros!
                    </h3>
                    <p className="text-sm text-forest/60 max-w-sm mx-auto">
                      Esta es una simulación visual del flujo de donación. El checkout, el pago y el envío del
                      certificado se desarrollan en la fase de implementación técnica.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p className="text-sm font-bold text-forest/70 mb-3">Monto de la donación</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                      {amounts.map((a) => (
                        <button
                          key={a}
                          onClick={() => {
                            setAmount(a);
                            setIsCustom(false);
                          }}
                          className={`py-3 rounded-xl text-sm font-extrabold border transition-colors ${
                            !isCustom && amount === a
                              ? "bg-gold border-gold text-forest-dark"
                              : "border-forest/15 text-forest/70"
                          }`}
                        >
                          ${a.toLocaleString("es-CO")}
                        </button>
                      ))}
                      <button
                        onClick={() => setIsCustom(true)}
                        className={`py-3 rounded-xl text-sm font-extrabold border transition-colors ${
                          isCustom ? "bg-gold border-gold text-forest-dark" : "border-forest/15 text-forest/70"
                        }`}
                      >
                        Otro monto
                      </button>
                    </div>
                    {isCustom && (
                      <input
                        type="number"
                        min={0}
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="$ COP"
                        className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-gold"
                      />
                    )}

                    <div className="flex items-center justify-between pt-5 border-t border-forest/10">
                      <div>
                        <p className="text-xs text-forest/50">Total</p>
                        <p className="font-display text-2xl font-extrabold text-forest">
                          ${finalAmount.toLocaleString("es-CO")} COP
                        </p>
                      </div>
                      <motion.button
                        whileHover={finalAmount > 0 ? { scale: 1.03 } : {}}
                        whileTap={finalAmount > 0 ? { scale: 0.97 } : {}}
                        disabled={finalAmount <= 0}
                        onClick={() => setSubmitted(true)}
                        className="bg-gold hover:bg-gold-light disabled:opacity-40 disabled:cursor-not-allowed text-forest-dark font-extrabold px-7 py-3.5 rounded-full transition-colors"
                      >
                        Confirmar
                      </motion.button>
                    </div>
                    <p className="flex items-center gap-1.5 justify-center text-xs text-forest/40 mt-5">
                      <Lock size={12} /> Simulación de UI — sin pago real
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          </div>
        </section>

        <section className="bg-forest py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden"
            >
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full">
                <Image src={asset("/images/campana-apadrina.jpg")} alt="Apadrina el Amazonas" fill className="object-cover" />
              </div>
              <div className="p-8 sm:p-10">
                <p className="text-gold-light font-extrabold text-xs uppercase tracking-widest mb-3">
                  Donación mensual destacada
                </p>
                <h2 className="font-display text-3xl font-extrabold text-white mb-4">Apadrina el Amazonas</h2>
                <p className="text-cream/70 text-sm leading-relaxed mb-6">
                  Adopta un padrinazgo mensual y sigue el crecimiento de tu bosque en el tiempo, con reportes
                  periódicos de las comunidades que lo cuidan.
                </p>
                <button
                  onClick={() => scrollToSimulator("monthly")}
                  className="bg-gold hover:bg-gold-light text-forest-dark font-extrabold px-7 py-3.5 rounded-full transition-colors"
                >
                  Quiero apadrinar
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
