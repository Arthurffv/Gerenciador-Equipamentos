import { HttpError } from "./erros";

export const SETORES = {
  campo: "CAMPO",
  laboratorio: "LABORATORIO",
  vidrarias: "VIDRARIAS",
} as const;

export type SetorBanco = (typeof SETORES)[keyof typeof SETORES];

export function setorDoSlug(slug: string): SetorBanco {
  const setor = SETORES[slug as keyof typeof SETORES];
  if (!setor) throw new HttpError(404, "Setor inválido");
  return setor;
}
