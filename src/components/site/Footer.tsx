"use client";

import React from "react";
import { MapPin, Mail } from "lucide-react";
import { Emblem, WhatsAppIcon, sentenceCase } from "./ui";
import type { NavItem } from "./Header";

export default function Footer({
  name,
  subtitle,
  tagline,
  address,
  phoneDisplay,
  email,
  waHref,
  nav,
  services,
}: {
  name: string;
  subtitle: string;
  tagline: string;
  address: string;
  phoneDisplay: string;
  email: string;
  waHref: string;
  nav: NavItem[];
  services: string[];
}) {
  const col = "text-white font-semibold text-sm mb-5";
  const link = "ul-hover";
  return (
    <footer className="bg-brand-dark text-white/70 pt-16 pb-8 on-dark">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12 pb-14">
          <div className="lg:col-span-4">
            <a href="#" className="inline-flex items-center gap-3 text-white" aria-label={`${name}, haut de page`}>
              <Emblem className="w-11 h-11" />
              <span className="leading-tight">
                <span className="display block text-xl font-semibold">{name}</span>
                <span className="block text-xs text-white/60">{sentenceCase(subtitle)}</span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed max-w-xs">
              {sentenceCase(tagline)}. Votre partenaire de croissance commerciale et digitale au Cameroun et à l&apos;international.
            </p>
          </div>

          <nav aria-label="Pied de page" className="lg:col-span-2">
            <p className={col}>Navigation</p>
            <ul className="space-y-3 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={link}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className={col}>Nos services</p>
            <ul className="space-y-3 text-sm">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className={link}>{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 text-sm">
            <p className={col}>Nous contacter</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white" />
                <span>{address}</span>
              </li>
              <li>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
                  <WhatsAppIcon className="w-4 h-4 shrink-0 text-white" /> +237 {phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-white transition-colors break-all">
                  <Mail className="w-4 h-4 shrink-0 text-white" /> {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Ligne de séparation au-dessus du copyright */}
        <div className="border-t border-white/20 pt-6 text-xs text-white/55 flex flex-col sm:flex-row sm:justify-between gap-2">
          <p>© {new Date().getFullYear()} {name} ({subtitle}). Tous droits réservés.</p>
          <p>Yaoundé, Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
