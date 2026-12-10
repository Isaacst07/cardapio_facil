interface IndicadorPassoProps {
  passoAtual: number;
  totalPassos: number;
}

/**
 * Persona Irene: reduz a ansiedade de não saber "quanto falta" mostrando
 * sempre o progresso (Heurística 1 + redução de carga cognitiva — Lei de Hick).
 */
export function IndicadorPasso({ passoAtual, totalPassos }: IndicadorPassoProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-base font-semibold text-zinc-500">
        Passo {passoAtual} de {totalPassos}
      </p>
      <div className="flex gap-2">
        {Array.from({ length: totalPassos }, (_, indice) => (
          <div
            key={indice}
            className={`h-2 flex-1 rounded-full ${
              indice < passoAtual ? "bg-amber-600" : "bg-zinc-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
