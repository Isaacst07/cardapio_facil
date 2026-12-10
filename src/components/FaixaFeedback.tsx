import { AlertCircle, CheckCircle2 } from "lucide-react";

interface FaixaFeedbackProps {
  tipo: "sucesso" | "erro";
  mensagem: string;
}

/**
 * Heurística 1 (Nielsen) — Visibilidade do status do sistema.
 * Cor + ícone + texto explícito, sempre juntos, nunca um feedback silencioso.
 */
export function FaixaFeedback({ tipo, mensagem }: FaixaFeedbackProps) {
  const sucesso = tipo === "sucesso";
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-start gap-3 rounded-2xl border-2 px-4 py-3 text-lg font-semibold ${
        sucesso
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-800"
      }`}
    >
      {sucesso ? (
        <CheckCircle2 className="mt-0.5 h-6 w-6 flex-none" aria-hidden="true" />
      ) : (
        <AlertCircle className="mt-0.5 h-6 w-6 flex-none" aria-hidden="true" />
      )}
      <span>{mensagem}</span>
    </div>
  );
}
