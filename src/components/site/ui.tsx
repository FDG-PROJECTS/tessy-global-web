"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

/* ───────── Soulignement rouge animé ─────────
   S'applique à un titre : le trait rouge se trace quand il entre à l'écran. */
export function RedUnderline({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <span
      ref={ref}
      data-in={inView}
      className={`ul-red ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </span>
  );
}

/* ───────── Mini logo WhatsApp (lucide ne fournit pas les logos de marque) ───────── */
export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26C2.15 6.45 6.6 2 12.05 2a9.82 9.82 0 0 1 6.98 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.9-9.88 9.9zM20.5 3.5A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.4z" />
    </svg>
  );
}

/* ───────── Emblème : arcs en currentColor, flèche rouge ───────── */
export function Emblem({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="60 30 300 290" className={className} fill="none" aria-hidden="true">
      <path d="M 226 62 A 118 118 0 0 0 98 205" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <path d="M 155 294 A 118 118 0 0 0 315 162" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <path
        d="M 92 252 C 155 242, 232 182, 286 98 L 266 84 L 336 46 L 325 125 L 305 111 C 245 204, 165 268, 98 272 C 88 272, 85 254, 92 252 Z"
        fill="var(--color-primary)"
      />
    </svg>
  );
}

/* ───────── Compteur animé ─────────
   Lit "+100", "+45%", "41,9 %"… et compte de 0 à la valeur quand il devient visible. */
function parseStat(v: string) {
  const m = v.trim().match(/^([^\d]*)(\d[\d\s.,]*)(.*)$/);
  if (!m) return null;
  const clean = m[2].replace(/\s/g, "").replace(",", ".");
  const target = parseFloat(clean);
  if (Number.isNaN(target)) return null;
  return { prefix: m[1], target, decimals: (clean.split(".")[1] || "").length, suffix: m[3] };
}

export function Counter({
  value,
  className = "",
  duration = 1.8,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const parsed = useMemo(() => parseStat(value), [value]);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !parsed) return;
    if (reduce) {
      setN(parsed.target);
      return;
    }
    const controls = animate(0, parsed.target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setN,
    });
    return () => controls.stop();
  }, [inView, parsed, reduce, duration]);

  if (!parsed) return <span className={className}>{value}</span>;

  const shown = new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
  }).format(n);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {parsed.prefix}
        {shown}
        {parsed.suffix}
      </span>
    </span>
  );
}

/* ───────── Zone qui ne monte son contenu (graphique) qu'à l'écran ─────────
   Recharts joue son animation au montage : on le monte donc quand la zone est visible. */
export function InViewBox({
  height,
  children,
  className = "",
}: {
  height: number;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <div ref={ref} className={`w-full ${className}`} style={{ height }}>
      {inView ? children : null}
    </div>
  );
}

/* Trait qui se déploie sous un chiffre */
export function GrowBar({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-[3px] w-10 origin-left bg-brand-primary ${className}`}
      initial={{ scaleX: reduce ? 1 : 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
    />
  );
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(d);
}

/** « CONSEIL • MARKETING » → « Conseil · marketing » */
export function sentenceCase(s: string) {
  const t = s.replace(/•/g, "·").toLowerCase();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
