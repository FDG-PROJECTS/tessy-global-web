"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Mail } from "lucide-react";
import { Emblem, WhatsAppIcon } from "./ui";

export type NavItem = { href: string; label: string };

/** Trois barres qui se transforment en croix. */
function Burger({ open }: { open: boolean }) {
  const t = { duration: 0.35, ease: [0.4, 0, 0.2, 1] as const };
  const bar = "absolute left-0 block h-0.5 w-6 rounded-full bg-current";
  return (
    <span className="relative block h-5 w-6" aria-hidden="true">
      <motion.span className={bar} style={{ top: 0 }} animate={open ? { y: 9, rotate: 45 } : { y: 0, rotate: 0 }} transition={t} />
      <motion.span className={bar} style={{ top: 9 }} animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.2 }} />
      <motion.span className={bar} style={{ top: 18 }} animate={open ? { y: -9, rotate: -45 } : { y: 0, rotate: 0 }} transition={t} />
    </span>
  );
}

export default function Header({
  name,
  subtitle,
  nav,
  desktopNav,
  waHref,
  phoneDisplay,
}: {
  name: string;
  subtitle: string;
  nav: NavItem[];
  desktopNav: NavItem[];
  waHref: string;
  phoneDisplay: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // Bloque le défilement de la page quand le menu est ouvert ; Échap le ferme.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeMenu = () => {
    document.body.style.overflow = "";
    setOpen(false);
  };

  // Le menu mobile est sombre : l'en-tête reste clair tant qu'il est ouvert.
  const solid = scrolled && !open;
  const lightText = !solid;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,border-color] duration-300 border-b ${
          solid
            ? "bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-line shadow-[0_1px_12px_rgba(15,23,42,0.06)]"
            : "bg-transparent border-transparent"
        } ${lightText ? "text-white" : "text-brand-dark"}`}
      >
        <div
          className={`max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between transition-[height] duration-300 ${
            solid ? "h-16" : "h-[4.5rem] sm:h-20"
          }`}
        >
          <a href="#" onClick={() => setOpen(false)} className="flex items-center gap-3" aria-label={`${name}, accueil`}>
            <Emblem className={`w-10 h-10 shrink-0 ${lightText ? "text-white" : "text-brand-dark"} transition-colors duration-300`} />
            <span className="leading-tight">
              <span className="display block text-xl font-semibold">{name}</span>
              <span className={`block text-xs ${lightText ? "text-white/75" : "text-muted"} transition-colors duration-300`}>
                {subtitle.toLowerCase().replace(/^./, (c) => c.toUpperCase())}
              </span>
            </span>
          </a>

          <nav aria-label="Navigation principale" className="hidden xl:flex items-center gap-8 text-sm font-medium">
            {desktopNav.map((n) => (
              <a key={n.href} href={n.href} className="ul-hover">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-5">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="hidden 2xl:inline-flex items-center gap-2 text-sm font-semibold">
              <WhatsAppIcon className="w-4 h-4" />
              <span className="ul-hover">{phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-dark transition-colors"
            >
              <Mail className="w-4 h-4" /> Demander un devis
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden -mr-2 h-11 w-11 flex items-center justify-center"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <Burger open={open} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Navigation mobile"
            className="fixed inset-0 z-[45] xl:hidden bg-brand-dark text-white overflow-y-auto"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0px at calc(100% - 2.25rem) 2.5rem)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 2.25rem) 2.5rem)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0px at calc(100% - 2.25rem) 2.5rem)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="min-h-full flex flex-col justify-center px-6 sm:px-10 pt-24 pb-10 on-dark">
              <ul>
                {nav.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 0.25 + i * 0.06, duration: 0.45 } }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    className="border-b border-white/15"
                  >
                    <a href={n.href} onClick={closeMenu} className="display block py-4 text-3xl sm:text-4xl">
                      <span className="ul-hover">{n.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 0.25 + nav.length * 0.06 + 0.05 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                className="mt-8 flex flex-col sm:flex-row gap-3"
              >
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 font-semibold text-white bg-wa"
                >
                  <WhatsAppIcon className="w-5 h-5" /> Écrire sur WhatsApp
                </a>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 font-semibold text-white bg-brand-primary"
                >
                  <Mail className="w-5 h-5" /> Demander un devis
                </a>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
