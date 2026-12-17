import { getPublicSiteData } from "@/lib/storage";
import ShowcaseClient from "@/components/ShowcaseClient";

// Rechargé toutes les 60 s : le contenu modifié dans /admin apparaît vite, sans lecture disque à chaque visite.
export const revalidate = 60;

export default async function HomePage() {
  const siteData = await getPublicSiteData();
  return <ShowcaseClient initialData={siteData} />;
}
