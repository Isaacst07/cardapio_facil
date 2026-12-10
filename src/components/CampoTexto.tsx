import { classesCampo } from "./estilos";

interface CampoTextoProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (valor: string) => void;
  id: string;
}

export function CampoTexto({ label, value, placeholder, onChange, id }: CampoTextoProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-lg font-semibold text-zinc-700">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(evento) => onChange(evento.target.value)}
        className={classesCampo}
        autoFocus
      />
    </div>
  );
}
