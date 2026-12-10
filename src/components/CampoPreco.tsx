interface CampoPrecoProps {
  label: string;
  value: string;
  onChange: (valor: string) => void;
  id: string;
}

/**
 * Edição numérica direta (persona Simone): abre teclado numérico, sem
 * precisar navegar para outra tela (Lei de Fitts — menos trajetos).
 */
export function CampoPreco({ label, value, onChange, id }: CampoPrecoProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-lg font-semibold text-zinc-700">
        {label}
      </label>
      <div className="flex min-h-14 items-center gap-2 rounded-2xl border-2 border-zinc-200 bg-white px-5 transition focus-within:border-amber-600">
        <span className="text-xl font-semibold text-zinc-500">R$</span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          placeholder="0,00"
          onChange={(evento) => onChange(evento.target.value.replace(/[^0-9,.]/g, ""))}
          className="min-h-14 w-full bg-transparent text-xl text-zinc-900 outline-none"
          autoFocus
        />
      </div>
    </div>
  );
}
