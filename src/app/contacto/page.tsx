"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Heart, ShieldCheck, FileText, Send } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";

const resources = [
  { icon: Heart, title: "Únete como voluntario", text: "Suma tu tiempo y talento a nuestros proyectos de campo." },
  { icon: ShieldCheck, title: "Transparencia", text: "Conoce cómo administramos e invertimos cada donación." },
  { icon: FileText, title: "Políticas y tratamiento de datos", text: "Nuestros términos, condiciones y política de privacidad." },
];

const socials = [
  { label: "Instagram", abbr: "IG" },
  { label: "Facebook", abbr: "FB" },
  { label: "LinkedIn", abbr: "IN" },
  { label: "YouTube", abbr: "YT" },
];

export default function ContactoPage() {
  const [sent, setSent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-forest py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
            <p className="text-gold-light font-extrabold text-sm uppercase tracking-[0.2em] mb-4">Contáctanos</p>
            <TextReveal
              as="h1"
              text="Hablemos de sembrar algo juntos"
              className="font-display text-4xl sm:text-5xl font-extrabold text-white"
            />
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10">
            <Reveal className="bg-white rounded-3xl border border-forest/10 p-8 sm:p-10">
              <h2 className="font-display text-xl font-extrabold text-forest mb-6">Formulario de contacto</h2>
              {sent ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10">
                  <Mail className="text-gold mx-auto mb-4" size={40} />
                  <p className="font-bold text-forest">¡Gracias! Te responderemos pronto.</p>
                  <p className="text-xs text-forest/50 mt-2">Simulación de UI — sin envío real.</p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input placeholder="Nombre completo" className="border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
                    <input placeholder="Correo electrónico" type="email" className="border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
                  </div>
                  <select className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold">
                    <option>Quiero donar o adoptar un árbol</option>
                    <option>Represento una empresa</option>
                    <option>Quiero ser voluntario</option>
                    <option>Otro</option>
                  </select>
                  <textarea
                    placeholder="Cuéntanos en qué podemos ayudarte"
                    rows={4}
                    className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSent(true)}
                    className="w-full bg-gold hover:bg-gold-light text-forest-dark font-extrabold py-3.5 rounded-full transition-colors inline-flex items-center justify-center gap-2"
                  >
                    Enviar mensaje <Send size={15} />
                  </motion.button>
                </div>
              )}
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.1} className="bg-cream rounded-3xl border border-forest/10 p-8">
                <h3 className="font-display font-extrabold text-forest mb-2">Newsletter</h3>
                <p className="text-sm text-forest/60 mb-4">Recibe noticias del bosque directo en tu correo.</p>
                {subscribed ? (
                  <p className="text-sm font-bold text-forest">¡Listo, ya estás suscrito!</p>
                ) : (
                  <div className="flex gap-2">
                    <input placeholder="tu@correo.com" className="flex-1 border border-forest/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
                    <button
                      onClick={() => setSubscribed(true)}
                      className="bg-forest text-white font-bold px-5 py-2.5 rounded-xl text-sm"
                    >
                      Unirme
                    </button>
                  </div>
                )}
              </Reveal>

              <Reveal delay={0.2} className="bg-forest-dark rounded-3xl p-8 text-white">
                <h3 className="font-display font-extrabold mb-4">Síguenos</h3>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      aria-label={s.label}
                      className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-xs font-bold hover:bg-white/10 transition-colors"
                    >
                      {s.abbr}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-cream-soft py-16 border-t border-forest/10">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {resources.map((r) => (
              <Reveal key={r.title} className="bg-white rounded-2xl border border-forest/10 p-6">
                <r.icon size={20} className="text-gold mb-3" />
                <h4 className="font-bold text-forest text-sm mb-1.5">{r.title}</h4>
                <p className="text-xs text-forest/50 leading-relaxed">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
