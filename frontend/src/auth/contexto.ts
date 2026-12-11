import { createContext, useContext } from "react";
import type { Sessao } from "../api/auth";

export type AuthValor = {
  usuario: Sessao | null;
  carregando: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  sair: () => Promise<void>;
  podeEditar: boolean;
  ehAdmin: boolean;
};

export const AuthContext = createContext<AuthValor | null>(null);

export function useAuth(): AuthValor {
  const valor = useContext(AuthContext);
  if (!valor) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return valor;
}
