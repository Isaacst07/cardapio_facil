import { RASCUNHO_VAZIO, RascunhoProduto } from "@/models/cadastroProduto";
import { escreverStorage, inscreverStorage, lerStorage, removerStorage } from "./storage";

const CHAVE_RASCUNHO = "cardapio-facil:rascunho-produto";

export function assinarRascunho(ouvinte: () => void): () => void {
  return inscreverStorage(CHAVE_RASCUNHO, ouvinte);
}

export function obterRascunho(): RascunhoProduto {
  return lerStorage<RascunhoProduto>(CHAVE_RASCUNHO, RASCUNHO_VAZIO);
}

export function salvarRascunho(rascunho: RascunhoProduto): void {
  escreverStorage(CHAVE_RASCUNHO, { ...rascunho, atualizadoEm: new Date().toISOString() });
}

export function limparRascunho(): void {
  removerStorage(CHAVE_RASCUNHO);
}
