import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/site-config";

const columns = [
  {
    title: "Fundación",
    links: [
      { label: "Nosotros", href: "/nosotros/" },
      { label: "Nuestro impacto", href: "/impacto/" },
      { label: "Blog", href: "#" },
      { label: "Voluntariado", href: "/contacto/" },
    ],
  },
  {
    title: "Para empresas",
    links: [
      { label: "Ley 2173", href: "/empresas/" },
      { label: "Bosques con Propósito", href: "/empresas/" },
      { label: "Bonos de carbono ARR", href: "/empresas/" },
      { label: "Calcula tu huella", href: "/empresas/" },
    ],
  },
  {
    title: "Dona",
    links: [
      { label: "Siembra un árbol", href: "/dona/" },
      { label: "Apadrina el Amazonas", href: "/dona/" },
      { label: "Donación personalizada", href: "/dona/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-forest-dark text-cream/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-5 gap-10">
        <div className="md:col-span-2">
          <Image
            src={asset("/images/logo-light.png")}
            alt="Saving The Amazon"
            width={150}
            height={61}
            className="h-11 w-auto mb-4"
          />
          <p className="text-sm max-w-sm leading-relaxed">
            Fundación colombiana con más de 12 años de experiencia en restauración y conservación de la Amazonía y
            otros ecosistemas estratégicos.
          </p>
          <div className="flex gap-3 mt-5">
            {["IG", "FB", "IN", "YT"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-xs font-bold hover:bg-white/10 transition-colors"
                aria-label={s}
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-gold-light font-extrabold text-xs uppercase tracking-widest mb-4">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-cream/50">
          <span>© {new Date().getFullYear()} Saving The Amazon. Todos los derechos reservados.</span>
          <span>Fundación sin ánimo de lucro · Colombia, Brasil y Perú</span>
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-6">
          <p className="text-[11px] text-cream/40 leading-relaxed border-t border-white/10 pt-4">
            <strong className="text-cream/60">Prototipo de diseño — Korve para Saving The Amazon.</strong> Esta
            página demuestra dirección visual y estructura de información con datos reales de savingtheamazon.org.
            No incluye lógica de pagos, checkout, multi-moneda ni backend — eso se cotiza y desarrolla en fases
            posteriores.
          </p>
        </div>
      </div>
    </footer>
  );
}
