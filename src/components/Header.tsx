"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { asset } from "@/lib/site-config";

const links = [
  { href: "/nosotros/", label: "Nosotros" },
  { href: "/impacto/", label: "Nuestro impacto" },
  { href: "/empresas/", label: "Empresas" },
  { href: "/contacto/", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream-soft/95 backdrop-blur border-b border-forest/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image src={asset("/images/logo.png")} alt="Saving The Amazon" width={150} height={61} className="h-11 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-sm font-bold text-forest/80 hover:text-forest transition-colors group"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/dona/"
            className="group inline-flex items-center gap-1.5 bg-gold hover:bg-gold-light text-forest-dark font-extrabold text-sm px-6 py-3 rounded-full transition-colors shadow-sm"
          >
            Dona / Adopta
            <ChevronDown size={15} className="opacity-70" />
          </Link>
        </div>

        <button className="lg:hidden text-forest" onClick={() => setOpen((o) => !o)} aria-label="Abrir menú">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-forest/10 bg-cream-soft"
          >
            <div className="px-5 py-5 flex flex-col gap-4">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-sm font-bold text-forest">
                  {link.label}
                </Link>
              ))}
              <Link
                href="/dona/"
                onClick={() => setOpen(false)}
                className="bg-gold text-forest-dark font-extrabold text-sm px-5 py-3 rounded-full text-center"
              >
                Dona / Adopta
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
