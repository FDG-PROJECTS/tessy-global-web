"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { SiteData, ServiceItem, NewsItem } from "@/lib/storage";
import {
  Palette,
  LayoutDashboard,
  Briefcase,
  Newspaper,
  MessageSquare,
  Save,
  Plus,
  Trash2,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Lock,
  Building2,
  RotateCcw,
} from "lucide-react";

type TabType = "general" | "theme" | "services" | "news" | "messages";

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "warn"; text: string } | null>(null);

  useEffect(() => {
    checkAuthAndLoad();
  }, []);

  const checkAuthAndLoad = async () => {
    try {
      const authRes = await fetch("/api/auth");
      const authJson = await authRes.json();
      setAuthenticated(authJson.authenticated);

      if (authJson.authenticated) {
        const siteRes = await fetch("/api/site");
        const data = await siteRes.json();
        setSiteData(data);
      }
    } catch {
      setAuthenticated(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      checkAuthAndLoad();
    } else {
      setLoginError("Identifiant ou mot de passe incorrect.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleSaveAll = async () => {
    if (!siteData) return;
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteData),
      });
      const json = await res.json();

      if (json.success) {
        setFeedback({
          type: "success",
          text:
            json.storage === "cloud-kv"
              ? "Modifications enregistrées dans le Cloud (Vercel KV) et publiées en ligne !"
              : "Modifications enregistrées dans data/site-config.json et appliquées au site !",
        });
      } else {
        setFeedback({
          type: "warn",
          text: "Enregistrement impossible sur ce serveur (disque en lecture seule). Connectez Vercel KV pour publier vos modifications (voir README.md).",
        });
      }
    } catch {
      setFeedback({
        type: "warn",
        text: "Échec de l'enregistrement. Vérifiez votre connexion et réessayez.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefault = async () => {
    const res = await fetch("/api/site");
    const fresh = await res.json();
    setSiteData(fresh);
    setFeedback({ type: "success", text: "Configuration rechargée depuis le serveur." });
  };

  const addService = () => {
    if (!siteData) return;
    const newSrv: ServiceItem = {
      id: `srv-${Date.now()}`,
      title: "Nouveau Service Conseil",
      shortDesc: "Description courte percutante de votre nouvelle prestation.",
      details: "Détails de l'accompagnement, livrables et bénéfices pour le client.",
      icon: "Rocket",
      badge: "Nouveau",
    };
    setSiteData({ ...siteData, services: [...siteData.services, newSrv] });
  };

  const removeService = (id: string) => {
    if (!siteData) return;
    setSiteData({
      ...siteData,
      services: siteData.services.filter((s) => s.id !== id),
    });
  };

  const addNews = () => {
    if (!siteData) return;
    const item: NewsItem = {
      id: `news-${Date.now()}`,
      title: "Nouvelle actualité TESSY GLOBAL",
      date: new Date().toISOString().split("T")[0],
      category: "Annonce",
      summary: "Rédigez ici le contenu de votre actualité, lancement de formation ou événement.",
      featured: true,
    };
    setSiteData({ ...siteData, news: [item, ...siteData.news] });
  };

  const removeNews = (id: string) => {
    if (!siteData) return;
    setSiteData({
      ...siteData,
      news: siteData.news.filter((n) => n.id !== id),
    });
  };

  if (authenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <p className="text-sm font-semibold animate-pulse">Chargement de l&apos;espace administrateur...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-6">
            <img
              src="/images/logo.jpeg"
              alt="TESSY GLOBAL"
              className="w-20 h-20 mx-auto object-contain mb-3"
            />
            <h1 className="text-2xl font-black text-slate-950">Administration TESSY GLOBAL</h1>
            <p className="text-xs text-slate-500 mt-1">
              Connectez-vous pour gérer vos services, couleurs et actualités
            </p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Identifiant
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-red-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Mot de passe
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-red-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#D90429] hover:bg-red-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
            >
              <Lock className="w-4 h-4" />
              <span>Accéder au tableau de bord</span>
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-slate-900">
              ← Retourner sur le site vitrine
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!siteData) return null;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      <aside className="w-full lg:w-72 bg-slate-950 text-white flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/10 flex items-center gap-3">
            <img
              src="/images/logo.jpeg"
              alt="Logo"
              className="w-10 h-10 rounded-lg bg-white p-1 object-contain"
            />
            <div>
              <p className="font-black text-sm tracking-wide">TESSY CMS</p>
              <p className="text-[11px] text-slate-400">Gestionnaire Natif</p>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <button
              onClick={() => setActiveTab("general")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === "general"
                  ? "bg-[#D90429] text-white"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Identité & Coordonnées</span>
            </button>

            <button
              onClick={() => setActiveTab("theme")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === "theme"
                  ? "bg-[#D90429] text-white"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Couleurs & Apparence</span>
            </button>

            <button
              onClick={() => setActiveTab("services")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === "services"
                  ? "bg-[#D90429] text-white"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Services ({siteData.services.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("news")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === "news"
                  ? "bg-[#D90429] text-white"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <Newspaper className="w-4 h-4" />
              <span>Actualités ({siteData.news.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("messages")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === "messages"
                  ? "bg-[#D90429] text-white"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Messages Reçus ({siteData.messages?.length || 0})</span>
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Voir le site en direct</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:text-white text-xs font-semibold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-10 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-xl font-black text-slate-950 flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-[#D90429]" />
              Panneau de Contrôle du Site
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Modifiez vos textes, couleurs et articles puis cliquez sur Enregistrer.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleResetDefault}
              title="Recharger"
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={handleSaveAll}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D90429] hover:bg-red-700 text-white font-bold text-sm shadow-md transition"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Sauvegarde..." : "Enregistrer et Publier"}</span>
            </button>
          </div>
        </div>

        {feedback && (
          <div
            className={`mb-6 p-4 rounded-2xl border text-sm flex items-center gap-3 ${
              feedback.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-amber-50 border-amber-200 text-amber-800"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {activeTab === "general" && (
          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-black text-slate-950 border-b border-slate-100 pb-3">
              Informations de l&apos;entreprise & Page d&apos;accueil
            </h2>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Nom de l&apos;entreprise
                </label>
                <input
                  type="text"
                  value={siteData.company.name}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      company: { ...siteData.company, name: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Sous-titre (Académie)
                </label>
                <input
                  type="text"
                  value={siteData.company.subtitle}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      company: { ...siteData.company, subtitle: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Slogan / Piliers (Bandeau supérieur)
              </label>
              <input
                type="text"
                value={siteData.company.tagline}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    company: { ...siteData.company, tagline: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Grand Titre (Hero)
              </label>
              <input
                type="text"
                value={siteData.company.heroTitle}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    company: { ...siteData.company, heroTitle: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Description d&apos;introduction
              </label>
              <textarea
                rows={3}
                value={siteData.company.heroDescription}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    company: { ...siteData.company, heroDescription: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-5 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Numéro WhatsApp (avec indicatif 237)
                </label>
                <input
                  type="text"
                  value={siteData.company.whatsappNumber}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      company: { ...siteData.company, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Numéro affiché sur le site
                </label>
                <input
                  type="text"
                  value={siteData.company.phoneDisplay}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      company: { ...siteData.company, phoneDisplay: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Email de contact
                </label>
                <input
                  type="email"
                  value={siteData.company.email}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      company: { ...siteData.company, email: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Adresse physique
              </label>
              <input
                type="text"
                value={siteData.company.address}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    company: { ...siteData.company, address: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>
        )}

        {activeTab === "theme" && (
          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-black text-slate-950 border-b border-slate-100 pb-3">
              Personnalisation des couleurs du site
            </h2>
            <p className="text-sm text-slate-600">
              Choisissez la palette graphique de votre site vitrine. Par défaut, les couleurs
              officielles de TESSY GLOBAL (Rouge Vif, Noir Profond, Blanc Pur) sont appliquées.
            </p>

            <div>
              <p className="text-xs font-bold uppercase text-slate-500 mb-3">
                Thèmes prédéfinis en un clic :
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSiteData({
                      ...siteData,
                      theme: {
                        primaryColor: "#D90429",
                        darkColor: "#0F172A",
                        lightColor: "#FFFFFF",
                        accentColor: "#EF233C",
                      },
                    })
                  }
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold flex items-center gap-2 hover:bg-slate-50"
                >
                  <span className="w-4 h-4 rounded-full bg-[#D90429]" />
                  Officiel TESSY GLOBAL (Rouge & Noir)
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSiteData({
                      ...siteData,
                      theme: {
                        primaryColor: "#B91C1C",
                        darkColor: "#111827",
                        lightColor: "#FFFFFF",
                        accentColor: "#DC2626",
                      },
                    })
                  }
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold flex items-center gap-2 hover:bg-slate-50"
                >
                  <span className="w-4 h-4 rounded-full bg-[#B91C1C]" />
                  Rouge Carmin Corporate
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSiteData({
                      ...siteData,
                      theme: {
                        primaryColor: "#1D4ED8",
                        darkColor: "#0F172A",
                        lightColor: "#FFFFFF",
                        accentColor: "#2563EB",
                      },
                    })
                  }
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold flex items-center gap-2 hover:bg-slate-50"
                >
                  <span className="w-4 h-4 rounded-full bg-[#1D4ED8]" />
                  Bleu Exécutif
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-slate-900">Couleur Principale (Boutons & Accents)</p>
                  <p className="text-xs text-slate-500">{siteData.theme.primaryColor}</p>
                </div>
                <input
                  type="color"
                  value={siteData.theme.primaryColor}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      theme: { ...siteData.theme, primaryColor: e.target.value },
                    })
                  }
                  className="w-12 h-12 rounded-xl cursor-pointer border-0"
                />
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-slate-900">Couleur Sombre (En-têtes & Pied de page)</p>
                  <p className="text-xs text-slate-500">{siteData.theme.darkColor}</p>
                </div>
                <input
                  type="color"
                  value={siteData.theme.darkColor}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      theme: { ...siteData.theme, darkColor: e.target.value },
                    })
                  }
                  className="w-12 h-12 rounded-xl cursor-pointer border-0"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "services" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-200">
              <div>
                <h2 className="text-lg font-black text-slate-950">Gestion des Services</h2>
                <p className="text-xs text-slate-500">
                  Ajoutez, modifiez ou supprimez les spécialités présentées sur votre vitrine.
                </p>
              </div>
              <button
                onClick={addService}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold hover:bg-slate-800"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un service</span>
              </button>
            </div>

            {siteData.services.map((srv, idx) => (
              <div
                key={srv.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-black uppercase text-slate-400">
                    Service #{idx + 1}
                  </span>
                  <button
                    onClick={() => removeService(srv.id)}
                    className="text-red-600 hover:bg-red-50 p-2 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" /> Supprimer
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Titre du service
                    </label>
                    <input
                      type="text"
                      value={srv.title}
                      onChange={(e) => {
                        const updated = [...siteData.services];
                        updated[idx] = { ...srv, title: e.target.value };
                        setSiteData({ ...siteData, services: updated });
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Badge / Catégorie
                    </label>
                    <input
                      type="text"
                      value={srv.badge}
                      onChange={(e) => {
                        const updated = [...siteData.services];
                        updated[idx] = { ...srv, badge: e.target.value };
                        setSiteData({ ...siteData, services: updated });
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Accroche principale
                  </label>
                  <input
                    type="text"
                    value={srv.shortDesc}
                    onChange={(e) => {
                      const updated = [...siteData.services];
                      updated[idx] = { ...srv, shortDesc: e.target.value };
                      setSiteData({ ...siteData, services: updated });
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Détails de l&apos;accompagnement
                  </label>
                  <textarea
                    rows={2}
                    value={srv.details}
                    onChange={(e) => {
                      const updated = [...siteData.services];
                      updated[idx] = { ...srv, details: e.target.value };
                      setSiteData({ ...siteData, services: updated });
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "news" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-200">
              <div>
                <h2 className="text-lg font-black text-slate-950">Gestion des Actualités</h2>
                <p className="text-xs text-slate-500">
                  Publiez vos prochaines cohortes de formation, événements et annonces.
                </p>
              </div>
              <button
                onClick={addNews}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold hover:bg-slate-800"
              >
                <Plus className="w-4 h-4" />
                <span>Publier une actualité</span>
              </button>
            </div>

            {siteData.news.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-black uppercase text-slate-400">
                    Article #{idx + 1}
                  </span>
                  <button
                    onClick={() => removeNews(item.id)}
                    className="text-red-600 hover:bg-red-50 p-2 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" /> Supprimer
                  </button>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Titre</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const updated = [...siteData.news];
                        updated[idx] = { ...item, title: e.target.value };
                        setSiteData({ ...siteData, news: updated });
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Catégorie
                    </label>
                    <input
                      type="text"
                      value={item.category}
                      onChange={(e) => {
                        const updated = [...siteData.news];
                        updated[idx] = { ...item, category: e.target.value };
                        setSiteData({ ...siteData, news: updated });
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 items-center">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Date de publication
                    </label>
                    <input
                      type="date"
                      value={item.date}
                      onChange={(e) => {
                        const updated = [...siteData.news];
                        updated[idx] = { ...item, date: e.target.value };
                        setSiteData({ ...siteData, news: updated });
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 pt-5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.featured}
                      onChange={(e) => {
                        const updated = [...siteData.news];
                        updated[idx] = { ...item, featured: e.target.checked };
                        setSiteData({ ...siteData, news: updated });
                      }}
                      className="w-4 h-4 accent-[#D90429]"
                    />
                    Mettre en avant (badge rouge)
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Contenu / Résumé
                  </label>
                  <textarea
                    rows={3}
                    value={item.summary}
                    onChange={(e) => {
                      const updated = [...siteData.news];
                      updated[idx] = { ...item, summary: e.target.value };
                      setSiteData({ ...siteData, news: updated });
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "messages" && (
          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-lg font-black text-slate-950 border-b border-slate-100 pb-3">
              Demandes de contacts & devis reçus ({siteData.messages?.length || 0})
            </h2>

            {!siteData.messages || siteData.messages.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                Aucun message reçu via le formulaire pour le moment.
              </p>
            ) : (
              <div className="space-y-4">
                {siteData.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold text-slate-950">{msg.name}</p>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-bold">
                        {msg.service}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Tél : <strong>{msg.phone}</strong> {msg.email ? `• Email : ${msg.email}` : ""}
                    </p>
                    <p className="text-sm text-slate-800 bg-white p-3.5 rounded-xl border border-slate-200/70">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
