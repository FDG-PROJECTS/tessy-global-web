"use client";

import React from "react";
import Image from "next/image";
import { Mail, Plus } from "lucide-react";
import { RedUnderline, WhatsAppIcon } from "./ui";

/**
 * Carte : image à gauche, texte à droite.
 * Titre noir souligné de rouge (animé), mini logos sur chaque lien.
 */
export default function ImageCard({
  image,
  imageAlt = "",
  kicker,
  title,
  description,
  details,
  onRequest,
  waHref,
  requestLabel = "Demander ce service",
}: {
  image: string;
  imageAlt?: string;
  kicker?: string;
  title: string;
  description: string;
  details?: string;
  onRequest: () => void;
  waHref: string;
  requestLabel?: string;
}) {
  return (
    <article className="group flex h-full bg-white border border-line overflow-hidden transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.10)]">
      <div className="relative w-[36%] sm:w-[40%] shrink-0 overflow-hidden bg-stone2">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 220px, (min-width: 640px) 40vw, 36vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex-1 min-w-0 p-4 sm:p-6 flex flex-col">
        {kicker && <p className="text-xs sm:text-sm text-muted">{kicker}</p>}
        <h3 className="display mt-0.5 text-lg sm:text-[1.4rem] font-medium leading-snug text-brand-dark">
          <RedUnderline>{title}</RedUnderline>
        </h3>
        <p className="mt-3 text-sm text-muted leading-relaxed">{description}</p>

        {details && (
          <details className="mt-3">
            <summary className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <Plus className="chev w-4 h-4 transition-transform" /> Voir le détail
            </summary>
            <p className="mt-2 text-sm text-muted leading-relaxed">{details}</p>
          </details>
        )}

        <div className="mt-auto pt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          <button onClick={onRequest} className="inline-flex items-center gap-1.5 text-brand-primary hover:text-brand-dark transition-colors">
            <Mail className="w-4 h-4" /> {requestLabel}
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-wa hover:text-brand-dark transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
