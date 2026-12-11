import { TAMANHO_MAXIMO_MB } from "../components/ui/CampoArquivo";

// valida o tamanho antes de salvar o registro
export function validarArquivo(arquivo: File | null) {
  if (arquivo && arquivo.size > TAMANHO_MAXIMO_MB * 1024 * 1024) {
    throw new Error(`O arquivo passa de ${TAMANHO_MAXIMO_MB} MB. Escolha um menor.`);
  }
}

// se o upload falhar devolve aviso em vez de erro (o registro já foi salvo)
export async function sincronizarArquivo(opcoes: {
  novo: File | null;
  remover: boolean;
  jaTinha: boolean;
  enviar: (arquivo: File) => Promise<void>;
  apagar: () => Promise<unknown>;
  aviso: string;
}): Promise<string | undefined> {
  try {
    if (opcoes.novo) await opcoes.enviar(opcoes.novo);
    else if (opcoes.remover && opcoes.jaTinha) await opcoes.apagar();
  } catch (e) {
    return `${opcoes.aviso} (${e instanceof Error ? e.message : "erro desconhecido"}).`;
  }
  return undefined;
}
