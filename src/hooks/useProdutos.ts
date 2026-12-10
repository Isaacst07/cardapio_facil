"use client";

import { useCallback, useSyncExternalStore } from "react";
import { NovoProdutoInput, Produto } from "@/models/produto";
import * as produtoService from "@/services/produtoService";

type ResultadoAcao = { sucesso: true } | { sucesso: false; mensagem: string };

// Referência estável: getServerSnapshot precisa sempre devolver o mesmo
// array (useSyncExternalStore trata uma nova referência a cada chamada
// como "mudou", o que gera um loop de re-render).
const PRODUTOS_SNAPSHOT_VAZIO: Produto[] = [];

function obterSnapshotServidor(): Produto[] {
  return PRODUTOS_SNAPSHOT_VAZIO;
}

export function useProdutos() {
  const produtos = useSyncExternalStore(
    produtoService.assinarProdutos,
    produtoService.listarProdutos,
    obterSnapshotServidor,
  );

  const adicionarProduto = useCallback((input: NovoProdutoInput): ResultadoAcao => {
    try {
      produtoService.criarProduto(input);
      return { sucesso: true };
    } catch (erro) {
      return {
        sucesso: false,
        mensagem: erro instanceof Error ? erro.message : "Não foi possível salvar o produto.",
      };
    }
  }, []);

  const alterarPreco = useCallback((id: string, preco: number): ResultadoAcao => {
    try {
      produtoService.atualizarPreco(id, preco);
      return { sucesso: true };
    } catch (erro) {
      return {
        sucesso: false,
        mensagem: erro instanceof Error ? erro.message : "Não foi possível salvar o novo preço.",
      };
    }
  }, []);

  const removerProduto = useCallback((id: string) => {
    produtoService.excluirProduto(id);
  }, []);

  const apagarCardapioInteiro = useCallback(() => {
    produtoService.excluirTodosProdutos();
  }, []);

  return {
    produtos,
    adicionarProduto,
    alterarPreco,
    removerProduto,
    apagarCardapioInteiro,
  };
}
