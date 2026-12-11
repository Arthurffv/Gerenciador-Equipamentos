import type { Prisma } from "@prisma/client";
import { prisma } from "./prisma";

export const maisRecentePrimeiro = (campo: string) => ({ [campo]: { sort: "desc" as const, nulls: "last" as const } });

export const equipamentosComUltimos = (where: Prisma.EquipamentoWhereInput = {}) =>
  prisma.equipamento.findMany({
    where,
    orderBy: [{ nome: "asc" }, { codigo: "asc" }],
    include: {
      calibracoes: { orderBy: maisRecentePrimeiro("dataCalibracao"), take: 1 },
      manutencoes: { orderBy: maisRecentePrimeiro("dataManutencao"), take: 1 },
    },
  });
