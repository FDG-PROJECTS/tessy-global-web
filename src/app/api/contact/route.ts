import { NextRequest, NextResponse } from "next/server";
import { getSiteData, saveSiteData } from "@/lib/storage";
import { clientIp, rateLimited } from "@/lib/rateLimit";

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(req: NextRequest) {
  if (rateLimited(`contact:${clientIp(req.headers)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Trop de demandes. Réessayez dans quelques minutes." }, { status: 429 });
  }
  try {
    const body = await req.json();

    // Champ piège invisible : un humain ne le remplit jamais.
    if (body.website) return NextResponse.json({ success: true });

    const name = clip(body.name, 120);
    const phone = clip(body.phone, 30);
    const email = clip(body.email, 160);
    const message = clip(body.message, 3000);

    if (!name || !phone || !message) {
      return NextResponse.json({ error: "Renseignez votre nom, votre téléphone et votre message." }, { status: 400 });
    }
    if (!/^[+0-9 ().-]{6,30}$/.test(phone)) {
      return NextResponse.json({ error: "Le numéro de téléphone semble invalide." }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "L'adresse email semble invalide." }, { status: 400 });
    }

    const siteData = await getSiteData();
    siteData.messages = [
      {
        id: `msg-${Date.now()}`,
        name,
        phone,
        email,
        service: clip(body.service, 200) || "Demande générale",
        message,
        createdAt: new Date().toISOString(),
        read: false,
      },
      ...(siteData.messages || []),
    ].slice(0, 500);

    const saved = await saveSiteData(siteData);
    if (!saved.success) {
      // Ne jamais annoncer « envoyé » si la demande n'a pas été enregistrée.
      return NextResponse.json(
        { error: "Votre demande n'a pas pu être enregistrée. Écrivez-nous directement sur WhatsApp." },
        { status: 503 }
      );
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Erreur serveur lors de l'envoi." }, { status: 500 });
  }
}
