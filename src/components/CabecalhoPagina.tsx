import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface CabecalhoPaginaProps {
  titulo: string;
  voltarPara?: string;
}

export function CabecalhoPagina({ titulo, voltarPara = "/" }: CabecalhoPaginaProps) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href={voltarPara}
        aria-label="Voltar"
        className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border-2 border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50"
      >
        <ArrowLeft className="h-6 w-6" aria-hidden="true" />
      </Link>
      <h1 className="font-display text-2xl font-bold text-zinc-900">{titulo}</h1>
    </div>
  );
}
