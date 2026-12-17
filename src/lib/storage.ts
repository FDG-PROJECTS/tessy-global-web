import fs from "fs";
import path from "path";

export interface ThemeConfig {
  primaryColor: string;
  darkColor: string;
  lightColor: string;
  accentColor: string;
}

export interface CompanyInfo {
  name: string;
  subtitle: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  address: string;
  whatsappDefaultMessage: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  details: string;
  icon: string;
  /** Chemin d'une image dans /public (ex. /images/svc-closers.jpg). Optionnel. */
  image?: string;
  badge: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  featured: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface SiteData {
  theme: ThemeConfig;
  company: CompanyInfo;
  stats: StatItem[];
  services: ServiceItem[];
  news: NewsItem[];
  messages: ContactMessage[];
}

const DATA_FILE_PATH = path.join(process.cwd(), "data", "site-config.json");

export async function getSiteData(): Promise<SiteData> {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    try {
      const res = await fetch(`${process.env.KV_REST_API_URL}/get/tessy_site_data`, {
        headers: {
          Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
        },
        cache: "no-store",
      });
      const json = await res.json();
      if (json.result) {
        return typeof json.result === "string" ? JSON.parse(json.result) : json.result;
      }
    } catch (e) {
      console.error("Erreur lecture KV, repli sur fichier local:", e);
    }
  }

  const raw = fs.readFileSync(DATA_FILE_PATH, "utf-8");
  return JSON.parse(raw) as SiteData;
}

/** Données affichées sur le site public : sans les messages des visiteurs. */
export async function getPublicSiteData(): Promise<Omit<SiteData, "messages"> & { messages: [] }> {
  const data = await getSiteData();
  return { ...data, messages: [] };
}

export async function saveSiteData(newData: SiteData): Promise<{ success: boolean; storage: string }> {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    try {
      const res = await fetch(`${process.env.KV_REST_API_URL}/set/tessy_site_data`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newData),
      });
      if (!res.ok) throw new Error(`KV a répondu ${res.status}`);
      return { success: true, storage: "cloud-kv" };
    } catch (e) {
      console.error("Erreur sauvegarde KV:", e);
    }
  }

  try {
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(newData, null, 2), "utf-8");
    return { success: true, storage: "local-json" };
  } catch (e) {
    return { success: false, storage: "readonly-vercel" };
  }
}
