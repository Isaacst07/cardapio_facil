"use client";

import { useEffect, useRef } from "react";
import { ShieldAlert } from "lucide-react";
import { classesBotaoPerigoModal, classesBotaoSeguroModal } from "./estilos";

interface ModalConfirmacaoProps {
  aberto: boolean;
  titulo: string;
  descricao: string;
  textoConfirmar: string;
  onConfirmar: () => void;
  onCancelar: () => void;
}

/**
 * Heurística 5 (Nielsen) — Prevenção de erros + Lei de Fitts aplicada à
 * hierarquia de risco (decisões #5 e #13 da Matriz de IHC): o botão seguro
 * ("Cancelar") é maior, mais escuro e recebe o foco por padrão; o botão de
 * risco é menor, discreto e em vermelho — nunca o contrário.
 */
export function ModalConfirmacao({
  aberto,
  titulo,
  descricao,
  textoConfirmar,
  onConfirmar,
  onCancelar,
}: ModalConfirmacaoProps) {
  const botaoCancelarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (aberto) {
      botaoCancelarRef.current?.focus();
    }
  }, [aberto]);

  if (!aberto) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="titulo-modal-confirmacao"
    >
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center gap-3">
          <ShieldAlert className="h-7 w-7 flex-none text-red-600" aria-hidden="true" />
          <h2 id="titulo-modal-confirmacao" className="font-display text-xl font-bold text-zinc-900">
            {titulo}
          </h2>
        </div>
        <p className="mb-6 text-lg text-zinc-600">{descricao}</p>
        <div className="flex gap-3">
          <button ref={botaoCancelarRef} type="button" className={classesBotaoSeguroModal} onClick={onCancelar}>
            Cancelar
          </button>
          <button type="button" className={classesBotaoPerigoModal} onClick={onConfirmar}>
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}
