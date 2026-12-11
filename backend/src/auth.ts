import type { Request, RequestHandler, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "./config";
import { HttpError } from "./erros";
import { prisma } from "./prisma";

export type Papel = "ADMIN" | "EDITOR" | "LEITOR";
export type UsuarioSessao = { id: string; nome: string; email: string; papel: Papel };

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      usuario?: UsuarioSessao;
    }
  }
}

const NIVEL: Record<Papel, number> = { LEITOR: 1, EDITOR: 2, ADMIN: 3 };

const opcoesCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: config.auth.seguro,
  path: "/",
};

function lerCookie(req: Request, nome: string): string | null {
  for (const parte of (req.headers.cookie ?? "").split(";")) {
    const [chave, ...resto] = parte.trim().split("=");
    if (chave === nome) return decodeURIComponent(resto.join("="));
  }
  return null;
}

export function abrirSessao(res: Response, usuarioId: string) {
  const token = jwt.sign({}, config.auth.segredo, { subject: usuarioId, expiresIn: `${config.auth.horas}h` });
  res.cookie(config.auth.cookie, token, { ...opcoesCookie, maxAge: config.auth.horas * 3_600_000 });
}

export function encerrarSessao(res: Response) {
  res.clearCookie(config.auth.cookie, opcoesCookie);
}

// busca o usuário a cada request pra desativação/troca de perfil valer na hora
export const exigirLogin: RequestHandler = async (req, _res, next) => {
  const token = lerCookie(req, config.auth.cookie);
  if (!token) throw new HttpError(401, "Faça login para continuar");

  let id: string | undefined;
  try {
    id = jwt.verify(token, config.auth.segredo).sub as string | undefined;
  } catch {
    throw new HttpError(401, "Sessão expirada. Faça login novamente");
  }

  const usuario = id ? await prisma.usuario.findUnique({ where: { id }, select: { id: true, nome: true, email: true, papel: true, ativo: true } }) : null;
  if (!usuario || !usuario.ativo) throw new HttpError(401, "Sessão inválida. Faça login novamente");

  req.usuario = { id: usuario.id, nome: usuario.nome, email: usuario.email, papel: usuario.papel };
  next();
};

export const exigirPapel =
  (minimo: Papel): RequestHandler =>
  (req, _res, next) => {
    if (!req.usuario || NIVEL[req.usuario.papel] < NIVEL[minimo]) {
      throw new HttpError(403, "Você não tem permissão para esta ação");
    }
    next();
  };

export const exigirEscrita: RequestHandler = (req, res, next) => {
  if (req.method === "GET" || req.method === "HEAD") return next();
  return exigirPapel("EDITOR")(req, res, next);
};

// upload multipart não passa pelo preflight do CORS, então barra origem de fora aqui
export const exigirOrigemConfiavel: RequestHandler = (req, _res, next) => {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") return next();
  const origem = req.headers.origin;
  if (origem && !config.frontendOrigens.includes(origem)) throw new HttpError(403, "Origem não autorizada");
  next();
};

const MAX_FALHAS = 5;
const JANELA_MS = 15 * 60_000;
const falhas = new Map<string, { quantidade: number; desde: number }>();

export function verificarTentativas(chave: string) {
  const f = falhas.get(chave);
  if (!f) return;
  if (Date.now() - f.desde > JANELA_MS) {
    falhas.delete(chave);
    return;
  }
  if (f.quantidade >= MAX_FALHAS) {
    const minutos = Math.ceil((JANELA_MS - (Date.now() - f.desde)) / 60_000);
    throw new HttpError(429, `Muitas tentativas de login. Tente de novo em ${minutos} min.`);
  }
}

export function registrarFalha(chave: string) {
  const f = falhas.get(chave);
  if (!f || Date.now() - f.desde > JANELA_MS) falhas.set(chave, { quantidade: 1, desde: Date.now() });
  else f.quantidade++;
}

export const limparFalhas = (chave: string) => falhas.delete(chave);
