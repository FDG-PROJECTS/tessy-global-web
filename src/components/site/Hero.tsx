"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { WhatsAppIcon, sentenceCase } from "./ui";

/**
 * Bannière principale : photo plein cadre, assombrie en dégradé.
 * Le voile est le plus dense en bas (là où est le texte) et s'allège en montant.
 */
export default function Hero({
  title,
  description,
  tagline,
  waHref,
  email,
}: {
  title: string;
  description: string;
  tagline: string;
  waHref: string;
  email: string;
}) {
  const reduce = useReducedMotion();
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const } },
  };

  return (
    <section id="accueil" className="relative isolate min-h-[100svh] flex items-end overflow-hidden bg-brand-dark text-white">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: reduce ? 1 : 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Image
          src="/images/hero.jpg"
          alt="L'équipe TESSY GLOBAL réunie autour d'un ordinateur"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_35%]"
        />
      </motion.div>

      {/* Dégradé : plus on monte, moins c'est sombre */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#070b16]/95 via-[#0a1020]/70 via-45% to-[#0a1020]/30"
      />

      <motion.div
        className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 pt-36 pb-28 sm:pb-20 lg:pb-24"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.14, delayChildren: 0.25 }}
      >
        <motion.p variants={item} className="text-sm sm:text-base text-white/80">
          {sentenceCase(tagline)}
        </motion.p>
        <motion.h1
          variants={item}
          className="display mt-4 max-w-4xl text-[2.6rem] sm:text-6xl lg:text-[4.6rem] font-medium leading-[1.05]"
        >
          {title}
        </motion.h1>
        <motion.p variants={item} className="mt-6 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">
          {description}
        </motion.p>
        <motion.div variants={item} className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-semibold text-white bg-brand-primary hover:bg-white hover:text-brand-dark transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" /> Discuter sur WhatsApp
          </a>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-semibold text-white border border-white/50 bg-white/10 backdrop-blur-sm hover:bg-white hover:text-brand-dark transition-colors"
          >
            <Mail className="w-5 h-5" /> Nous écrire par e-mail
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
