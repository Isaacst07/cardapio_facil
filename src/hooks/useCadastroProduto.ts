"use client";

import { useCallback, useSyncExternalStore } from "react";
import { PassoCadastro, RASCUNHO_VAZIO, RascunhoProduto } from "@/models/cadastroProduto";
import * as rascunhoService from "@/services/rascunhoService";
import { converterPrecoParaNumero } from "@/services/produtoService";

const TOTAL_PASSOS = 3 as const;

function obterSnapshotServidor(): RascunhoProduto {
  return RASCUNHO_VAZIO;
}

export function useCadastroProduto() {
  const rascunho = useSyncExternalStore(
    rascunhoService.assinarRascunho,
    rascunhoService.obterRascunho,
    obterSnapshotServidor,
  );

  const definirFoto = useCallback((fotoUrl: string) => {
    rascunhoService.salvarRascunho({ ...rascunhoService.obterRascunho(), fotoUrl });
  }, []);

  const definirNome = useCallback((nome: string) => {
    rascunhoService.salvarRascunho({ ...rascunhoService.obterRascunho(), nome });
  }, []);

  const definirPreco = useCallback((preco: string) => {
    rascunhoService.salvarRascunho({ ...rascunhoService.obterRascunho(), preco });
  }, []);

  const avancarPasso = useCallback(() => {
    const atual = rascunhoService.obterRascunho();
    rascunhoService.salvarRascunho({
      ...atual,
      passo: Math.min(atual.passo + 1, TOTAL_PASSOS) as PassoCadastro,
    });
  }, []);

  const voltarPasso = useCallback(() => {
    const atual = rascunhoService.obterRascunho();
    rascunhoService.salvarRascunho({
      ...atual,
      passo: Math.max(atual.passo - 1, 1) as PassoCadastro,
    });
  }, []);

  const reiniciar = useCallback(() => {
    rascunhoService.limparRascunho();
  }, []);

  const podeAvancar = (() => {
    if (rascunho.passo === 1) return Boolean(rascunho.fotoUrl);
    if (rascunho.passo === 2) return rascunho.nome.trim().length > 0;
    return converterPrecoParaNumero(rascunho.preco) > 0;
  })();

  return {
    rascunho,
    totalPassos: TOTAL_PASSOS,
    podeAvancar,
    definirFoto,
    definirNome,
    definirPreco,
    avancarPasso,
    voltarPasso,
    reiniciar,
  };
}
