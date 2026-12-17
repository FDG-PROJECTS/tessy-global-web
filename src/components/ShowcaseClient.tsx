"use client";

import React, { useState } from "react";
import { SiteData } from "@/lib/storage";
import { DynamicIcon } from "./IconMapper";
import { Mail, MapPin, Menu, X, MessageCircle, Plus, ArrowRight } from "lucide-react";

type PublicData = Omit<SiteData, "messages"> & { messages: [] };

const NAV = [
  { href: "#services", label: "Spécialités" },
  { href: "#approche", label: "Notre approche" },
  { href: "#actualites", label: "Actualités" },
  { href: "#contact", label: "Contact" },
];

function formatDate(iso: string) {
  const d = new Date(iso);
  return isNaN(d.getTime())
    ? iso
    : new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(d);
}

/** La flèche du logo, tracée une fois à l'ouverture de la page. */
function RisingArrow() {
  return (
    // <svg viewBox="0 0 480 480" className="w-full h-auto" role="img" aria-label="Flèche ascendante, symbole de croissance">
    //   <g fill="none" strokeLinecap="round">
    //     <path className="arc" pathLength={100} d="M118 330 C60 240 90 110 220 70 C250 62 285 62 310 72" stroke="var(--color-dark)" strokeWidth="3" />
    //     <path className="arc" pathLength={100} d="M392 190 C405 270 350 350 270 372 C240 380 215 378 195 372" stroke="var(--color-dark)" strokeWidth="3" />
    //     <path className="arrow-path" pathLength={100} d="M70 372 C170 352 310 270 400 110" stroke="var(--color-primary)" strokeWidth="18" />
    //   </g>
    //   <polygon className="arrow-head" points="428,62 438,150 372,118" fill="var(--color-primary)" />
    // </svg>
    <svg
  viewBox="0 0 400 360"
  className="w-full max-w-[440px] h-auto mx-auto drop-shadow-sm"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  aria-label="Emblème TESSY GLOBAL"
>
  {/* Arc supérieur gauche (noir du thème) */}
  <path
    d="M 226 62 A 118 118 0 0 0 98 205"
    stroke="var(--color-dark)"
    strokeWidth="4.5"
    strokeLinecap="round"
  />

  {/* Arc inférieur droit (noir du thème) */}
  <path
    d="M 155 294 A 118 118 0 0 0 315 162"
    stroke="var(--color-dark)"
    strokeWidth="4.5"
    strokeLinecap="round"
  />

  {/* Flèche rouge officielle à corps effilé et pointe triangulaire */}
  <path
    d="M 92 252 C 155 242, 232 182, 286 98 L 266 84 L 336 46 L 325 125 L 305 111 C 245 204, 165 268, 98 272 C 88 272, 85 254, 92 252 Z"
    fill="var(--color-primary)"
  />
</svg>
  );
}

export default function ShowcaseClient({ initialData }: { initialData: PublicData }) {
  const data = initialData;
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", website: "",
    service: initialData.services[0]?.title || "", message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const wa = (text?: string) =>
    `https://wa.me/${data.company.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text || data.company.whatsappDefaultMessage)}`;

  const pickService = (title: string) => {
    setForm((f) => ({ ...f, service: title }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true); setError(""); setSent(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "L'envoi a échoué.");
      setSent(true);
      setForm({ name: "", phone: "", email: "", website: "", service: data.services[0]?.title || "", message: "" });
    } catch (err: any) {
      setError(err.message || "L'envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  const featured = data.news.find((n) => n.featured) || data.news[0];
  const others = data.news.filter((n) => n !== featured);

  return (
    <div className="min-h-screen flex flex-col bg-brand-light text-brand-dark">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        Aller au contenu
      </a>

      {/* ───────── En-tête ───────── */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[4.5rem] flex items-center justify-between">
          <a href="#" className="flex items-center gap-3" aria-label={`${data.company.name}, accueil`}>
            <img src="/images/logo.jpeg" alt="" width={44} height={44} className="w-11 h-11 object-contain" />
            <span className="leading-tight">
              <span className="display block text-xl font-semibold">{data.company.name}</span>
              <span className="block text-xs text-muted">{data.company.subtitle.toLowerCase().replace(/^./, (c) => c.toUpperCase())}</span>
            </span>
          </a>

          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-9 text-sm font-medium">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-muted hover:text-brand-dark transition-colors">{n.label}</a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-brand-primary transition-colors">
              {data.company.phoneDisplay}
            </a>
            <a href="#contact" className="px-5 py-2.5 text-sm font-semibold text-white bg-brand-dark hover:bg-brand-primary transition-colors">
              Demander un devis
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 -mr-2"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <nav id="menu-mobile" aria-label="Navigation mobile" className="lg:hidden border-t border-line bg-white px-5 pb-6 pt-2">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="block py-3.5 text-lg display border-b border-line">
                {n.label}
              </a>
            ))}
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 py-3.5 font-semibold text-white bg-wa">
              <MessageCircle className="w-5 h-5" /> Écrire sur WhatsApp
            </a>
          </nav>
        )}
      </header>

      <main id="contenu">
        {/* ───────── Ouverture ───────── */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 lg:pt-24 lg:pb-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            <div className="lg:col-span-7">
              <h1 className="display text-[2.6rem] sm:text-6xl lg:text-[4.4rem] font-medium leading-[1.04]">
                {data.company.heroTitle}
              </h1>
              <p className="mt-7 text-lg text-muted leading-relaxed max-w-xl">{data.company.heroDescription}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href="#services" className="px-7 py-3.5 font-semibold text-white bg-brand-primary hover:bg-brand-dark transition-colors">
                  Découvrir nos spécialités
                </a>
                <a href={wa()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-line hover:decoration-brand-primary">
                  <MessageCircle className="w-4 h-4" /> Écrire sur WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 max-w-sm mx-auto lg:max-w-none w-full">
              <RisingArrow />
            </div>
          </div>

          <dl className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-line">
            {data.stats.map((s, i) => (
              <div key={s.id} className={`py-7 pr-6 ${i > 0 ? "lg:pl-8 lg:border-l lg:border-line" : ""} ${i % 2 === 1 ? "pl-6 border-l border-line lg:pl-8" : ""}`}>
                <dd className="display text-4xl font-medium text-brand-primary">{s.value}</dd>
                <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* ───────── L'affiche ───────── */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 lg:pb-28" aria-label="Affiche des spécialités">
          <figure>
            <img
              src="/images/affiche.jpeg"
              alt="Affiche TESSY GLOBAL : une équipe de professionnels autour d'un ordinateur, la liste des spécialités et le contact WhatsApp 698 23 49 26"
              width={1280} height={480}
              className="w-full h-auto border border-line"
            />
          </figure>
        </section>

        {/* ───────── Spécialités ───────── */}
        <section id="services" className="bg-stone2 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="display text-4xl sm:text-5xl font-medium leading-tight">Ce que nous faisons pour votre activité</h2>
                <p className="mt-5 text-muted leading-relaxed">
                  Structurer, digitaliser et accélérer vos ventes : six prestations, une seule équipe.
                </p>
              </div>
            </div>

            <ul className="lg:col-span-8 border-t border-brand-dark">
              {data.services.map((s) => (
                <li key={s.id} className="py-8 border-b border-line">
                  <div className="flex items-start gap-5">
                    <span className="mt-1 text-brand-primary shrink-0"><DynamicIcon name={s.icon} className="w-6 h-6" /></span>
                    <div className="flex-1">
                      <p className="text-sm text-muted">{s.badge}</p>
                      <h3 className="display text-2xl font-medium mt-0.5">{s.title}</h3>
                      <p className="mt-3 text-muted leading-relaxed max-w-prose">{s.shortDesc}</p>

                      <details className="mt-4 group">
                        <summary className="inline-flex items-center gap-2 text-sm font-semibold">
                          <Plus className="chev w-4 h-4 transition-transform" /> Voir le détail
                        </summary>
                        <p className="mt-3 text-sm text-muted leading-relaxed max-w-prose">{s.details}</p>
                      </details>

                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                        <button onClick={() => pickService(s.title)} className="text-brand-primary underline underline-offset-4">
                          Demander ce service
                        </button>
                        <a
                          href={wa(`Bonjour TESSY GLOBAL, je suis intéressé(e) par votre service : « ${s.title} ». Pouvez-vous me donner plus de détails ?`)}
                          target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-wa"
                        >
                          <MessageCircle className="w-4 h-4" /> WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── Approche (vraie séquence : numérotée) ───────── */}
        <section id="approche" className="bg-brand-dark text-white py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <h2 className="display text-4xl sm:text-5xl font-medium leading-tight">
                Un bon produit ne suffit pas : il faut une équipe qui sait conclure.
              </h2>
              <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-lg">
                Une infrastructure digitale solide et des vendeurs formés pour convertir chaque occasion. C&apos;est la mission de {data.company.name}.
              </p>
            </div>
            <ol className="lg:col-span-6 lg:pt-3">
              {[
                { t: "Diagnostic et stratégie", d: "Nous analysons vos leviers de croissance et construisons une feuille de route digitale adaptée à votre marché." },
                { t: "Exécution et force de vente", d: "Nous déployons votre boutique en ligne, formons vos closers ou plaçons des vendeurs certifiés." },
              ].map((step, i) => (
                <li key={step.t} className="flex gap-6 py-7 border-t border-white/20 last:border-b">
                  <span className="display text-3xl text-brand-accent w-8 shrink-0">{i + 1}</span>
                  <div>
                    <h3 className="display text-2xl font-medium">{step.t}</h3>
                    <p className="mt-2 text-white/70 leading-relaxed">{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Actualités ───────── */}
        {featured && (
          <section id="actualites" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
            <h2 className="display text-4xl sm:text-5xl font-medium">Actualités et prochaines sessions</h2>

            <div className="mt-12 grid lg:grid-cols-12 gap-12 lg:gap-16 border-t border-brand-dark pt-10">
              <article className="lg:col-span-7">
                <p className="text-sm text-brand-primary font-semibold">{featured.category} · <time dateTime={featured.date}>{formatDate(featured.date)}</time></p>
                <h3 className="display text-3xl sm:text-4xl font-medium mt-3 leading-snug">{featured.title}</h3>
                <p className="mt-4 text-muted leading-relaxed max-w-prose">{featured.summary}</p>
                <a
                  href={wa(`Bonjour TESSY GLOBAL, je souhaite m'inscrire ou avoir des infos sur : « ${featured.title} »`)}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 font-semibold text-white bg-brand-primary hover:bg-brand-dark transition-colors"
                >
                  Réserver ma place <ArrowRight className="w-4 h-4" />
                </a>
              </article>

              <div className="lg:col-span-5">
                {others.map((n) => (
                  <article key={n.id} className="py-6 border-b border-line first:pt-0">
                    <p className="text-sm text-muted">{n.category} · <time dateTime={n.date}>{formatDate(n.date)}</time></p>
                    <h3 className="display text-xl font-medium mt-1.5 leading-snug">{n.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{n.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ───────── Contact ───────── */}
        <section id="contact" className="bg-stone2 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <h2 className="display text-4xl sm:text-5xl font-medium leading-tight">Parlons de votre projet</h2>
              <p className="mt-5 text-muted leading-relaxed">
                Digitaliser votre entreprise, former votre équipe ou rejoindre la Closing Academy : écrivez-nous, nous répondons rapidement.
              </p>
              <dl className="mt-10 border-t border-brand-dark">
                <div className="py-5 border-b border-line">
                  <dt className="text-sm text-muted">WhatsApp</dt>
                  <dd><a href={wa()} target="_blank" rel="noopener noreferrer" className="display text-2xl font-medium hover:text-brand-primary">+237 {data.company.phoneDisplay}</a></dd>
                </div>
                <div className="py-5 border-b border-line">
                  <dt className="text-sm text-muted flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> Email</dt>
                  <dd><a href={`mailto:${data.company.email}`} className="font-semibold hover:text-brand-primary break-all">{data.company.email}</a></dd>
                </div>
                <div className="py-5 border-b border-line">
                  <dt className="text-sm text-muted flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Cabinet</dt>
                  <dd className="font-semibold">{data.company.address}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={submit} className="bg-white border border-line p-7 sm:p-10 space-y-7" noValidate={false}>
                <div>
                  <h3 className="display text-2xl font-medium">Demande de renseignements ou de devis</h3>
                  <p className="text-sm text-muted mt-1">Les champs marqués d&apos;une étoile sont obligatoires.</p>
                </div>

                <div role="status" aria-live="polite">
                  {sent && (
                    <p className="p-4 border-l-4 border-wa bg-green-50 text-sm">
                      <strong>Message envoyé.</strong> Un conseiller vous contactera très vite.
                    </p>
                  )}
                </div>
                {error && <p role="alert" className="p-4 border-l-4 border-brand-primary bg-red-50 text-sm">{error}</p>}

                <div className="grid sm:grid-cols-2 gap-7">
                  <div>
                    <label htmlFor="f-name" className="block text-sm font-semibold">Nom ou entreprise *</label>
                    <input id="f-name" className="field" type="text" required autoComplete="name" maxLength={120}
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Mbarga Jean Marie " />
                  </div>
                  <div>
                    <label htmlFor="f-phone" className="block text-sm font-semibold">Téléphone ou WhatsApp *</label>
                    <input id="f-phone" className="field" type="tel" required autoComplete="tel" maxLength={30}
                      value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+237 6XX XX XX XX" />
                  </div>
                  <div>
                    <label htmlFor="f-email" className="block text-sm font-semibold">Email</label>
                    <input id="f-email" className="field" type="email" autoComplete="email" maxLength={160}
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jeanmarie@gmail.com" />
                  </div>
                  <div>
                    <label htmlFor="f-service" className="block text-sm font-semibold">Service souhaité</label>
                    <select id="f-service" className="field" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                      {data.services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                      <option value="Autre demande">Autre demande ou partenariat</option>
                    </select>
                  </div>
                </div>

                {/* Champ piège anti-robots : invisible pour les humains */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="f-web">Site web</label>
                  <input id="f-web" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                </div>

                <div>
                  <label htmlFor="f-msg" className="block text-sm font-semibold">Votre besoin en quelques lignes *</label>
                  <textarea id="f-msg" className="field resize-y" rows={3} required maxLength={3000}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Votre objectif commercial, votre projet digital, la formation recherchée…" />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="submit" disabled={sending} className="flex-1 px-6 py-3.5 font-semibold text-white bg-brand-primary hover:bg-brand-dark transition-colors disabled:opacity-60">
                    {sending ? "Envoi en cours…" : "Envoyer ma demande"}
                  </button>
                  <a
                    href={wa(`Bonjour TESSY GLOBAL, je suis ${form.name || "un prospect"}. Service : ${form.service}. ${form.message}`)}
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold border border-wa text-wa hover:bg-wa hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> Envoyer via WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ───────── Pied de page ───────── */}
      <footer className="bg-brand-dark text-white/70 pt-16 pb-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-5">
              <p className="display text-2xl text-white">{data.company.name}</p>
              <p className="mt-3 text-sm leading-relaxed max-w-sm">
                {data.company.tagline.replace(/•/g, "·")}. Votre partenaire de croissance commerciale et digitale au Cameroun et à l&apos;international.
              </p>
            </div>
            <nav aria-label="Pied de page" className="md:col-span-3">
              <p className="text-white font-semibold text-sm mb-4">Navigation</p>
              <ul className="space-y-2.5 text-sm">
                {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>)}
              </ul>
            </nav>
            <div className="md:col-span-4 text-sm space-y-2.5">
              <p className="text-white font-semibold mb-4">Coordonnées</p>
              <p>{data.company.address}</p>
              <p>+237 {data.company.phoneDisplay}</p>
              <p className="break-all">{data.company.email}</p>
            </div>
          </div>
          <p className="pt-8 text-xs text-white/50">
            © {new Date().getFullYear()} {data.company.name} ({data.company.subtitle}). Tous droits réservés.
          </p>
        </div>
      </footer>

      <a
        href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Discuter sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-wa hover:bg-brand-dark text-white font-semibold px-4 py-3.5 rounded-full shadow-lg transition-colors"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline text-sm">WhatsApp</span>
      </a>
    </div>
  );
}
