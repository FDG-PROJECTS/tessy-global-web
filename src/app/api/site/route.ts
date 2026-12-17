import { NextRequest, NextResponse } from "next/server";
import { getSiteData, getPublicSiteData, saveSiteData } from "@/lib/storage";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const HEX = /^#[0-9a-fA-F]{6}$/;

function isValidSiteData(d: any): boolean {
  return (
    d &&
    typeof d === "object" &&
    d.theme &&
    [d.theme.primaryColor, d.theme.darkColor, d.theme.lightColor, d.theme.accentColor].every(
      (c) => typeof c === "string" && HEX.test(c)
    ) &&
    d.company &&
    typeof d.company.name === "string" &&
    typeof d.company.whatsappNumber === "string" &&
    Array.isArray(d.stats) &&
    Array.isArray(d.services) &&
    Array.isArray(d.news) &&
    Array.isArray(d.messages)
  );
}

export async function GET(req: NextRequest) {
  try {
    const admin = verifySession(req.cookies.get(SESSION_COOKIE)?.value);
    // Les messages des visiteurs ne sont renvoyés qu'à l'administrateur connecté.
    return NextResponse.json(admin ? await getSiteData() : await getPublicSiteData());
  } catch {
    return NextResponse.json({ error: "Impossible de charger les données du site" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  if (!verifySession(req.cookies.get(SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  try {
    const body = await req.json();
    if (!isValidSiteData(body)) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    return NextResponse.json(await saveSiteData(body));
  } catch {
    return NextResponse.json({ error: "Erreur lors de la sauvegarde" }, { status: 500 });
  }
}
