import { PerfilConfeitaria } from "@/models/perfil";
import { escreverStorage, inscreverStorage, lerStorage } from "./storage";
import { PERFIL_SEED } from "./mock/seedData";

const CHAVE_PERFIL = "cardapio-facil:perfil";

export function assinarPerfil(ouvinte: () => void): () => void {
  return inscreverStorage(CHAVE_PERFIL, ouvinte);
}

export function obterPerfil(): PerfilConfeitaria {
  return lerStorage<PerfilConfeitaria>(CHAVE_PERFIL, PERFIL_SEED);
}

export function salvarPerfil(perfil: PerfilConfeitaria): PerfilConfeitaria {
  escreverStorage(CHAVE_PERFIL, perfil);
  return perfil;
}

export function marcarBoasVindasVistas(): PerfilConfeitaria {
  const perfilAtualizado: PerfilConfeitaria = { ...obterPerfil(), viuBoasVindas: true };
  escreverStorage(CHAVE_PERFIL, perfilAtualizado);
  return perfilAtualizado;
}
