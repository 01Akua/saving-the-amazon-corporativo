import Image from "next/image";
import { asset } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";
import {
  Handshake,
  BarChart3,
  Users2,
  Trees,
  ClipboardList,
  Leaf,
  Megaphone,
  Laptop2,
  Building2,
} from "lucide-react";

const teams = [
  { icon: Handshake, name: "Equipo Directivo" },
  { icon: BarChart3, name: "Equipo Comercial" },
  { icon: ClipboardList, name: "Equipo de Operaciones" },
  { icon: Trees, name: "Equipo de Campo" },
  { icon: Building2, name: "Equipo Administrativo" },
  { icon: Leaf, name: "Equipo Ambiental" },
  { icon: Users2, name: "Equipo de Proyectos" },
  { icon: Megaphone, name: "Comunicación y Mercadeo" },
  { icon: Laptop2, name: "Equipo de Tecnología" },
];

const communities = [
  { icon: "/images/icono-vaupes.png", name: "Vaupés" },
  { icon: "/images/icono-guainia.png", name: "Guainía" },
  { icon: "/images/icono-amazonas.png", name: "Amazonas" },
  { icon: "/images/icono-choco.png", name: "Chocó" },
  { icon: "/images/icono-brasil.png", name: "Brasil" },
  { icon: "/images/icono-peru.png", name: "Perú" },
];

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src={asset("/images/comunidad-tejedora.jpg")} alt="" fill preload={true} className="object-cover" />
            <div className="absolute inset-0 bg-forest-dark/70" />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 sm:px-8 py-24 sm:py-32 text-center">
            <p className="text-gold-light font-extrabold text-sm uppercase tracking-[0.2em] mb-4">
              #SomosAmazonía · #SomosManglares
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              ¿Quiénes somos?
            </h1>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
            <TextReveal
              as="p"
              text="Somos una ONG con más de 12 años de experiencia desarrollando y ejecutando proyectos de restauración y conservación de la Amazonía y otros ecosistemas estratégicos mediante la siembra y cuidado de árboles nativos y manglares."
              className="text-lg text-forest/80 leading-relaxed"
            />
            <Reveal delay={0.2}>
              <p className="text-forest/60 leading-relaxed mt-6">
                Cada árbol es plantado y cuidado durante 3 años, garantizando su supervivencia y representando un
                beneficio económico para las mujeres cabeza de hogar, adultos mayores y familias de los
                territorios con mayor índice de pobreza multidimensional. Con la geolocalización y monitoreo de
                cada árbol, generamos datos clave para entender el territorio, frenar la deforestación y tomar
                decisiones que aseguran la conservación del bosque.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-forest py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="bg-white/[0.05] border border-white/10 rounded-3xl p-8">
              <p className="text-gold-light font-extrabold text-xs uppercase tracking-widest mb-3">Misión</p>
              <p className="text-white leading-relaxed">
                Fomentar y desarrollar proyectos de empoderamiento de las comunidades amazónicas y locales,
                implementando un seguimiento y trazabilidad basados en tecnología, que, a través de la siembra de
                árboles, mangles, proyectos productivos y bonos de carbono ARR, permitan a las comunidades superar
                los índices de pobreza multidimensional, y restaurar, conservar y proteger la biodiversidad para
                combatir el cambio climático.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="bg-white/[0.05] border border-white/10 rounded-3xl p-8">
              <p className="text-gold-light font-extrabold text-xs uppercase tracking-widest mb-3">
                Visión — 2050
              </p>
              <p className="text-white leading-relaxed">
                Para el 2050, consolidarnos como un modelo sistémico para la superación de la pobreza
                multidimensional de las comunidades de la Amazonía, locales y costeras, a partir de la
                conservación, restauración, proyectos productivos, bonos de carbono ARR y la defensa de la
                biodiversidad.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-gold font-extrabold text-sm uppercase tracking-[0.2em] mb-3">Nuestro equipo</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest">
                Nueve equipos, un mismo propósito
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {teams.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.04} className="bg-cream rounded-2xl p-6 text-center border border-forest/10">
                  <t.icon size={22} className="text-gold mx-auto mb-3" />
                  <p className="text-sm font-bold text-forest">{t.name}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-gold font-extrabold text-sm uppercase tracking-[0.2em] mb-3">
                Comunidades aliadas
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest">
                Presencia en 3 países, decenas de comunidades
              </h2>
              <p className="text-forest/60 mt-3 max-w-lg mx-auto">
                Como la comunidad Tayazú, de la etnia Wanano en Vaupés — expertos constructores de viviendas y
                malocas ancestrales, a dos horas y cuarenta y cinco minutos de Mitú.
              </p>
            </Reveal>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {communities.map((c) => (
                <div key={c.name} className="bg-white rounded-2xl border border-forest/10 p-5 text-center">
                  <Image src={asset(c.icon)} alt={c.name} width={48} height={48} className="mx-auto mb-2 h-10 w-auto" />
                  <p className="text-xs font-bold text-forest">{c.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
