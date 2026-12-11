import { MapPin, FlaskConical, Beaker, type LucideIcon } from "lucide-react";

export type Aba = { slug: string; label: string };

export type Setor = {
  slug: string;
  label: string;
  icon: LucideIcon;
};

export const abas: Aba[] = [
  { slug: "geral", label: "Geral" },
  { slug: "calibracao", label: "Calibração" },
  { slug: "manutencao", label: "Manutenção" },
];

export const setores: Setor[] = [
  { slug: "campo", label: "Campo", icon: MapPin },
  { slug: "laboratorio", label: "Laboratório", icon: FlaskConical },
  { slug: "vidrarias", label: "Vidrarias", icon: Beaker },
];
