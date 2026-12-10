"use client";

import { useCallback, useSyncExternalStore } from "react";
import { PerfilConfeitaria } from "@/models/perfil";
import * as perfilService from "@/services/perfilService";

function obterSnapshotServidor(): PerfilConfeitaria | null {
  return null;
}

export function usePerfil() {
  const perfil = useSyncExternalStore(
    perfilService.assinarPerfil,
    perfilService.obterPerfil,
    obterSnapshotServidor,
  );

  const confirmarBoasVindas = useCallback(() => {
    perfilService.marcarBoasVindasVistas();
  }, []);

  const atualizarPerfil = useCallback((dados: PerfilConfeitaria) => {
    perfilService.salvarPerfil(dados);
  }, []);

  return { perfil, confirmarBoasVindas, atualizarPerfil };
}
