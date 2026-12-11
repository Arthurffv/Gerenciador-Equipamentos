// usa o mesmo host da página, senão o cookie não vale (localhost != 127.0.0.1)
export const API_URL = import.meta.env.VITE_API_URL ?? `http://${window.location.hostname}:3001`;

export type DetalheErro = { campo: string; mensagem: string };

export class ErroApi extends Error {
  status: number;
  detalhes: DetalheErro[];

  constructor(mensagem: string, status = 0, detalhes: DetalheErro[] = []) {
    super(mensagem);
    this.status = status;
    this.detalhes = detalhes;
  }
}

// 401 com sessão aberta: avisa o AuthProvider pra voltar pro login
let aoNaoAutorizado: (() => void) | null = null;
export const definirAoNaoAutorizado = (fn: (() => void) | null) => {
  aoNaoAutorizado = fn;
};

async function tratar(resposta: Response): Promise<void> {
  if (resposta.ok) return;
  let corpo: { erro?: string; detalhes?: DetalheErro[] } = {};
  try {
    corpo = await resposta.json();
  } catch {
    // sem json
  }
  throw new ErroApi(corpo.erro ?? `A API respondeu com erro ${resposta.status}`, resposta.status, corpo.detalhes);
}

async function fetchApi(caminho: string, init: RequestInit): Promise<Response> {
  try {
    const resposta = await fetch(`${API_URL}${caminho}`, { ...init, credentials: "include" });
    if (resposta.status === 401 && !caminho.startsWith("/api/auth/")) aoNaoAutorizado?.();
    await tratar(resposta);
    return resposta;
  } catch (e) {
    if (e instanceof TypeError) {
      throw new ErroApi("Não foi possível conectar à API. O backend está rodando (npm run dev)?");
    }
    throw e;
  }
}

export async function requisicao<T = void>(
  metodo: "GET" | "POST" | "PUT" | "DELETE",
  caminho: string,
  corpo?: unknown,
  signal?: AbortSignal
): Promise<T> {
  const resposta = await fetchApi(caminho, {
    method: metodo,
    signal,
    headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  return resposta.status === 204 ? (undefined as T) : resposta.json();
}

export async function enviarArquivo(caminho: string, arquivo: File): Promise<void> {
  const form = new FormData();
  form.append("arquivo", arquivo);
  await fetchApi(caminho, { method: "POST", body: form });
}

// abre a aba antes do fetch pro navegador não bloquear o popup
export async function abrirArquivo(caminho: string): Promise<void> {
  const aba = window.open("", "_blank");
  try {
    const { url } = await requisicao<{ url: string }>("GET", caminho);
    if (aba) aba.location.href = url;
    else window.location.href = url;
  } catch (e) {
    aba?.close();
    throw e;
  }
}
