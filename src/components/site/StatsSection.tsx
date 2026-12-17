"use client";

import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  LabelList,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Counter, GrowBar, InViewBox, RedUnderline } from "./ui";

type Stat = { id: string; value: string; label: string };

/* Sources : voir les liens sous chaque graphique. */
const ACHATS_EN_LIGNE = [
  { annee: "2021", valeur: 5.21 },
  { annee: "2024", valeur: 9.78 },
];

// Connexions mobiles au Cameroun, en millions (DataReportal, Digital 2027 : Cameroon, GSMA Intelligence)
const MOBILE = [
  { t: "oct. 2024", v: 26.0 },
  { t: "janv. 2025", v: 27.0 },
  { t: "avr. 2025", v: 28.1 },
  { t: "juil. 2025", v: 29.1 },
  { t: "oct. 2025", v: 29.8 },
  { t: "janv. 2026", v: 30.4 },
  { t: "avr. 2026", v: 30.9 },
  { t: "juil. 2026", v: 31.4 },
  { t: "oct. 2026", v: 32.1 },
];

const fr = (n: number, d = 1) =>
  new Intl.NumberFormat("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);

const tooltipStyle = {
  contentStyle: { border: "1px solid #E2E2DE", borderRadius: 0, boxShadow: "none", fontSize: 13 },
  labelStyle: { fontWeight: 600 },
};

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-muted underline underline-offset-4 hover:text-brand-primary">
      {children}
    </a>
  );
}

export default function StatsSection({
  stats,
  primary,
  dark,
  company,
}: {
  stats: Stat[];
  primary: string;
  dark: string;
  company: string;
}) {
  return (
    <section id="chiffres" className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* ── Chiffres de l'entreprise ── */}
        <h2 className="display text-4xl sm:text-5xl font-medium leading-tight max-w-3xl">
          <RedUnderline>{company} en chiffres</RedUnderline>
        </h2>

        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {stats.map((s) => (
            <div key={s.id}>
              <dd className="display text-5xl sm:text-6xl font-medium text-brand-dark tabular-nums">
                <Counter value={s.value} />
              </dd>
              <GrowBar className="mt-3" />
              <dt className="mt-3 text-sm sm:text-base text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>

        {/* ── Contexte du marché ── */}
        <div className="mt-24 lg:mt-28">
          <h3 className="display text-3xl sm:text-4xl font-medium leading-tight max-w-3xl">
            <RedUnderline>Le numérique change la façon d&apos;acheter au Cameroun.</RedUnderline>
          </h3>

          <div className="mt-12 grid lg:grid-cols-12 gap-6">
            {/* Anneau : population connectée */}
            <div className="lg:col-span-4 bg-stone2 p-6 sm:p-8 flex flex-col">
              <p className="text-sm font-semibold">Population connectée à internet</p>
              <div className="relative mt-4 mx-auto w-full max-w-[240px]">
                <InViewBox height={240}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                      data={[{ name: "Connectés", value: 41.9 }]}
                      innerRadius="80%"
                      outerRadius="100%"
                      startAngle={90}
                      endAngle={-270}
                      barSize={16}
                    >
                      <PolarAngleAxis type="number" domain={[0, 100]} tick={false} angleAxisId={0} />
                      <RadialBar
                        dataKey="value"
                        angleAxisId={0}
                        cornerRadius={8}
                        fill={primary}
                        background={{ fill: "#DEDED9" }}
                        isAnimationActive
                        animationDuration={1800}
                        animationEasing="ease-out"
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </InViewBox>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Counter value="41,9 %" className="display text-4xl sm:text-5xl font-medium tabular-nums" />
                </div>
              </div>
              <p className="mt-4 text-sm text-muted leading-relaxed">de la population est connectée à internet, janvier 2025.</p>
              <Source href="https://datareportal.com/reports/digital-2026-cameroon">Source : DataReportal, Digital 2026 : Cameroon</Source>
            </div>

            {/* Barres : achats en ligne */}
            <div className="lg:col-span-4 bg-stone2 p-6 sm:p-8 flex flex-col">
              <p className="text-sm font-semibold">Adultes ayant acheté en ligne, en %</p>
              <div className="mt-4">
                <InViewBox height={240}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ACHATS_EN_LIGNE} margin={{ top: 28, right: 12, left: 12, bottom: 0 }}>
                      <XAxis dataKey="annee" axisLine={{ stroke: "#B9B9B3" }} tickLine={false} tick={{ fontSize: 13 }} />
                      <YAxis hide domain={[0, 12]} />
                      <Tooltip {...tooltipStyle} cursor={false} formatter={(v) => [`${fr(Number(v), 2)} %`, "Achats en ligne"]} />
                      <Bar dataKey="valeur" barSize={64} radius={[3, 3, 0, 0]} isAnimationActive animationDuration={1500} animationEasing="ease-out">
                        {ACHATS_EN_LIGNE.map((d, i) => (
                          <Cell key={d.annee} fill={i === 0 ? dark : primary} />
                        ))}
                        <LabelList
                          dataKey="valeur"
                          position="top"
                          formatter={(v: unknown) => `${fr(Number(v), 2)} %`}
                          style={{ fontSize: 14, fontWeight: 700, fill: dark }}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </InViewBox>
              </div>
              <p className="mt-4 text-sm text-muted leading-relaxed">
                <Counter value="9,78 %" className="font-semibold text-brand-dark" /> des adultes ont acheté en ligne en 2024, contre 5,21 % en 2021.
              </p>
              <Source href="https://www.worldbank.org/en/publication/globalfindex">Source : Banque mondiale, Global Findex 2021 et 2024</Source>
            </div>

            {/* Courbe : connexions mobiles */}
            <div className="lg:col-span-4 bg-stone2 p-6 sm:p-8 flex flex-col">
              <p className="text-sm font-semibold">Connexions mobiles, en millions</p>
              <div className="mt-4">
                <InViewBox height={240}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOBILE} margin={{ top: 12, right: 8, left: 8, bottom: 0 }}>
                      <defs>
                        <linearGradient id="gMobile" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={primary} stopOpacity={0.35} />
                          <stop offset="100%" stopColor={primary} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="t"
                        axisLine={{ stroke: "#B9B9B3" }}
                        tickLine={false}
                        tick={{ fontSize: 11 }}
                        interval="preserveStartEnd"
                        minTickGap={28}
                      />
                      <YAxis hide domain={[24, 33]} />
                      <Tooltip {...tooltipStyle} formatter={(v) => [`${fr(Number(v))} M`, "Connexions mobiles"]} />
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke={primary}
                        strokeWidth={3}
                        fill="url(#gMobile)"
                        dot={false}
                        activeDot={{ r: 5, fill: primary, stroke: "#fff", strokeWidth: 2 }}
                        isAnimationActive
                        animationDuration={2200}
                        animationEasing="ease-out"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </InViewBox>
              </div>
              <p className="mt-4 text-sm text-muted leading-relaxed">
                <Counter value="32,1 M" className="font-semibold text-brand-dark" /> de connexions mobiles actives fin 2026, contre 26,0 M en octobre 2024.
              </p>
              <Source href="https://datareportal.com/reports/digital-2027-cameroon">Source : DataReportal, Digital 2027 : Cameroon (GSMA Intelligence)</Source>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
