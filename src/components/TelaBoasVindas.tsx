"use client";

import { HeartHandshake } from "lucide-react";
import { classesBotaoPrimario } from "./estilos";

interface TelaBoasVindasProps {
  onEntendi: () => void;
}

/**
 * Persona Angélica: nunca tentou usar um cardápio digital por medo de
 * "quebrar" o celular. Esta tela remove essa barreira psicológica antes da
 * primeira tarefa (Heurística 10 — Ajuda e documentação).
 */
export function TelaBoasVindas({ onEntendi }: TelaBoasVindasProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-amber-50 p-6">
      <div className="flex max-w-sm flex-col items-center gap-5 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-100">
          <HeartHandshake className="h-12 w-12 text-amber-700" aria-hidden="true" />
        </div>
        <h1 className="font-display text-2xl font-bold text-zinc-900">Antes de começar</h1>
        <p className="text-xl text-zinc-700">
          Você não vai estragar nada aqui. Pode tocar e explorar — qualquer ação importante
          sempre vai pedir sua confirmação antes de acontecer.
        </p>
        <div className="w-full">
          <button type="button" className={classesBotaoPrimario} onClick={onEntendi}>
            Entendi, vamos começar!
          </button>
        </div>
      </div>
    </div>
  );
}
