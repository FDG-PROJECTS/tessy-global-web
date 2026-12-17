"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SiteData } from "@/lib/storage";
import { ArrowRight, BarChart3, GraduationCap, Layers, ListChecks, Mail, MapPin, Route } from "lucide-react";
import Header, { NavItem } from "./site/Header";
import Hero from "./site/Hero";
import ImageCard from "./site/ImageCard";
import StatsSection from "./site/StatsSection";
import Faq, { FaqItem } from "./site/Faq";
import Footer from "./site/Footer";
import { RedUnderline, WhatsAppIcon, formatDate } from "./site/ui";

type PublicData = Omit<SiteData, "messages"> & { messages: [] };

const NAV: NavItem[] = [
  { href: "#qui", label: "Qui sommes-nous" },
  { href: "#services", label: "Services" },
  { href: "#methode", label: "Méthode" },
  { href: "#formations", label: "Formations" },
  { href: "#actualites", label: "Actualités" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];
/** Dans l'en-tête de bureau, « Contact » est déjà porté par le bouton « Demander un devis ». */
const HEADER_NAV = NAV.filter((n) => n.href !== "#contact" && n.href !== "#actualites");

/** Images de repli pour un service créé dans /admin sans image. */
const FALLBACK_IMAGES = [
  "/images/svc-digitalisation.jpg",
  "/images/svc-closers.jpg",
  "/images/svc-placement.jpg",
  "/images/svc-boutique.jpg",
  "/images/svc-formations.jpg",
  "/images/svc-solutions.jpg",
];

const PILLARS = [
  {
    title: "Conseil",
    image: "/images/pil-conseil.jpg",
    description: "Diagnostic de votre organisation commerciale, puis plan d'action concret.",
  },
  {
    title: "Marketing",
    image: "/images/pil-marketing.jpg",
    description: "Contenus, publicité et présence sur TikTok, Facebook et YouTube.",
  },
  {
    title: "Stratégie commerciale",
    image: "/images/pil-strategie.jpg",
    description: "Méthodes de vente, formation de closers et placement de vendeurs.",
  },
];

const STEPS = [
  { t: "Diagnostic", d: "Nous analysons votre organisation commerciale, vos outils et vos résultats actuels." },
  { t: "Stratégie", d: "Nous définissons les actions prioritaires et les indicateurs à suivre." },
  { t: "Mise en œuvre", d: "Formation, placement, contenus ou boutique : nous déployons le plan." },
  { t: "Suivi", d: "Nous mesurons, ajustons et accompagnons vos équipes dans la durée." },
];

const PROGRAMME = [
  "Création de contenus",
  "Création de produits digitaux",
  "Maîtrise des outils IA",
  "Publicité sur TikTok, Facebook et YouTube",
  "Formation de closers (vendeurs pro)",
];

const AUDIENCES = [
  { t: "Entreprises en croissance", d: "Vous avez une équipe, mais vos ventes ne suivent pas encore le rythme." },
  { t: "Équipes commerciales", d: "Vous voulez monter en compétence et conclure davantage." },
  { t: "Entrepreneurs digitaux", d: "Vous lancez ou faites grandir une boutique en ligne." },
];

const FAQ: FaqItem[] = [
  {
    q: "Comment démarrer une collaboration ?",
    a: "Écrivez-nous sur WhatsApp ou par e-mail. Nous convenons d'un échange pour comprendre vos besoins.",
  },
  {
    q: "Quels types d'entreprises accompagnez-vous ?",
    a: "Des entreprises, des équipes commerciales et des entrepreneurs qui veulent structurer leurs ventes et leur présence digitale.",
  },
  {
    q: "Quelles formations proposez-vous ?",
    a: "Création de contenus, création de produits digitaux, maîtrise des outils IA, publicité sur TikTok, Facebook et YouTube, et formation de closers (vendeurs pro).",
  },
  {
    q: "Où êtes-vous installés ?",
    a: "À Biyem-Assi, Etoug-Ebe, à Yaoundé. Entrée CNPS, montée du Centre des Handicapés.",
  },
];

const h2 = "display text-4xl sm:text-5xl font-medium leading-tight";

export default function ShowcaseClient({ initialData }: { initialData: PublicData }) {
  const data = initialData;
  const [form, setForm] = useState({
    name: "", phone: "", email: "", website: "",
    service: initialData.services[0]?.title || "", message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const wa = (text?: string) =>
    `https://wa.me/${data.company.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text || data.company.whatsappDefaultMessage)}`;

  const goContact = (service?: string) => {
    if (service) setForm((f) => ({ ...f, service }));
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

  const quick = [
    { href: "#services", big: `${data.services.length} services`, label: "Nos spécialités", icon: <Layers className="w-4 h-4" /> },
    { href: "#qui", big: `${PILLARS.length} piliers`, label: "Qui sommes-nous", icon: <ListChecks className="w-4 h-4" /> },
    { href: "#methode", big: `${STEPS.length} étapes`, label: "Notre méthode", icon: <Route className="w-4 h-4" /> },
    { href: "#chiffres", big: "41,9 %", label: "Le contexte", icon: <BarChart3 className="w-4 h-4" /> },
    { href: "#formations", big: "Formations", label: "Programme", icon: <GraduationCap className="w-4 h-4" /> },
    { href: "#contact", big: "WhatsApp", label: "Nous contacter", icon: <WhatsAppIcon className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-brand-light text-brand-dark">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
        Aller au contenu
      </a>

      <Header
        name={data.company.name}
        subtitle={data.company.subtitle}
        nav={NAV}
        desktopNav={HEADER_NAV}
        waHref={wa()}
        phoneDisplay={data.company.phoneDisplay}
      />

      <main id="contenu">
        <Hero
          title={data.company.heroTitle}
          description={data.company.heroDescription}
          tagline={data.company.tagline}
          waHref={wa()}
          email={data.company.email}
        />

        {/* ───────── Accès rapide ───────── */}
        <section aria-label="Accès rapide" className="bg-white py-14 lg:py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <h2 className="display text-2xl sm:text-3xl font-medium">
              <RedUnderline>Allez droit à l&apos;essentiel</RedUnderline>
            </h2>
            <ul className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {quick.map((q) => (
                <li key={q.href}>
                  <a
                    href={q.href}
                    className="group h-full flex flex-col justify-between gap-5 bg-stone2 p-4 sm:p-5 transition-all duration-300 hover:bg-brand-dark hover:text-white hover:-translate-y-1"
                  >
                    <span className="display text-xl sm:text-2xl font-medium leading-tight">{q.big}</span>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary group-hover:text-white transition-colors">
                      {q.icon} {q.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── Qui sommes-nous ───────── */}
        <section id="qui" className="bg-stone2 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl">
              <h2 className={h2}>
                <RedUnderline>Une équipe qui pense en résultats commerciaux.</RedUnderline>
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                {data.company.name} est un cabinet de conseil installé à Biyem-Assi, à Yaoundé. Nous aidons les entreprises à mieux vendre :
                en structurant leur démarche commerciale, en formant leurs équipes et en installant une présence digitale qui rapporte.
              </p>
            </div>
            <div className="mt-12 grid lg:grid-cols-3 gap-5">
              {PILLARS.map((p) => (
                <ImageCard
                  key={p.title}
                  image={p.image}
                  title={p.title}
                  description={p.description}
                  requestLabel="Nous contacter"
                  onRequest={() => goContact()}
                  waHref={wa(`Bonjour ${data.company.name}, je souhaite en savoir plus sur : « ${p.title} ».`)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Chiffres animés + graphiques ───────── */}
        <StatsSection
          stats={data.stats}
          primary={data.theme.primaryColor}
          dark={data.theme.darkColor}
          company={data.company.name}
        />

        {/* ───────── Services ───────── */}
        <section id="services" className="bg-stone2 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl">
              <h2 className={h2}>
                <RedUnderline>Des services pour faire grandir vos ventes.</RedUnderline>
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">Chaque prestation peut être prise seule ou combinée à une autre.</p>
            </div>
            <div className="mt-12 grid md:grid-cols-2 gap-5">
              {data.services.map((s, i) => (
                <ImageCard
                  key={s.id}
                  image={s.image || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}
                  kicker={s.badge}
                  title={s.title}
                  description={s.shortDesc}
                  details={s.details}
                  onRequest={() => goContact(s.title)}
                  waHref={wa(`Bonjour ${data.company.name}, je suis intéressé(e) par votre service : « ${s.title} ». Pouvez-vous me donner plus de détails ?`)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Méthode (vraie séquence : numérotée) ───────── */}
        <section id="methode" className="on-dark bg-brand-dark text-white py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className={h2}>
                <RedUnderline>De l&apos;analyse à la vente, en quatre étapes.</RedUnderline>
              </h2>
              <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-lg">
                Un bon produit ne suffit pas : il faut une infrastructure digitale solide et des vendeurs qui savent conclure. C&apos;est la mission de {data.company.name}.
              </p>
              <Image
                src="/images/section-methode.jpg"
                alt="Courbe en hausse dessinée sur une feuille posée sur un bureau"
                width={1200}
                height={674}
                sizes="(min-width: 1024px) 540px, 100vw"
                className="mt-10 w-full h-auto"
              />
            </div>
            <ol>
              {STEPS.map((step, i) => (
                <li key={step.t} className="flex gap-5 py-6 border-t border-white/20 last:border-b">
                  <span className="display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg font-semibold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="display text-2xl font-medium">{step.t}</h3>
                    <p className="mt-2 text-white/70 leading-relaxed">{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Formations ───────── */}
        <section id="formations" className="bg-white py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className={h2}>
                <RedUnderline>Apprenez à vendre et à vous montrer en ligne.</RedUnderline>
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Des formations courtes, pratiques et tournées vers les résultats, pour les équipes comme pour les entrepreneurs.
              </p>
              <Image
                src="/images/section-formation.jpg"
                alt="Session de formation : un formateur au tableau devant un groupe de participants"
                width={1200}
                height={674}
                sizes="(min-width: 1024px) 540px, 100vw"
                className="mt-10 w-full h-auto"
              />
            </div>
            <div className="bg-brand-dark text-white p-7 sm:p-10">
              <h3 className="display text-3xl font-medium">Au programme</h3>
              <p className="mt-2 text-white/70">Chaque module part de votre réalité commerciale.</p>
              <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
                {PROGRAMME.map((item) => (
                  <li key={item} className="py-3.5">{item}</li>
                ))}
              </ul>
              <button
                onClick={() => goContact(data.services.find((s) => /formation/i.test(s.title) && /digital/i.test(s.title))?.title)}
                className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 font-semibold text-white bg-brand-primary hover:bg-white hover:text-brand-dark transition-colors"
              >
                <Mail className="w-5 h-5" /> Demander une formation
              </button>
            </div>
          </div>
        </section>

        {/* ───────── Pour qui ───────── */}
        <section className="bg-stone2 py-20 lg:py-28" aria-labelledby="pour-qui">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 id="pour-qui" className={h2}>
                <RedUnderline>Pour les entreprises qui veulent vendre plus.</RedUnderline>
              </h2>
              <Image
                src="/images/section-pourqui.jpg"
                alt="Conseillère au téléphone devant un ordinateur affichant une courbe de croissance"
                width={1200}
                height={892}
                sizes="(min-width: 1024px) 540px, 100vw"
                className="mt-10 w-full h-auto"
              />
            </div>
            <ul className="space-y-8">
              {AUDIENCES.map((a) => (
                <li key={a.t} className="border-t border-brand-dark/25 pt-6">
                  <h3 className="display text-2xl font-medium">
                    <RedUnderline>{a.t}</RedUnderline>
                  </h3>
                  <p className="mt-3 text-muted leading-relaxed">{a.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── Actualités ───────── */}
        {featured && (
          <section id="actualites" className="bg-white py-20 lg:py-28">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
              <h2 className={h2}>
                <RedUnderline>Actualités et prochaines sessions</RedUnderline>
              </h2>

              <div className="mt-12 grid lg:grid-cols-12 gap-12 lg:gap-16 border-t border-brand-dark pt-10">
                <article className="lg:col-span-7">
                  <p className="text-sm text-brand-primary font-semibold">{featured.category} · <time dateTime={featured.date}>{formatDate(featured.date)}</time></p>
                  <h3 className="display text-3xl sm:text-4xl font-medium mt-3 leading-snug">{featured.title}</h3>
                  <p className="mt-4 text-muted leading-relaxed max-w-prose">{featured.summary}</p>
                  <a
                    href={wa(`Bonjour ${data.company.name}, je souhaite m'inscrire ou avoir des infos sur : « ${featured.title} »`)}
                    target="_blank" rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 font-semibold text-white bg-brand-primary hover:bg-brand-dark transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> Réserver ma place <ArrowRight className="w-4 h-4" />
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
            </div>
          </section>
        )}

        {/* ───────── FAQ ───────── */}
        <section id="faq" className="bg-stone2 py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <h2 className={h2}>
              <RedUnderline>Vos questions, nos réponses.</RedUnderline>
            </h2>
            <div className="mt-12">
              <Faq items={FAQ} />
            </div>
          </div>
        </section>

        {/* ───────── Contact ───────── */}
        <section id="contact" className="bg-white py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <h2 className={h2}>
                <RedUnderline>Parlons de votre croissance.</RedUnderline>
              </h2>
              <p className="mt-6 text-muted leading-relaxed">
                Réponse rapide sur WhatsApp, ou par e-mail pour un échange plus détaillé. Digitaliser votre entreprise, former votre équipe ou rejoindre la Closing Academy : écrivez-nous.
              </p>
              <dl className="mt-10 border-t border-brand-dark">
                <div className="py-5 border-b border-line">
                  <dt className="text-sm text-muted flex items-center gap-1.5"><WhatsAppIcon className="w-3.5 h-3.5" /> WhatsApp</dt>
                  <dd><a href={wa()} target="_blank" rel="noopener noreferrer" className="display text-2xl font-medium hover:text-brand-primary">+237 {data.company.phoneDisplay}</a></dd>
                </div>
                <div className="py-5 border-b border-line">
                  <dt className="text-sm text-muted flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> E-mail</dt>
                  <dd><a href={`mailto:${data.company.email}`} className="font-semibold hover:text-brand-primary break-all">{data.company.email}</a></dd>
                </div>
                <div className="py-5 border-b border-line">
                  <dt className="text-sm text-muted flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Adresse</dt>
                  <dd className="font-semibold">{data.company.address}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={submit} className="relative bg-stone2 p-7 sm:p-10 space-y-7">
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
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Mbarga Jean Marie" />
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
                  <button type="submit" disabled={sending} className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold text-white bg-brand-primary hover:bg-brand-dark transition-colors disabled:opacity-60">
                    <Mail className="w-4 h-4" /> {sending ? "Envoi en cours…" : "Envoyer ma demande"}
                  </button>
                  <a
                    href={wa(`Bonjour ${data.company.name}, je suis ${form.name || "un prospect"}. Service : ${form.service}. ${form.message}`)}
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold border border-wa text-wa hover:bg-wa hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> Envoyer via WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer
        name={data.company.name}
        subtitle={data.company.subtitle}
        tagline={data.company.tagline}
        address={data.company.address}
        phoneDisplay={data.company.phoneDisplay}
        email={data.company.email}
        waHref={wa()}
        nav={NAV}
        services={data.services.map((s) => s.title)}
      />

      <a
        href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Discuter sur WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-wa hover:bg-brand-dark text-white font-semibold px-4 py-3.5 rounded-full shadow-lg transition-colors"
      >
        <WhatsAppIcon className="w-6 h-6" />
        <span className="hidden sm:inline text-sm">WhatsApp</span>
      </a>
    </div>
  );
}
