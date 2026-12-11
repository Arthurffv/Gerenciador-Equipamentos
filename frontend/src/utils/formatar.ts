export const VAZIO = "—";

export const txt = (v: string | number | null | undefined) => (v === null || v === undefined || v === "" ? VAZIO : String(v));

export const data = (v: string | null | undefined) => (v ? v.split("-").reverse().join("/") : VAZIO);

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const dinheiro = (v: number | null | undefined) => (v === null || v === undefined ? VAZIO : moeda.format(v));

export const textoOuNulo = (s: string) => (s.trim() === "" ? null : s.trim());
export const numeroOuNulo = (s: string) => (s.trim() === "" ? null : Number(s.replace(",", ".")));
export const paraCampo = (v: string | number | null | undefined) => (v === null || v === undefined ? "" : String(v));

export const dataHora = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : VAZIO;

export const hojeISO = () => new Date().toLocaleDateString("en-CA");
export const DATA_MINIMA = "1990-01-01";
