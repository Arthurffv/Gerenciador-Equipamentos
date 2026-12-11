import { buscarEquipamentos, buscarEquipamento } from "../api/equipamentos";
import { useCarregar } from "./useCarregar";

export function useEquipamentos(setor: string | undefined) {
  const { dados, ...resto } = useCarregar(setor, (signal) => buscarEquipamentos(setor!, signal));
  return { dados: dados ?? [], ...resto };
}

export function useEquipamento(id: string | undefined) {
  return useCarregar(id, (signal) => buscarEquipamento(id!, signal));
}
