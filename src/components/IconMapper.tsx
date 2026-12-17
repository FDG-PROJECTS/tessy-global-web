import React from "react";
import {
  TrendingUp,
  Award,
  Users,
  ShoppingBag,
  GraduationCap,
  Monitor,
  Briefcase,
  Target,
  Rocket,
  ShieldCheck,
  Sparkles,
  Globe,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  TrendingUp,
  Award,
  Users,
  ShoppingBag,
  GraduationCap,
  Monitor,
  Briefcase,
  Target,
  Rocket,
  ShieldCheck,
  Sparkles,
  Globe,
};

export function DynamicIcon({ name, className = "w-6 h-6" }: { name: string; className?: string }) {
  const IconComponent = ICON_MAP[name] || Briefcase;
  return <IconComponent className={className} />;
}
